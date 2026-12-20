/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/
import Lean.Data.Json

/-!
# Every ledger's verdicts at a glance (ISS-114, dev-done point 2): `make -C sherlock verdicts`

The export (`make -C sherlock export`, TTLib/Tools/Export.lean) computes each ledger row's verdict as `#labels` does:
the row's labels against its claim's state. This lays them out, one line per ledger, and names every row that is
UNBACKED or CONTRADICTED (a dev-done book has none). Nothing is decided here; the export decided it.
-/

open Lean

#eval show IO Unit from do
  let top ← IO.Process.output { cmd := "git", args := #["rev-parse", "--show-toplevel"] }
  let root : System.FilePath := top.stdout.trimAscii.toString
  let j ← IO.ofExcept (Json.parse (← IO.FS.readFile (root / "bld/usc/model.json")))
  let ledgers ← IO.ofExcept ((j.getObjValD "ledgers").getArr?)
  let words := ["agrees", "understated", "unrecorded", "UNBACKED", "CONTRADICTED"]
  let mut bad := 0
  for l in ledgers do
    let name := (l.getObjValAs? String "name").toOption.getD "?"
    let rows := ((l.getObjValD "rows").getArr?).toOption.getD #[]
    let mut counts : Array Nat := #[0, 0, 0, 0, 0]
    let mut flagged : Array String := #[]
    for r in rows do
      let v := (r.getObjValAs? String "verdict").toOption.getD ""
      let i := (words.findIdx? (· == v)).getD 4
      counts := counts.modify i (· + 1)
      if i ≥ 3 then
        flagged := flagged.push s!"    {v}: {(r.getObjValAs? String "id").toOption.getD "?"}"
    bad := bad + counts[3]! + counts[4]!
    IO.println s!"{name}: {rows.size} rows; {counts[0]!} agree, {counts[1]!} understated, {counts[2]!} unrecorded, {counts[3]!} unbacked, {counts[4]!} contradicted"
    for f in flagged do IO.println f
  IO.println s!"verdicts: {ledgers.size} ledgers, {bad} rows unbacked or contradicted (bld/usc/model.json)"
