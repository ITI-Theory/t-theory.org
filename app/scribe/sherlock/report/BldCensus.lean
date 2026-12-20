/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/

/-!
# bld/'s census (ISS-181)

bld/ had grown to 20 GB (the author, 18 Dec: "we need a plan for this incase we delete wrong stuff"). Each top folder
of bld/ is listed here once, with its kind and what writes it; this reads the disk (sizes only) and decides:

* **cheap**: `make` rebuilds it in minutes (a PDF, an export, a check's screenshots): `make clean-bld GO=1` deletes it;
* **costly**: rebuildable, but by downloads or long runs (experiment data, seismic records, simulations): kept;
* **keep**: a measurement that cannot be repeated as it was (a timing run's log): kept, never cleaned;
* **orphan**: nothing in the repository writes it now: listed for the author to decide, never deleted here.

A folder on disk with no entry fails the run (a new writer needs its line). Loose files at bld/'s top (screenshots,
logs, stamps) are counted with the orphans and never deleted here: a registered run's log was found among them.
Run: `make bld-census` (the census), `make clean-bld` (a dry run: what would go, and its size),
`make clean-bld GO=1` (deletes the cheap kind; the author's call, ISS-182 item 10 (a)), `make clean-bld WHAT=<folder>`
(one costly folder by name, dry run first; the keep kind is refused).
-/

namespace Sherlock.BldCensus

inductive Kind | cheap | costly | keep | orphan
  deriving DecidableEq, Repr

def Kind.name : Kind → String
  | .cheap => "cheap" | .costly => "costly" | .keep => "keep" | .orphan => "orphan"

/-- Each top folder of bld/: its kind and what writes it. -/
def folders : List (String × Kind × String) :=
  [ -- documents and exports, rebuilt by make in minutes
    ("books", .cheap, "make -C books/T-Theory pdf booklets"), ("papers", .cheap, "make -C paper"),
    ("atlas", .cheap, "make -C Part2/book/field-atlas"), ("gallery", .cheap, "make -C Part2/book/gallery-of-thoughts"),
    ("textbook", .cheap, "make -C Part2/book/field-atlas-textbook"), ("gateway", .cheap, "books/T-Theory/gateway (map.py)"),
    ("usc", .cheap, "make -C sherlock export, aff (model.json, the HUD)"), ("ttlib", .cheap, "make ttlib-check"),
    ("release", .cheap, "the release lines (release.lua, IssueCounts)"), ("check", .cheap, "make check (bld/check/ok)"),
    ("examples", .cheap, "make examples"), ("visualize", .cheap, "make figures-check (coverage.py)"),
    ("web", .cheap, "make web"), ("nlm", .cheap, "make -C sherlock nlm-pack"), ("geotime", .cheap, "sherlock geotime.py"),
    ("before-after", .cheap, "sherlock before_after.py"), ("layers", .cheap, "sherlock layer.py, appaudit.py"),
    ("narration", .cheap, "docs/narration's Makefile"), ("preview", .cheap, "usc.nvim's previews"),
    ("universe", .cheap, "lib/universe/universe.py"), ("scores", .cheap, "lib/scores/emotionml.py"),
    ("usm", .cheap, "make usm (mother/usm.py)"),
    -- the Soma Machine's build and its checks' screenshots, remade by the checks
    ("app", .cheap, "the operator's build and checks"), ("app-audit", .cheap, "the app checks (scripts/*-check.mjs)"),
    ("baseline", .cheap, "baseline-check.mjs"), ("bodymap", .cheap, "bodymap-check.mjs"),
    ("console", .cheap, "console-check.mjs"), ("fx", .cheap, "fx-check.mjs"), ("instrument", .cheap, "instrument-check.mjs"),
    ("journey", .cheap, "journey-check.mjs"), ("poke", .cheap, "poke-check.mjs"), ("rooms", .cheap, "rooms-check.mjs"),
    ("splash", .cheap, "splash-check.mjs"), ("televator", .cheap, "televator-check.mjs"),
    ("thought", .cheap, "thought-check.mjs"), ("ship", .cheap, "ship-check.mjs"), ("publicity", .cheap, "publicity.mjs"),
    ("show", .cheap, "record-show.mjs"),
    -- rebuildable, but by downloads or long runs
    ("data", .costly, "the experiments' downloads (make clean-data lists them)"),
    ("geophysics", .costly, "seismic downloads and cross-correlations (c_cwi.py, noise_ncf.py): hours"),
    ("sherlock", .costly, "Sherlock's reports, and the NextKB and OpenCyc extracts beside them"),
    ("opencyc", .costly, "the OpenCyc dump, downloaded"), ("terrain", .costly, "sky-prep.py's downloads"),
    ("anatomy", .costly, "BodyParts3D, downloaded (lib/anatomy/bp3d.py)"), ("spaceengine", .costly, "se-catalog.py"),
    ("workingmodel", .costly, "the working model's runs (hours; their records are in Lean)"),
    ("film", .costly, "the film's renders"), ("voice", .costly, "the voices compared (mother/voices.py)"),
    ("live", .costly, "Ableton Live's install files (lib/audio/live_install.py)"),
    -- timing runs: the inputs are remade by rerunning the measurement; the logs are committed beside their books
    -- (books/T-Theory/computer-science/runs/, 19 Dec), as their records are in Lean
    ("certcost", .costly, "certificate_cost.py's timing run (its log in books/T-Theory/computer-science/runs/)"),
    ("decide_cost", .costly, "decide_cost.py's timing runs (their logs in books/T-Theory/computer-science/runs/)"),
    -- nothing in the repository writes these now
    ("complex", .orphan, ""), ("cytoscape", .orphan, ""), ("fv", .orphan, ""), ("hangar", .orphan, ""),
    ("logs", .orphan, ""), ("looks", .orphan, ""), ("milestones", .orphan, ""), ("stage-c", .orphan, ""),
    ("sweep-dist", .orphan, ""), ("tmp", .orphan, ""), ("ttheory", .orphan, ""), ("vendor", .orphan, ""),
    ("rooted-atlas", .orphan, "its writer, the rooted atlas's build, is retired"),
    ("stale-outputs", .orphan, "PDFs no target writes any more (renamed books and papers), moved aside on 19 Dec") ]

/-- The bytes under a path. -/
partial def bytes (p : System.FilePath) : IO Nat := do
  if ← p.isDir then
    let mut n := 0
    for e in ← p.readDir do
      n := n + (← bytes e.path)
    return n
  else
    return (← p.metadata).byteSize.toNat

def gb (n : Nat) : String :=
  let t := (n + 5000000) / 10000000
  s!"{t / 100}.{if t % 100 < 10 then "0" else ""}{t % 100} GB"

end Sherlock.BldCensus

open Sherlock.BldCensus in
#eval show IO Unit from do
  let top ← IO.Process.output { cmd := "git", args := #["rev-parse", "--show-toplevel"] }
  let root : System.FilePath := top.stdout.trimAscii.toString
  let bld := root / "bld"
  let go := (← IO.getEnv "GO").getD "" == "1"
  let clean := (← IO.getEnv "CLEAN").getD "" == "1"
  -- one costly folder by name (`make clean-bld WHAT=opencyc GO=1`); the keep kind is refused
  let what := (← IO.getEnv "WHAT").getD ""
  if clean && !what.isEmpty then
    match folders.find? (·.1 == what) with
    | some (_, .costly, who) =>
      let n ← bytes (bld / what)
      if go then IO.FS.removeDirAll (bld / what)
      IO.println s!"clean-bld{if go then "" else " (dry run)"}: bld/{what}, {gb n}, the costly kind ({who}): \
        {if go then "deleted; remake it with its writer" else "`GO=1` deletes it"}"
    | some (_, k, _) =>
      throw (IO.userError s!"clean-bld: bld/{what} is {k.name}: only a costly folder goes by name; the keep kind never")
    | none => throw (IO.userError s!"clean-bld: bld/{what} has no entry in the census")
    return
  let mut out : Array String := #[]
  let mut unknown : Array String := #[]
  let mut totals : List (Kind × Nat) := [(.cheap, 0), (.costly, 0), (.keep, 0), (.orphan, 0)]
  let mut gone := 0
  let mut loose := 0
  for e in (← bld.readDir).qsort (·.fileName < ·.fileName) do
    let n ← bytes e.path
    if !(← e.path.isDir) then
      -- loose files (screenshots, logs, stamps) are listed, never deleted here: a measurement's log was found among
      -- them (decide_cost_run1.log, 19 Dec), now committed beside its book
      loose := loose + n
      totals := totals.map fun (k, t) => if k == .orphan then (k, t + n) else (k, t)
      continue
    match folders.find? (·.1 == e.fileName) with
    | none => unknown := unknown.push e.fileName
    | some (_, k, who) =>
      totals := totals.map fun (k', t) => if k' == k then (k', t + n) else (k', t)
      out := out.push s!"{gb n}  {k.name}  {e.fileName}{if who.isEmpty then "" else s!" ({who})"}"
      if clean && k == .cheap then
        if go then IO.FS.removeDirAll e.path
        gone := gone + n
  for f in folders do
    unless ← (bld / f.1).pathExists do out := out.push s!"   -     {f.2.1.name}  {f.1} (listed, not on disk)"
  IO.FS.writeFile (root / "bld/bld-census.txt") ("\n".intercalate out.toList ++ "\n")
  IO.println s!"bld census: {"; ".intercalate (totals.map fun (k, t) => s!"{k.name} {gb t}")} (loose files {gb loose}); \
    bld/bld-census.txt"
  for (f, k, _) in folders do
    if k == .orphan && (← (bld / f).pathExists) then
      IO.println s!"  orphan: bld/{f}: nothing in the repository writes it now; the author decides"
  if clean then
    IO.println (if go then s!"clean-bld: deleted the cheap kind, {gb gone}"
      else s!"clean-bld (dry run): would delete the cheap kind, {gb gone}; `make clean-bld GO=1` to do it")
  unless unknown.isEmpty do
    throw (IO.userError s!"bld census: {unknown.size} folder(s) with no entry in sherlock/report/BldCensus.lean: \
      {", ".intercalate unknown.toList}")
