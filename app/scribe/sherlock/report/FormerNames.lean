/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/
import TTLib.Books.Series

/-!
# The books' former names, kept out of the prose (ISSUES.md, ISS-175)

Each book has one name, TTLib's (`TTLib.Books.Series`; the author, 17 Dec); the August names it replaced are
`Series.formerNames`. This reads every book, booklet, paper, the Atlas's, the Course's and the Gallery's sources, and the volumes'
assembly file (its part titles print in the omnibus):

* **error** (fails the run): a former name used as a book's name: "[T]-Theory: Rewiring", "the Trauma volume", "the
  Gateway", or "Rewiring" at all, outside a chat citation (`[...]{.chat}`: The Evolution quoting the record is history);
  and an August subtitle (`Series.formerSubtitles`) anywhere outside one;
* **warning**: "the Programme" with a capital outside italics (Book 1 is *The Programme*, written as a title; lower
  case, "the programme", means [T]-Theory itself).

Run: `make -C sherlock book-names` (in the root `make check`). Output: bld/sherlock/names.txt.
-/

open TTLib.Books.Series

namespace Sherlock.FormerNames

/-- Every Markdown source under `dir`, OBSOLETE ones left out. -/
partial def sources (dir : System.FilePath) : IO (Array System.FilePath) := do
  let mut out := #[]
  unless ← dir.pathExists do return out
  for e in ← dir.readDir do
    if (e.fileName.splitOn "OBSOLETE").length > 1 then continue
    if ← e.path.isDir then out := out ++ (← sources e.path)
    else if e.fileName.endsWith ".md" then out := out.push e.path
  return out

/-- The text after each occurrence of `pat` in `s`, with the character before it. -/
def after (s pat : String) : List (Option Char × String) :=
  let ps := s.splitOn pat
  (List.range (ps.length - 1)).map fun i => ((ps[i]!).toList.getLast?, pat.intercalate (ps.drop (i + 1)))

/-- `pat` occurs as a word: no letter before it, none after it. -/
def asWord (s pat : String) : Bool :=
  (after s pat).any fun (b, rest) => !(b.any Char.isAlpha) && !(rest.front.isAlpha)

/-- A line without its chat citations (`[...]{.chat ref=...}`, The Evolution's quotations of the record): a former
    name quoted from the chats is history, not a book's name. -/
def unquoted (l : String) : String :=
  let parts := l.splitOn "]{.chat"
  if parts.length == 1 then l else
  let heads := parts.dropLast.map fun p =>
    let ps := p.splitOn "["
    if ps.length == 1 then p else "[".intercalate ps.dropLast
  " ".intercalate (heads ++ [parts.getLast!])

#guard ((unquoted "Book 1 lost [the Gateway, a drug]{.chat ref=\"x\" p=\"9\"}, and").splitOn "Gateway").length == 1
#guard ((unquoted "Book 1 lost [the Gateway, a drug]{.chat ref=\"x\"}, the Gateway").splitOn "Gateway").length == 2
#guard unquoted "plain" == "plain"

/-- Where a former name is used as a book's name. -/
def misuse (l : String) (former : String) : Option String :=
  let forms := [s!"[T]-Theory: {former}", s!"the {former} volume", s!"The {former} volume", s!"the {former} book",
    s!"The {former} book"] ++
    (if former == "Gateway" then ["the Gateway", "The Gateway", "this Gateway", "This Gateway"] else []) ++
    (if former == "Rewiring" then ["Rewiring"] else [])
  forms.find? (asWord l ·)

#eval show IO Unit from do
  let top ← IO.Process.output { cmd := "git", args := #["rev-parse", "--show-toplevel"] }
  let root : System.FilePath := top.stdout.trimAscii.toString
  let mut files : Array System.FilePath := #[]
  for d in ["books/T-Theory", "paper/soma", "Part2/book"] do files := files ++ (← sources (root / d))
  -- the volumes' assembly prints its part titles too
  files := files.push (root / "books/T-Theory/defaults/fractal-manifest.yaml")
  let mut out : Array String := #[]
  let mut errs := 0
  let mut warns := 0
  for f in files do
    let rel := (f.toString.drop (root.toString.length + 1)).toString.replace "\\" "/"
    for (l, n) in ((← IO.FS.readFile f).splitOn "\n").zipIdx do
      for (folder, former) in formerNames do
        if let some form := misuse (unquoted l) former then
          errs := errs + 1
          let now := ((books.find? (·.folder == folder)).map (·.name)).getD folder
          out := out.push s!"{rel}:{n + 1}: error: \"{form}\": the book is {now} now"
      for (folder, former) in formerSubtitles do
        if ((unquoted l).splitOn former).length > 1 then
          errs := errs + 1
          let now := ((books.find? (·.folder == folder)).map (·.subtitle)).getD folder
          out := out.push s!"{rel}:{n + 1}: error: \"{former}\": an August subtitle; the book's is \"{now}\""
      -- Book 1 as a title, never bare: a capital "Programme" after "the" outside italics (headings and the front
      -- matter's titles are title case, so left alone)
      if l.startsWith "#" || l.startsWith "title:" || l.startsWith "subtitle:" then continue
      for pre in ["the Programme", "The Programme"] do
        if (after l pre).any (fun (b, rest) => b != some '*' && !(rest.front.isAlpha) && !rest.startsWith "*") then
          warns := warns + 1
          out := out.push s!"{rel}:{n + 1}: warning: \"{pre}\" bare: write *The Programme* (Book 1) or \"the programme\""
  IO.FS.writeFile (root / "bld/sherlock/names.txt") ("\n".intercalate out.toList ++ "\n")
  for l in out do IO.println l
  IO.println s!"names: {files.size} sources, {errs} former names used, {warns} bare Programmes; bld/sherlock/names.txt"
  if errs > 0 then throw (IO.userError s!"{errs} former book names in the prose")

end Sherlock.FormerNames
