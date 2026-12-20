/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/
import Lean

/-!
# Python and YAML, sorted (the author's eye, 10 Dec)

The author, 10 Dec, doing "half a UAT, half a Moriarty ... look for python, yaml ... does it look wrong": every
`.py` and `.yaml` file in U is a question, should this be Lean? Each is sorted by the first rule its path matches
(the rules are Copilot's first sort, 10 Dec, for the author to correct):

* `theory`: what the theory says, held as YAML: to TTLib (ISS-141, box 6);
* `sherlock`: Sherlock's own data (cases, readings, faults, rivals): to Sherlock's Lean;
* `app`: the Soma Machine's model (tours, rooms, scenes): to the USM's model, which reads TTLib (ISS-160);
* `record`: a record or a build setting (a release, a licence, pandoc's defaults, a book's manifest): stays;
* `pyDecides`: Python that decides (a check, a verdict, a count): to Lean, over time (the tool rule: Lean decides);
* `pyIO`: Python that moves files, translates, plots or simulates (numerics): stays.

`lake env lean sherlock/report/Inventory.lean` (from U's root; `make -C sherlock inventory`) asks git for the files,
counts each kind, lists the theory and the deciding Python by name, and fails on a file no rule sorts. The two
counts to bring down are `theory` and `pyDecides`.
-/

namespace Inventory

inductive Kind where
  | theory | sherlock | app | record | pyDecides | pyIO
  deriving DecidableEq, Repr, Inhabited

def Kind.name : Kind → String
  | .theory => "theory (to TTLib)" | .sherlock => "Sherlock's data (to its Lean)"
  | .app => "the app's model (to the USM's)" | .record => "records and settings (stay)"
  | .pyDecides => "Python that decides (to Lean)" | .pyIO => "Python that moves files, plots or simulates (stays)"

def Kind.short : Kind → String
  | .theory => "theory" | .sherlock => "Sherlock's" | .app => "app" | .record => "record"
  | .pyDecides => "Python deciding" | .pyIO => "Python moving files"

def all : List Kind := [.theory, .sherlock, .app, .record, .pyDecides, .pyIO]

/-- A rule: a path prefix (or the whole path) and its kind; the first that matches wins. -/
def rules : List (String × Kind) :=
  -- YAML: the theory
  (["registry/analogies/", "registry/catalogues/",
    "registry/book-floors-confirmed.yaml",
    "paper/soma/lean-proofs-appendix/catalogue.yaml"].map (·, .theory)) ++
  -- YAML: Sherlock's (19 Dec, the first sort corrected: what a check is told, not what the theory says: the
  -- documents' contexts and disclaimer patterns for clinical.py, the books' promises for coverage.py, the words
  -- book_floors.py places rows by)
  (["registry/cases/", "registry/readings/", "registry/reading-sets/", "registry/reading.yaml",
    "registry/moriarty.yaml", "registry/rivals.yaml", "registry/bofh.yaml", "registry/ledger-accepted.yaml",
    "registry/visual-grammar.yaml", "registry/sound-grammar.yaml", "registry/level-types.gen.yaml",
    "registry/book-floors.gen.yaml", "registry/presence.yaml", "registry/microtheories.yaml",
    "registry/scopes.yaml", "registry/floor-words.yaml"].map (·, .sherlock)) ++
  -- YAML: the app's (universe.yaml: a score's modes read as a SpaceEngine universe, an artistic mapping)
  (["registry/tours/", "registry/paths/", "registry/viewers/", "registry/questions/", "registry/scores/",
    "registry/studio/", "registry/audio/", "registry/audio.yaml", "registry/televator.yaml",
    "registry/hubs.yaml", "registry/scenes.yaml", "registry/views.yaml", "registry/users.yaml",
    "registry/gallery.yaml", "registry/show.yaml", "registry/thought-regions.yaml", "registry/help.yaml",
    "registry/scenes-built.yaml", "registry/universe.yaml", "apps/",
    "docs/narration/"].map (·, .app)) ++
  -- YAML: records and settings (the app's first data contract, operator-theory.yaml, falls under the app's above: read
  -- by no code since the registry and TTLib took its parts, kept as the document the books cite)
  (["registry/licences.yaml", "registry/procedures.yaml", "registry/release.yaml", "registry/nlm-packs.yaml",
    "registry/papers.gen.yaml", "books/", "Part2/",
    "paper/defaults/", "lib/defaults/", "uat/", ".github/",
    "lean/"].filter (!·.endsWith ".py") |>.map (·, .record)) ++
  -- Python that decides
  ((["ai_use", "appaudit", "axioms", "bofh", "chain", "chats", "clinical", "cover_letter", "coverage", "delta",
    "equations", "features", "fieldreading", "footprint", "gaps", "impact", "layer", "leakage", "ledger",
    "level_types", "links", "macfac", "model", "moriarty", "names", "neighbours", "nlm_test", "presence", "privacy",
    "provenance", "readback", "readings", "rivals", "semtrans_compare", "kbindex_compare", "sme", "sound_grammar",
    "standalone", "stress_quant", "usc", "visual_grammar", "writers"].map (s!"sherlock/{·}.py")) ++
    ["paper/scripts/check_", "paper/scripts/count_sorries.py", "paper/scripts/paper_status.py"]).map (·, .pyDecides) ++
  -- Python that moves files, translates, plots or simulates (a book's measurement script: the data fetched and
  -- reduced to the record its judge decides in Lean)
  (["sherlock/", "paper/scripts/", "paper/figures/", "paper/soma/", "lib/", "Part2/", "uat/scripts/",
    "apps/", "books/"].map (·, .pyIO))

/-- A file's kind: the first rule its path matches, Python only by a Python rule. -/
def classify (f : String) : Option Kind :=
  let py := f.endsWith ".py"
  (rules.find? fun (p, k) =>
    (py == (k == .pyDecides || k == .pyIO)) && (f == p || (p.endsWith "/" || p.endsWith "_") && f.startsWith p))
    |>.map (·.2)

#guard classify "sherlock/bofh.py" == some .pyDecides
#guard classify "sherlock/aff.py" == some .pyIO
#guard classify "paper/soma/lean-proofs-appendix/catalogue.yaml" == some .theory
#guard classify "apps/instrument/mother/bridge.py" == some .pyIO
#guard classify "books/T-Theory/geophysics/sed_bvalues.py" == some .pyIO
#guard classify "registry/level-types.gen.yaml" == some .sherlock

open Lean in
#eval show IO Unit from do
  -- From the repository's root whatever the working folder: git lists paths relative to where it runs
  let top ← IO.Process.output { cmd := "git", args := #["rev-parse", "--show-toplevel"] }
  let root : System.FilePath := top.stdout.trimAscii.toString
  let out ← IO.Process.output { cmd := "git", args := #["ls-files", "*.py", "*.yaml", "*.yml"], cwd := root }
  let files := (out.stdout.splitOn "\n").filter fun f =>
    f != "" && (f.splitOn ".OBSOLETE").length == 1 && (f.splitOn "node_modules/").length == 1
  let mut lines : Array String := #["# Python and YAML, sorted", "",
    "Written by `sherlock/report/Inventory.lean` (the rules there; Copilot's first sort, for the author to correct).", ""]
  let mut unsorted : Array String := #[]
  for k in all do
    let these := files.filter (classify · == some k)
    lines := lines.push s!"- {these.length} {k.name}"
  for f in files do
    if (classify f).isNone then unsorted := unsorted.push f
  for k in [Kind.theory, .pyDecides] do
    lines := lines ++ #["", s!"## {k.name}", ""] ++ (files.filter (classify · == some k)).toArray.map (s!"- `{·}`")
  IO.FS.createDirAll (root / "bld/sherlock")
  IO.FS.writeFile (root / "bld/sherlock/inventory.md") ("\n".intercalate lines.toList ++ "\n")
  IO.println (s!"inventory: {files.length} files; " ++ ", ".intercalate
    (all.map fun k => s!"{(files.filter (classify · == some k)).length} {k.short}") ++ "; bld/sherlock/inventory.md")
  unless unsorted.isEmpty do
    throw <| IO.userError s!"no rule sorts these: {unsorted.toList}"

end Inventory
