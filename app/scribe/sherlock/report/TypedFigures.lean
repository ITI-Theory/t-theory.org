/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/
import Lean.Data.Json

/-!
# Typed figures, decided against the judges' (ISS-182 item 3)

A number a judge computed is cited from its export (`{{Val id}}`), never typed. `python sherlock/typed_counts.py` lists
every number a book types in a paragraph or table row that names a judge, a record or a claim id
(`bld/sherlock/typed-figures.json`); this resolves each name to its judge (a claim to the judge that declares it, a
record Book.X to Book.XJudge) and fails on a typed number equal to one of those judges' figures (bld/usc/model.json,
`figures`, each with its `judge`): it should cite the figure. A number equal to no figure of the judges cited is left
alone (a registered bar, a design count, a diagnostic computed outside the judge). Readings checked and kept typed are
listed in `accepted`, each with its reason. Run: `make -C sherlock typed-counts`.
-/

open Lean

/-- Typed numbers read and kept: (file, the typed text, words standing around it, why). The words pin the reading
to its sentence, so the same number elsewhere in the file is still checked. -/
def accepted : List (String × String × String × String) :=
  let b := "books/T-Theory/"
  [(b ++ "astrophysics-cosmology/book-astrophysics-cosmology.md", "thirteen", "power thirteen",
      "an exponent of the tidal law (thirteen halves, thirteen thirds), not the tides' share"),
   (b ++ "astrophysics-cosmology/book-astrophysics-cosmology.md", "13", "13/3", "the same exponent, 13/3"),
   (b ++ "background/book-background.md", "20", "young adults", "Fantasia's design: 20 young adults"),
   (b ++ "background/book-background.md", "20", "elderly", "Fantasia's design: 20 elderly"),
   (b ++ "background/book-background.md", "18", "18 to 22", "the youngest age band, 18 to 22"),
   (b ++ "law/book-law.md", "18", "18 to 22", "the youngest age band, 18 to 22"),
   (b ++ "complex-systems/book-complex-systems.md", "18", "18 of 20 seeds against",
      "seeds of 20 in which the stubborn held the flock (20 less the 2 that turned), not the kernel's 18 turns"),
   (b ++ "complex-systems/book-complex-systems.md", "18", "18 at 1,600",
      "the kernel's drop from 1% to 2% stubborn at 1,600 agents (20 less 2), not a count of turns"),
   (b ++ "complex-systems/book-complex-systems.md", "20", "of 20 seeds", "the seeds run, the design"),
   (b ++ "social-science/book-social-science.md", "12", "used 12 in their model",
      "Centola et al.'s model's memory, not the naming game's"),
   (b ++ "background/book-background.md", "20", "registered 20", "the registered bar, D1's twenty"),
   (b ++ "neuroscience/book-neuroscience.md", "twenty", "registered twenty", "the registered bar, D1's twenty"),
   (b ++ "background/book-background.md", "100", "of 100", "the cues run, the design"),
   (b ++ "background/book-background.md", "64", "64 parcels", "the parcels, the design"),
   (b ++ "background/book-background.md", "13", "13 of 19", "the hysteresis count, from a judge with no figures"),
   (b ++ "background/book-background.md", "200", "of 200", "the retrievals run, the design"),
   (b ++ "computer-science/book-computer-science.md", "200", "of 200", "the retrievals run, the design"),
   (b ++ "music-arts/book-music-arts.md", "30", "30 people", "the CASE dataset's participants"),
   (b ++ "neuroscience/book-neuroscience.md", "12", "10, 12 or 14", "the registered strengths")]

/-- A dotted name less its last part. -/
def parent (n : String) : String := ".".intercalate (n.splitOn ".").dropLast

#eval show IO Unit from do
  let top ← IO.Process.output { cmd := "git", args := #["rev-parse", "--show-toplevel"] }
  let root : System.FilePath := top.stdout.trimAscii.toString
  let model ← IO.ofExcept (Json.parse (← IO.FS.readFile (root / "bld/usc/model.json")))
  let figs ← IO.ofExcept ((model.getObjValD "figures").getArr?)
  let claims ← IO.ofExcept ((model.getObjValD "claims").getArr?)
  let str (j : Json) (k : String) : String := (j.getObjValAs? String k).toOption.getD ""
  -- a claim id to its judge
  let mut judgeOf : Std.HashMap String String := {}
  for c in claims do judgeOf := judgeOf.insert (str c "id") (parent (str c "name"))
  -- a judge to its figures (id, value)
  let mut byJudge : Std.HashMap String (Array (String × String)) := {}
  for f in figs do
    byJudge := byJudge.insert (str f "judge") ((byJudge.getD (str f "judge") #[]).push (str f "id", str f "value"))
  let cands ← IO.ofExcept ((← IO.ofExcept (Json.parse (← IO.FS.readFile (root / "bld/sherlock/typed-figures.json")))).getArr?)
  let mut out : Array String := #[]
  let mut errs := 0
  let mut kept := 0
  for c in cands do
    let refs := ((c.getObjValAs? (Array String) "refs").toOption.getD #[]).toList
    let judges := refs.flatMap fun r =>
      ["TTLib.Books." ++ r, "TTLib.Books." ++ r ++ "Judge"] ++ ((judgeOf.get? r).map ([·])).getD []
    let at_ := s!"{str c "file"}:{(c.getObjValAs? Nat "line").toOption.getD 0}"
    let hits := judges.eraseDups.flatMap fun j => ((byJudge.getD j #[]).filter (·.2 == str c "value")).toList
    match hits.head? with
    | none => pure ()
    | some (id, _) =>
      if let some (_, _, _, why) := accepted.find? (fun (f, t, w, _) =>
          f == str c "file" && t == str c "typed" && ((str c "context").splitOn w).length > 1) then
        kept := kept + 1
        out := out.push s!"{at_}: info: \"{str c "typed"}\" kept typed: {why}"
      else
        errs := errs + 1
        out := out.push s!"{at_}: error: \"{str c "typed"}\" is the judge's figure: cite {"{{"}Val {id}{"}}"} \
          ({(hits.map (·.1)).eraseDups.length} figure(s) of that value)"
  IO.FS.writeFile (root / "bld/sherlock/typed-figures.txt") ("\n".intercalate out.toList ++ "\n")
  for l in out do if (l.splitOn ": error:").length > 1 then IO.println l
  IO.println s!"typed figures: {errs} typed where the cited judge has the figure, {kept} kept typed \
    (sherlock/report/TypedFigures.lean, `accepted`); bld/sherlock/typed-figures.txt"
  if errs > 0 then throw (IO.userError s!"typed figures: {errs} typed where the judge has the figure")
