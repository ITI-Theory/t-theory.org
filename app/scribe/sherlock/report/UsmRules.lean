/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/
import TTLib.Machine.Rules

/-!
# THE RULES, decided (ISS-160)

Reads what `sherlock/usm_rules.py` recorded (bld/app/usm-rules-evidence.json: the USM's model built or not, each app
check passed or not) and THE RULES' walk over every page (bld/app/rules-check.json, `npm run check:rules`), and decides
each of `TTLib.Machine.Rules`: HOLDS when everything it names passes, FAILS when anything does (naming what, and on
which pages), UNCHECKED when nothing tests it yet. Writes bld/app/usm-rules.md; fails the run on a rule that fails.
Run: `make usm-rules`.
-/

open Lean TTLib.Machine.Rules

namespace Sherlock.UsmRules

def flag (j : Json) (k : String) : Option Bool := (j.getObjValAs? Bool k).toOption

#eval show IO Unit from do
  let top ← IO.Process.output { cmd := "git", args := #["rev-parse", "--show-toplevel"] }
  let root : System.FilePath := top.stdout.trimAscii.toString
  let ev ← IO.ofExcept (Json.parse (← IO.FS.readFile (root / "bld/app/usm-rules-evidence.json")))
  let pages ← IO.ofExcept ((← IO.ofExcept (Json.parse (← IO.FS.readFile (root / "bld/app/rules-check.json")))).getArr?)
  let lean := (flag ev "lean").getD false
  let checks := (ev.getObjValD "checks")
  let mut out : Array String := #["# THE RULES, decided", "",
    "From TTLib.Machine.Rules; the evidence from `make usm-rules` (sherlock/usm_rules.py, npm run check:rules).", "",
    "| # | Rule | Verdict | Evidence |", "|---|---|---|---|"]
  let mut fails := 0
  let mut held := 0
  for r in all do
    let mut why : Array String := #[]
    let mut bad := false
    for e in r.evidence do
      match e with
      | .lean ts =>
        why := why.push s!"Lean {", ".intercalate ts}: {if lean then "holds" else "FAILS (the model did not build)"}"
        bad := bad || !lean
      | .check n =>
        let ok := (flag checks n).getD false
        why := why.push s!"check:{n} {if ok then "passes" else "FAILS"}"
        bad := bad || !ok
      | .page f =>
        let failing := pages.toList.filterMap fun p =>
          if flag p f == some false then (p.getObjValAs? String "url").toOption else none
        let tested := (pages.toList.filter fun p => (flag p f).isSome).length
        why := why.push (if failing.isEmpty then s!"pages' {f}: {tested} pass"
          else s!"pages' {f}: FAILS on {failing.length} of {tested} ({", ".intercalate (failing.take 6)}{if failing.length > 6 then ", ..." else ""})")
        bad := bad || !failing.isEmpty || tested == 0
    let verdict := if r.evidence.isEmpty then "UNCHECKED" else if bad then "FAILS" else "HOLDS"
    if verdict == "FAILS" then fails := fails + 1
    if verdict == "HOLDS" then held := held + 1
    out := out.push s!"| {r.number} | {r.name} | {verdict} | {"; ".intercalate why.toList} |"
    IO.println s!"{r.number}. {r.name}: {verdict}"
  IO.FS.writeFile (root / "bld/app/usm-rules.md") ("\n".intercalate out.toList ++ "\n")
  IO.println s!"THE RULES: {held} hold, {fails} fail, {all.length - held - fails} unchecked; bld/app/usm-rules.md"
  if fails > 0 then throw (IO.userError s!"{fails} of THE RULES fail")

end Sherlock.UsmRules
