/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/
import Lean.Data.Json

/-!
# Cross-book claims cited by id (ISSUES.md, QA box, item 7 (b))

When a book says what another book or a paper covers or claims, it cites that claim's TTLib id in backticks
(`SocialScience.rapport-propagator-proposed-social`), never a typed summary. This reads the export
(`bld/usc/model.json`, `make -C sherlock export`) and every book and paper:

* **error** (fails the run): a cited id, a backticked Namespace.slug whose namespace is the model's and whose slug is
  lower case with a hyphen, that is not a claim of the model (renamed, deleted, or mistyped);
* **warning**: prose of the shape "the Economics volume proves", "the physics book found", naming another book with
  a verb of claiming, with no cited id after it in its paragraph (a book naming itself is left alone).

Run: `make -C sherlock claim-ids` (in the root `make check`). Output: bld/sherlock/claim-ids.txt.
-/

open Lean

namespace Sherlock.ClaimIds

/-- The books by directory, and the names prose gives each (lower case). -/
def books : List (String × List String) :=
  [("astrophysics-cosmology", ["astrophysics and cosmology", "astrophysics", "cosmology"]),
   ("physics", ["physics"]), ("formal-mathematics", ["formal mathematics"]), ("neuroscience", ["neuroscience"]),
   ("computer-science", ["computer science"]), ("economics", ["economics"]), ("ppe", ["ppe"]),
   ("geophysics", ["geophysics"]), ("law", ["law"]), ("music-arts", ["music and arts", "music"]),
   ("clinical-psychology", ["clinical psychology", "trauma"]), ("complex-systems", ["complex systems"]),
   ("psychiatry-asd", ["psychiatry and asd", "psychiatry"]), ("social-science", ["social science"]),
   ("philosophy", ["philosophy"]), ("background", ["background"]), ("gateway", ["gateway"]),
   ("the-evolution", ["evolution"])]

def verbs : List String :=
  ["shows", "covers", "follows", "treats", "claims", "argues", "derives", "proves", "tests", "finds", "found",
   "carries", "takes", "develops", "gives"]

/-- The text after each occurrence of `pat` in `s`, with the character before it. -/
def after (s pat : String) : List (Option Char × String) :=
  let ps := s.splitOn pat
  (List.range (ps.length - 1)).map fun i =>
    ((ps[i]!).toList.getLast?, pat.intercalate (ps.drop (i + 1)))

/-- A backticked span shaped like a claim id under one of the model's namespaces. -/
def idShaped (prefixes : Std.HashSet String) (t : String) : Bool :=
  match t.splitOn "." with
  | [p, r] =>
    prefixes.contains p && r.contains '-' && !r.isEmpty &&
      (r.front.isLower || r.front.isDigit) && r.all (fun c => c.isLower || c.isDigit || c == '-')
  | _ => false

def spans (l : String) : List String :=
  ((l.splitOn "`").zipIdx.filter (·.2 % 2 == 1)).map (·.1)

/-- Every `.md` of the books and the papers' own documents, with the book's directory for a book. -/
def documents (root : System.FilePath) : IO (Array (System.FilePath × Option String)) := do
  let mut out := #[]
  for e in ← (root / "books/T-Theory").readDir do
    let f := e.path / s!"book-{e.fileName}.md"
    if ← f.pathExists then out := out.push (f, some e.fileName)
  for e in ← (root / "paper/soma").readDir do
    let f := e.path / s!"{e.fileName}.md"
    if ← f.pathExists then out := out.push (f, none)
  return out.qsort (·.1.toString < ·.1.toString)

#eval show IO Unit from do
  let top ← IO.Process.output { cmd := "git", args := #["rev-parse", "--show-toplevel"] }
  let root : System.FilePath := top.stdout.trimAscii.toString
  let j ← IO.ofExcept (Json.parse (← IO.FS.readFile (root / "bld/usc/model.json")))
  let claims ← IO.ofExcept (j.getObjValAs? (Array Json) "claims")
  let ids : Std.HashSet String := claims.foldl (init := {}) fun s c =>
    match c.getObjValAs? String "id" with | .ok i => s.insert i | _ => s
  let prefixes : Std.HashSet String := ids.fold (init := {}) fun s i => s.insert ((i.splitOn ".").headD "")
  let mut out : Array String := #[]
  let mut errs := 0
  let mut warns := 0
  let mut cited := 0
  for (f, dir) in ← documents root do
    let rel := (f.toString.drop (root.toString.length + 1)).toString.replace "\\" "/"
    let own := ((books.find? (·.1 == dir.getD "")).map (·.2)).getD []
    for (l, n) in ((← IO.FS.readFile f).splitOn "\n").zipIdx do
      for t in spans l do
        if idShaped prefixes t then
          cited := cited + 1
          unless ids.contains t do
            errs := errs + 1
            out := out.push s!"{rel}:{n + 1}: error: `{t}` is not a claim of the model"
      if dir.isNone then continue
      let low := l.toLower
      for (_, names) in books do
        for name in names do
          if own.any (fun o => o == name || (o.splitOn name).length > 1) then continue
          for kind in [" volume ", " book "] do
            for (before, rest) in after low (name ++ kind) do
              if before.any Char.isAlpha then continue
              unless verbs.any (fun v => rest.startsWith (v ++ " ") || rest.startsWith (v ++ ",")) do continue
              -- the ids in the line as written (lower case loses their namespaces' capitals)
              unless (spans (l.drop (l.length - rest.length)).toString).any
                  (fun t => ids.contains t || idShaped prefixes t) do
                warns := warns + 1
                out := out.push s!"{rel}:{n + 1}: warning: \"{name}{kind}{(rest.take 40).toString}...\" names \
                  another book's claim with no id after it"
  IO.FS.writeFile (root / "bld/sherlock/claim-ids.txt") ("\n".intercalate out.toList ++ "\n")
  for l in out do IO.println l
  IO.println s!"claim ids: {cited} cited, {errs} not in the model; {warns} cross-book claims without an id; \
    bld/sherlock/claim-ids.txt"
  if errs > 0 then throw (IO.userError s!"{errs} cited claim ids are not in the model")

end Sherlock.ClaimIds
