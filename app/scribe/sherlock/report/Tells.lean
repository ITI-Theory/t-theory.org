/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/

/-!
# The AI's tell-tale slips (ISSUES.md, ISS-182 item 12)

The author, 19 Dec: "the use of, for example 'The author' is not what i would write, its something you would ... is
this a general 'check for AI tell-tale slip ups'?"; and "why try and hide this? ... no need to try and hide". The
books and papers are his; the AI's habits are not. This counts them in every book, booklet and paper: "the author" for
the man writing, the stock phrases, and the words the AI over-uses ("honest", "disciplined", "careful"), per 10,000
words, his own quoted chat words (`[...]{.chat}`) left out. A document over `threshold` is listed for the rewrite (in
the field's voice and his, not a neutral register). Since the rewrite (20 Dec) a gate in `make check`: a document over
the threshold fails, unless the author kept its voice (`kept`, with his reason). Run: `make -C sherlock tells`.
Output: bld/sherlock/tells.md.
-/

namespace Sherlock.Tells

/-- The slips, lower case. -/
def lexicon : List String :=
  ["the author", "it is worth noting", "it should be noted", "crucially", "importantly", "notably", "in other words",
   "the hope that", "this is not to say", "small and honest", "honest", "disciplined", "careful", "conservative"]

/-- Slips per 10,000 words above which a document is listed. -/
def threshold : Nat := 5

/-- Documents whose voice is the author's choice, counted and shown but not failed: the path, and why. -/
def kept : List (String × String) :=
  [("paper/soma/soma-field-patient-pov/soma-field-patient-pov.md",
    "its wry third person and its subtitle, \"Or: The Author Could Not Wait\", are his (the author, 20 Dec: \"stay\")")]

/-- Every Markdown source under `dir`, OBSOLETE ones left out. -/
partial def sources (dir : System.FilePath) : IO (Array System.FilePath) := do
  let mut out := #[]
  unless ← dir.pathExists do return out
  for e in ← dir.readDir do
    if (e.fileName.splitOn "OBSOLETE").length > 1 then continue
    if ← e.path.isDir then out := out ++ (← sources e.path)
    else if e.fileName.endsWith ".md" then out := out.push e.path
  return out

/-- A text without its chat citations (`[...]{.chat ...}`): the author's own words, quoted, are his. -/
def unquoted (l : String) : String :=
  let parts := l.splitOn "]{.chat"
  if parts.length == 1 then l else
  -- each part after the first begins with the citation's attributes, up to its "}"
  let tails := parts.drop 1 |>.map fun p => "}".intercalate ((p.splitOn "}").drop 1)
  let heads := (parts.take (parts.length - 1)).map fun p =>
    let ps := p.splitOn "["
    if ps.length == 1 then p else "[".intercalate ps.dropLast
  -- head i, then what follows citation i (tail i), for each citation
  String.join ((heads.zip tails).map fun (h, t) => h ++ " " ++ t)

/-- How often `pat` occurs in `s` as words: no letter just before it or just after it. -/
def count (s pat : String) : Nat :=
  let ps := s.splitOn pat
  ((List.range (ps.length - 1)).filter fun i =>
    let before := (ps[i]!).toList.getLast?
    let rest := ps[i + 1]!
    !(before.any Char.isAlpha) && (rest.isEmpty || !rest.front.isAlpha)).length

#guard count "the author, the authority; the author" "the author" == 2
#guard count "carefully careful" "careful" == 1
#guard unquoted "a [the author said so]{.chat ref=\"x\"} b" == "a   b"

#eval show IO Unit from do
  let top ← IO.Process.output { cmd := "git", args := #["rev-parse", "--show-toplevel"] }
  let root : System.FilePath := top.stdout.trimAscii.toString
  let mut files : Array System.FilePath := #[]
  for d in ["books/T-Theory", "paper/soma"] do files := files ++ (← sources (root / d))
  let mut rows : Array (Nat × String × Nat × String) := #[]
  for f in files do
    let rel := (f.toString.drop (root.toString.length + 1)).toString.replace "\\" "/"
    let name := (rel.splitOn "/").getLast!
    -- the documents themselves: a book, a booklet, a paper (not the generated or the parts' scraps)
    unless name.startsWith "book-" || name.startsWith "booklet-" || (rel.startsWith "paper/soma/" && (rel.splitOn "/").length == 4) do continue
    -- the front matter left out: its declarations keep the publishers' template ("During the preparation of this work
    -- the author used ...")
    let raw ← IO.FS.readFile f
    let body := if raw.startsWith "---" then
        let ps := raw.splitOn "\n---"
        if ps.length > 1 then "\n---".intercalate (ps.drop 1) else raw
      else raw
    let text := ((body.splitOn "\n").map unquoted |> "\n".intercalate).toLower
    let words := ((text.replace "\n" " ").splitOn " ").filter (· != "") |>.length
    if words < 500 then continue
    let found := lexicon.filterMap fun w => let n := count text w; if n > 0 then some (w, n) else none
    let total := (found.map (·.2)).foldl (· + ·) 0
    let per := total * 10000 / words
    rows := rows.push (per, rel, words, ", ".intercalate (found.map fun (w, n) => s!"{w} {n}"))
  let sorted := rows.qsort (fun a b => a.1 > b.1)
  let isKept := fun (rel : String) => kept.any (·.1 == rel)
  let over := sorted.filter fun r => r.1 > threshold && !isKept r.2.1
  let lines := #["# The AI's tell-tale slips", "",
    s!"Per 10,000 words; over {threshold}: listed for the rewrite (ISS-182 item 12). The author's quoted chat words left out.", "",
    "| per 10k | document | words | slips |", "|---|---|---|---|"] ++
    sorted.map fun (p, rel, w, f) => s!"| {p} | {rel}{if isKept rel then " (kept)" else ""} | {w} | {f} |"
  IO.FS.createDirAll (root / "bld/sherlock")
  IO.FS.writeFile (root / "bld/sherlock/tells.md") ("\n".intercalate lines.toList ++ "\n")
  for (p, rel, _, f) in over do IO.println s!"{rel}: error: {p} slips per 10,000 words ({f})"
  for (rel, why) in kept do IO.println s!"{rel}: kept: {why}"
  IO.println s!"tells: {sorted.size} documents, {over.size} over {threshold} per 10,000 words, {kept.length} kept; bld/sherlock/tells.md"
  unless over.isEmpty do throw (IO.userError s!"tells: {over.size} documents over the threshold")

end Sherlock.Tells
