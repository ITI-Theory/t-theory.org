/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/
import Lean.Data.Json
import TTLib.Books.Progress

/-!
# The release dashboard's book data: `make release-dashboard`

Each book of the series (and Background), in the series' order: its publishing id (Dist/publishing.yaml's), number,
folder, title, stage (TTLib.Books.Progress), since, own words and how far below the floor a book being written still
is, counted now from the files as `make books-status` counts them. Written to bld/release/books.json; laid out, with
each item's publishing status, by the dashboard's Lua filter (ISS-114, QA item 11, to be written). Nothing here is
typed.
-/

open Lean TTLib.Books TTLib.Books.Progress

def readOr (p : System.FilePath) : IO String := do
  if ← p.pathExists then IO.FS.readFile p else pure ""

#eval show IO Unit from do
  let entries : List (String × Nat × String × String) :=
    (Series.books.map fun b => (b.id, b.number, b.folder, b.title)) ++
      [("C3-background", 99, "background", "[T]-Theory: Background")]
  let mut rows : Array Json := #[]
  for (id, n, f, title) in entries do
    let dir : System.FilePath := "books/T-Theory" / f
    let words := ownWords (← readOr (dir / s!"book-{f}.md")) (← readOr (dir / s!"booklet-{f}-body.md"))
    let (stage, since) := ((stages.find? (·.1 == f)).map (·.2)).getD (.later, "")
    let below := if stage == .writing && words < wordFloor then wordFloor - words else 0
    rows := rows.push <| Json.mkObj [("id", id), ("number", if n == 99 then Json.null else toJson n), ("folder", f),
      ("title", title), ("stage", stage.words), ("since", since), ("words", toJson words), ("below", toJson below)]
  let others := Progress.others.map fun (key, stage, why) =>
    Json.mkObj [("key", key), ("stage", stage.words), ("since", why)]
  IO.FS.createDirAll "bld/release"
  IO.FS.writeFile "bld/release/books.json"
    ((Json.mkObj [("books", Json.arr rows), ("others", Json.arr others.toArray)]).pretty ++ "\n")
  IO.println s!"bld/release/books.json: {rows.size} books, {others.length} other entries"
