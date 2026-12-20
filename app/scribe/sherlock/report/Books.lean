/-
Copyright (c) 2026 Alistair Johnson. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE-APACHE.
Authors: Alistair Johnson
-/
import TTLib.Books.Progress

/-!
# The books at a glance (ISS-114): `make books`

One line per book, in the series' order: its number, folder, own words (the book's text without its YAML front matter,
plus its cheat sheet's body, split on whitespace: ISS-114's measure), how far below the 30,000-word floor a domain book
still is, its stage (TTLib.Books.Progress), and its `{{Visualize}}` figures and `{{Scene}}` tags, counted in the
files. Nothing here is typed: the stages are Progress's, the rest is counted now.
-/

open TTLib.Books TTLib.Books.Progress

def readOr (p : System.FilePath) : IO String := do
  if ← p.pathExists then IO.FS.readFile p else pure ""

def pad (n : Nat) (s : String) : String := s ++ String.ofList (List.replicate (n - s.length) ' ')
def padL (n : Nat) (s : String) : String := String.ofList (List.replicate (n - s.length) ' ') ++ s

def thousands (n : Nat) : String :=
  if n < 1000 then toString n else
  let r := n % 1000
  thousands (n / 1000) ++ "," ++ (if r < 10 then "00" else if r < 100 then "0" else "") ++ toString r
decreasing_by omega

#eval show IO Unit from do
  let folders : List (Nat × String) :=
    (Series.books.map fun b => (b.number, b.folder)) ++ [(99, "background")]
  IO.println s!"{pad 4 "#"}{pad 24 "book"}{padL 8 "words"}{padL 10 "to 30k"}  {pad 9 "stage"}{padL 8 "figures"}{padL 8 "scenes"}  since"
  let mut ready := 0
  let mut writing := 0
  for (n, f) in folders do
    let dir : System.FilePath := "books/T-Theory" / f
    let book ← readOr (dir / s!"book-{f}.md")
    let sheet ← readOr (dir / s!"booklet-{f}-body.md")
    let words := ownWords book sheet
    let (stage, since) := ((Progress.stages.find? (·.1 == f)).map (·.2)).getD (.later, "")
    if stage == .ready then ready := ready + 1
    if stage == .writing then writing := writing + 1
    let short := if stage == .writing && words < Progress.wordFloor then thousands (Progress.wordFloor - words) else ""
    let num := if n == 99 then "-" else toString n
    IO.println s!"{pad 4 num}{pad 24 f}{padL 8 (thousands words)}{padL 10 short}  {pad 9 stage.words}{padL 8 (toString (occurrences book figureTag))}{padL 8 (toString (occurrences book sceneTag))}  {since}"
  IO.println s!"{ready} ready for the author's reading, {writing} being written (ISS-114)"
