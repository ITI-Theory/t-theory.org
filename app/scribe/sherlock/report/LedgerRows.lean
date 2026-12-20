/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/
import Lean.Data.Json

/-!
# The books' ledgers, complete and consistent (ISS-182 item 2): `make -C sherlock ledger-rows`

From the export (`make -C sherlock export`, bld/usc/model.json), two questions the per-row verdicts do not ask:
(a) **unlisted**: a claim declared under a book (`TTLib.Books.<Book>...`, its judges' included) that no ledger of that
book labels; (b) **inconsistent**: one claim labelled differently in two ledgers. Each is printed with its book; the
counts end the report. A refuted registered prediction may stand behind its judge's verdict row (Physics' `cSky`),
so unlisted claims are counted apart by state.
-/

open Lean

def bookOf (name : String) : Option String :=
  match name.splitOn "." with
  | "TTLib" :: "Books" :: b :: _ :: _ => some b   -- a claim inside a book's namespace; `TTLib.Books.c` is shared
  | _ => none

#eval show IO Unit from do
  let top ← IO.Process.output { cmd := "git", args := #["rev-parse", "--show-toplevel"] }
  let root : System.FilePath := top.stdout.trimAscii.toString
  let j ← IO.ofExcept (Json.parse (← IO.FS.readFile (root / "bld/usc/model.json")))
  let claims ← IO.ofExcept ((j.getObjValD "claims").getArr?)
  let ledgers ← IO.ofExcept ((j.getObjValD "ledgers").getArr?)
  -- each book's labelled claim ids, and every id's label sets across all ledgers
  let mut listed : Std.HashMap String (Std.HashSet String) := {}
  let mut labelsOf : Std.HashMap String (Array (String × String)) := {}
  for l in ledgers do
    let lname := (l.getObjValAs? String "name").toOption.getD "?"
    let rows := ((l.getObjValD "rows").getArr?).toOption.getD #[]
    for r in rows do
      let id := (r.getObjValAs? String "id").toOption.getD "?"
      let labs := ((r.getObjValD "labels").getArr?).toOption.getD #[]
      let ls := ", ".intercalate (labs.toList.map fun x => (x.getStr?).toOption.getD "?")
      if let some b := bookOf lname then
        listed := listed.insert b ((listed.getD b {}).insert id)
      labelsOf := labelsOf.insert id ((labelsOf.getD id #[]).push (lname, ls))
  let states := ["kernel-verified", "derived", "frontier", "open", "refuted", "inconsistent"]
  let mut unlisted : Std.HashMap String (Array (String × Nat)) := {}
  for c in claims do
    let name := (c.getObjValAs? String "name").toOption.getD ""
    let id := (c.getObjValAs? String "id").toOption.getD "?"
    let k := (c.getObjValAs? Nat "k").toOption.getD 3
    if let some b := bookOf name then
      unless (listed.getD b {}).contains id do
        unlisted := unlisted.insert b ((unlisted.getD b #[]).push (id, k))
  let mut nUnlisted := 0
  let mut nRefuted := 0
  for (b, xs) in unlisted.toList.toArray.qsort (·.1 < ·.1) do
    let refuted := xs.filter (·.2 == 4)
    let rest := xs.filter (·.2 != 4)
    nUnlisted := nUnlisted + rest.size
    nRefuted := nRefuted + refuted.size
    IO.println s!"{b}: {rest.size} unlisted, {refuted.size} refuted unlisted"
    for (id, k) in rest do IO.println s!"    unlisted: {id} ({states[k]!})"
  let mut nInconsistent := 0
  for (id, uses) in labelsOf.toList.toArray.qsort (·.1 < ·.1) do
    -- a row may add a second label for its own reading (Clinical Psychology's `interpretive`); the books must share one
    let sets := uses.map fun (_, ls) => ls.splitOn ", "
    let common := sets.foldl (fun acc s => acc.filter s.contains) (sets[0]!)
    if common.isEmpty then
      nInconsistent := nInconsistent + 1
      IO.println (s!"inconsistent: {id}: " ++ "; ".intercalate (uses.toList.map fun (l, ls) => s!"{l} [{ls}]"))
  IO.println s!"ledger-rows: {nUnlisted} claims in no ledger of their book, {nRefuted} refuted ones beside them, \
    {nInconsistent} claims labelled differently in two ledgers (bld/usc/model.json)"
  if nUnlisted + nInconsistent > 0 then
    throw (IO.userError "ledger-rows: add the rows, or make the labels agree")
