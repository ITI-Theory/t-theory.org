/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/
import Lean.Data.Json

/-!
# Background's coverage (ISS-182 item 4)

Background teaches the substance behind every volume's results, so every registered test of every volume has its
entry there: each judge under `TTLib.Books` (the declaring namespace of a claim in the export, `bld/usc/model.json`)
is cited in books/T-Theory/background/book-background.md by its name (Book.XJudge), its record (Book.X) or one of
its claim ids, or `reasons` says why not. An uncited judge fails the run. Run: `make -C sherlock background-coverage`
(in the root `make check`). Output: bld/sherlock/background-coverage.txt.
-/

open Lean

namespace Sherlock.BackgroundCoverage

/-- Judges Background does not cite, each with the reason. -/
def reasons : List (String × String) :=
  [("Gateway.MapJudge", "tests the Gateway's own text (every piece placed on its map, its reading level): no result \
      with substance to teach"),
   ("Gateway.WhatIsJudge", "tests the Gateway's opening (TTLib's statement, its key claims and products in TTLib's \
      words): no result with substance to teach")]

/-- A dotted name less its last part. -/
def parent (n : String) : String := ".".intercalate (n.splitOn ".").dropLast

/-- The backticked words of a text. -/
def ticked (s : String) : List String :=
  let parts := s.splitOn "`"
  (List.range parts.length).filterMap fun i => if i % 2 = 1 then parts[i]? else none

end Sherlock.BackgroundCoverage

open Sherlock.BackgroundCoverage in
#eval show IO Unit from do
  let top ← IO.Process.output { cmd := "git", args := #["rev-parse", "--show-toplevel"] }
  let root : System.FilePath := top.stdout.trimAscii.toString
  let model ← IO.ofExcept (Json.parse (← IO.FS.readFile (root / "bld/usc/model.json")))
  let claims ← IO.ofExcept ((model.getObjValD "claims").getArr?)
  let str (j : Json) (k : String) : String := (j.getObjValAs? String k).toOption.getD ""
  -- each judge under TTLib.Books, but Background's own, with its claim ids
  let mut judges : Std.HashMap String (Array String) := {}
  for c in claims do
    let j := parent (str c "name")
    let parts := j.splitOn "."
    unless parts.length == 4 && parts.take 2 == ["TTLib", "Books"] && (parts.getLastD "").endsWith "Judge" do continue
    if parts[2]! == "Background" then continue
    judges := judges.insert j ((judges.getD j #[]).push (str c "id"))
  let text ← IO.FS.readFile (root / "books/T-Theory/background/book-background.md")
  let cited : Std.HashSet String := Std.HashSet.ofList ((ticked text).map fun t =>
    if t.startsWith "TTLib.Books." then t.drop "TTLib.Books.".length |>.toString else t)
  let mut out : Array String := #[]
  let mut missing := 0
  let mut excused := 0
  for (j, ids) in judges.toList.toArray.qsort (·.1 < ·.1) do
    let short := ".".intercalate ((j.splitOn ".").drop 2)
    let record := (short.dropEnd "Judge".length).toString
    if cited.contains short || cited.contains record || ids.any cited.contains then continue
    if let some (_, why) := reasons.find? (·.1 == short) then
      excused := excused + 1
      out := out.push s!"{short}: info: not in Background: {why}"
    else
      missing := missing + 1
      out := out.push s!"{short}: error: no Background entry cites it (its name, its record or one of its {ids.size} \
        claim ids)"
  IO.FS.writeFile (root / "bld/sherlock/background-coverage.txt") ("\n".intercalate out.toList ++ "\n")
  for l in out do if (l.splitOn ": error:").length > 1 then IO.println l
  IO.println s!"background coverage: {judges.size} judges, {missing} not cited, {excused} with a reason; \
    bld/sherlock/background-coverage.txt"
  if missing > 0 then throw (IO.userError s!"background coverage: {missing} judges not cited")
