# [Instrumentation](https://muk-labs.github.io/Instrumentation/)

Practice instrument ranges and notation, explore how instruments make sound, and compare orchestral forces. In the notation quiz, read a musical example, choose **correct** or **incorrect**, then **Resolve** to see the explanation and one possible correction.

**[Open the quiz →](https://muk-labs.github.io/Instrumentation/)**

**[Explore the sound labs →](https://muk-labs.github.io/Instrumentation/sound-labs.html)**

**[Compare orchestral forces →](https://muk-labs.github.io/Instrumentation/orchestra.html)**

**[Explore horns through time →](https://muk-labs.github.io/Instrumentation/horn-history.html)**

- 23 instrument models: strings, orchestral woodwinds, brass, and four mallet-percussion models.
- Five independently selectable rules: written range, transposition, a chord for one ordinary wind player, an attack accent on a tied continuation, and conflicting ordinary arco/pizzicato instructions.
- Use **Written / Sounding** above the staff to switch between the instrument’s written notation and the concert-pitch view. Transposition exercises keep the written view until Resolve to avoid revealing the answer.
- In transposition exercises, compare the written note with the proposed concert pitch. **Play pitch** sounds the pitch shown; after resolving an error, the correction shows and plays the matching concert pitch. Includes non-transposing instruments.
- Properly engraved clefs, notes, accidentals, ties, articulations and dynamics. Transposing instruments use **written pitch**.
- Compact training view: the score, answer buttons and short resolution stay on one screen. Instrument selection and full explanations open in dialogs.
- Range questions sit at the fringes: correct anchors are 0–2 semitones inside a boundary, incorrect anchors 1–2 semitones outside. Supporting notes and corrections stay near the same edge.
- Family and individual-instrument selection, German/English interface, keyboard controls and fullscreen for classroom use.
- 10 points per right answer in Spot errors, accuracy, streaks and recent practice history. Current questions and round progress survive a reload in the same browser. New Spot errors sessions preserve lifetime totals.
- No account or backend. Answers stay in local browser storage. JSON export is available from **Progress**.

The exercise concerns **ordinary playing and conventional notation**, with at most one defined issue in each incorrect question. Model qualifications and explanations distinguish range boundaries from absolute physical impossibility. For example, the tied-accent rule uses the conventional reading of an accent as a new attack; it does not claim that a held note cannot be emphasized. Extended techniques are excluded. Percussion currently means glockenspiel, xylophone, vibraphone and marimba; unpitched percussion is an expansion point.

## Use locally

Serve the repository as static files; no installation or production build is required:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. ES modules need an HTTP server rather than opening `index.html` directly. GitHub Pages serves the repository root. Paths are relative, including the locally bundled notation library and fonts.

Keyboard: **K** = correct, **F** = incorrect, **Enter** = resolve / next. Answers remain changeable until Resolve. Enter then advances to the next example without scrolling. Settings are available through the gear button. There is no timer.

Browser storage is device/browser specific; clearing site data removes saved progress. Private browsing or storage restrictions may prevent saving; the quiz displays a notice and remains usable for the current visit. Recent detail is bounded to 250 questions in the active session and 20 archived session summaries, while lifetime counters are retained. Export is a local backup/report, not an account sync or import feature.

## Practice rounds

Open **Übungen / Exercises** from any drill to switch between Spot errors, range practice, transposition practice and harmonics. Instrument filters travel with you, and each drill keeps its own round progress.

Use **Vollbild / Fullscreen** in the header of any drill to enter or leave fullscreen. You can still open the exercise menu in fullscreen. If navigation exits fullscreen, click the button again on the next page.

The round counter shows how many questions you’ve mastered. A correct answer takes that question out of the round. Missed questions stay in the set and come back in random order, with other questions in between when possible. Once every question is right, **New round** refills the set and starts the counter again. Progress stays in this browser when you reload or return later.

The drills track rounds independently. The selected instruments, written versus sounding range, and each direction of note entry all have their own progress. **Spot errors** draws ten examples across the selected error types for each set. A boundary round has one question per instrument; a range judgment round has one correct and one incorrect diagram per instrument. Interval practice has one question per instrument, and note entry has three per instrument in each direction.

## Explore orchestral forces

Open **Übungen → Erkunden → Orchesterbesetzungen** or share the [orchestral forces explorer](https://muk-labs.github.io/Instrumentation/orchestra.html). The works are sorted by composition year by default; switch to composer or search by title, composer, or year. Select a work to see its orchestration, instrument doublings and the source or score link.

The stage diagram groups instruments schematically. It shows string-player numbers only when the score, composer, publisher, or a separately labelled historical record supplies them. A work such as [Beethoven’s Fourth](https://muk-labs.github.io/Instrumentation/orchestra.html?work=beethoven-4) lets you compare the same score with reconstructed string forces for different performances. For a sharable view, select the work and performance and copy the page URL.

See the [source survey and data guide](docs/orchestra-sources.md) for what the different resources can establish and how to add entries.

## Explore sound production

Open **Übungen → Klanglabore** from a drill, or share a link to a specific experiment:

- [Saitenlabor](https://muk-labs.github.io/Instrumentation/sound-labs.html?lab=strings): use ↑/↓ for the knot number, type 2–12 for the division (0 also selects 10), and press a note letter to select the open string. H and B both select B natural; on guitar, E alternates between low and high E. Use N/M to move the pluck point and ←/→ to move the stopping finger. The guitar diagram marks the model's 24 fret positions and labels the selected fret. Fretless instruments show dashed guides for equal-tempered intervals above the open string and label the interval at the stopping finger. Press Z to pluck the harmonic at the current position, or use the play buttons to compare a pluck with and without the light touch. Adapted from the [Flageoletts auf Saiten teaching unit (GitHub access required)](https://github.com/AdrianArtacho/a09/tree/main/sandbox/flageoletts-saiten).
- [Ventillabor](https://muk-labs.github.io/Instrumentation/sound-labs.html?lab=winds): compare B♭ trumpet, F horn, tenor trombone and F tuba. On trumpet and horn, hold `1`–`3` for the valves; on F tuba, hold `1`–`4`. Use the arrows to step through and play partials while holding a fingering. On trombone, ↑/↓ play partials and ←/→ move the slide. Unassigned number keys still play their partials (`0` plays P10). The pitch ladder marks the first 16 partials and shows P1 and the selected sounding pitch to the nearest quarter tone, with its remaining difference in cents. Add `&brass=horn`, `&brass=trombone` or `&brass=tuba` to open a particular model. Adapted from the [Blasinstrumente und Mikrotöne teaching unit (GitHub access required)](https://github.com/AdrianArtacho/a09/tree/main/sandbox/blasinstrumente-mikrotoene).
- [Rohrlabor](https://muk-labs.github.io/Instrumentation/sound-labs.html?lab=woodwinds): compare the first overblown note of flute, recorder, clarinet, oboe, saxophone and bassoon from the same sounding C4. Use ←/→ to shorten or lengthen the bore and ↑/↓ to hear its available resonances. Press F for the fundamental and O for the first overblown pitch. Add `&tube=clarinet`, `&tube=flute`, `&tube=recorder`, `&tube=oboe`, `&tube=saxophone` or `&tube=bassoon` to share a model. See the [acoustic model and sources](docs/woodwind-acoustics.md).
- [Schlaglabor: Membrane](https://muk-labs.github.io/Instrumentation/sound-labs.html?lab=percussion): change tension, diameter and mass per area, or choose a microtonal tension preset. Move the strike and change damping to compare modes and decay.
- [Schlaglabor: Bar](https://muk-labs.github.io/Instrumentation/sound-labs.html?lab=percussion&experiment=bar) and [Beats](https://muk-labs.github.io/Instrumentation/sound-labs.html?lab=percussion&experiment=beats): listen to bending modes as bar geometry changes, or hear two frequencies together and compare their interval in cents with the beat rate in hertz. In the bar lab, use ←/→ for length, ↑/↓ for thickness, 1–4 to select a bending mode, and M to play it. Hold Shift with an arrow for a larger step. In the beats lab, use ←/→ for the second frequency, ↑/↓ for the reference frequency, and B to play both tones. The beats shortcuts work outside the frequency input fields. All three percussion experiments are adapted from the [Schlaginstrumente teaching unit (GitHub access required)](https://github.com/AdrianArtacho/a09/tree/main/sandbox/schlaginstrumente-mikrotoene).

The string and brass labs link to [PolySpectra](https://muk-labs.github.io/PolySpectra/) beside the pitch readout. The string link opens one harmonic series per open string at concert A = 440 Hz, with the current string selected. The brass link opens the series for the current valve or slide setting, with the current partial selected.

The diagrams and sounds illustrate simplified models. The audio is synthesized locally, starts on a click or other explicit play action, and stops when you leave the lab.

Open **Übungen → Erkunden → Hörner im Wandel** for the [short lesson on horn history](https://muk-labs.github.io/Instrumentation/horn-history.html), or follow the lesson link from the F horn in Ventillabor. The lesson compares natural horn crooks, hand technique, early valves, the Vienna horn and the double horn.

Open **Übungen → Erkunden → Multiphonics** or follow the link from Rohrlabor for the [Multiphonics guide](https://muk-labs.github.io/Instrumentation/multiphonics.html), a browsable collection of fingering charts, recordings and notation advice.

## Enter the transposed note

Open Settings → **Transposition practice** or follow the link on a transposition question. Choose [written → sounding](https://muk-labs.github.io/Instrumentation/note-entry.html?direction=written-to-sounding) or [sounding → written](https://muk-labs.github.io/Instrumentation/note-entry.html?direction=sounding-to-written). The given pitch stays on the left, and the answer staff starts empty. Click or tap a line or space, or focus the staff and use ↑/↓ to move the note and ←/→ to choose ♭, ♮ or ♯. Press Enter to check. The feedback distinguishes an enharmonic spelling from a different pitch or octave.

For a shareable drill, add `instruments` with the usual comma-separated instrument or family IDs. Links from Settings carry your selected instruments.

## Choose the transposition interval

In [Choose the interval](https://muk-labs.github.io/Instrumentation/interval-practice.html), read the instrument on the left and choose how it sounds relative to the written note. Use ↑/↓ or click an answer; Enter checks it and moves to the next question. For Horn in F, the choices contrast a perfect fifth down with related directions and registers, including a perfect fourth up. Feedback gives a concrete written-to-sounding note pair.

Mixed practice favors transposing instruments. The same instrument and family filters are available, for example [woodwinds](https://muk-labs.github.io/Instrumentation/interval-practice.html?instruments=woodwinds) or [Horn in F and B♭ clarinet](https://muk-labs.github.io/Instrumentation/interval-practice.html?instruments=horn-f,clarinet-bb).

## Practise the whole range

Open **Settings → Range practice** or follow **Practise ranges** on a range question. In [Judge the range](https://muk-labs.github.io/Instrumentation/range-practice.html?mode=judge), decide whether the shaded span shows both limits of the named instrument model (**K** = correct, **F** = incorrect). In [Set the boundaries](https://muk-labs.github.io/Instrumentation/range-practice.html?mode=set), use the staff to place the low and high notes. Click, tap or drag, or select a boundary with **1** or **2**, move it with **↑ / ↓** and choose its accidental with **← / →**. Press **Enter** to check and again to continue.

After checking a boundary entry, your range stays on the left and the reference range appears in green beside it on the same staff.

**Written** is the default. **Sounding** uses concert pitches while keeping the instrument's usual clef. For example, the model's B♭ trumpet range is written F♯3–C6 and sounds E3–B♭5, both shown in treble clef. The limits are teaching references for each named model.

For a shareable link, use `mode=judge` or `mode=set`, `pitch=written` or `pitch=sounding`, and the usual `instruments` filter. For example, [set the sounding ranges of the woodwinds](https://muk-labs.github.io/Instrumentation/range-practice.html?mode=set&pitch=sounding&instruments=woodwinds).

## Practise artificial harmonics

Under **Flageoletts / Harmonics**, [judge the sounding pitch](https://muk-labs.github.io/Instrumentation/harmonics.html?mode=judge) or [enter it yourself](https://muk-labs.github.io/Instrumentation/harmonics.html?mode=set). Read the black notehead as the stopped note and the diamond as the lightly touched point on that same string. In note entry, use ↑/↓ to move the note and ←/→ to choose the accidental. The solution shows the sounding pitch and the partial number. Use the `instruments` filter to practise with specific bowed strings.

The drills follow the notation and acoustic model in Adrián Artacho’s [Flageoletts auf Saiten: Ort, Griff und Klang (GitHub access required)](https://github.com/AdrianArtacho/a09/tree/main/sandbox/flageoletts-saiten). Pitches are shown approximately in standard notation; the exercises do not prescribe exact finger positions or guarantee the response of a particular instrument.

## Share a practice selection

Open Settings, choose instruments and error types, and copy the exercise link shown there. The link reflects the current selection in the dialog, even before you apply it.

- `instruments`: comma-separated instrument IDs or family IDs (`strings`, `woodwinds`, `brass`, `percussion`). Mix families and individual IDs as needed.
- `errors`: comma-separated rule IDs: `written-range`, `wind-chord`, `tied-accent`, `technique-conflict`, `transposition`.
- `fullscreen=1`: highlights the fullscreen option with a Start fullscreen label. Browsers require a click to enter native fullscreen.

Omitting either filter includes all items in that category. The app uses only instruments that support at least one selected error type. Invalid selections fall back to regular settings. Filtered links save progress separately from ordinary practice.

[Example: violin and viola range practice with fullscreen offered](https://muk-labs.github.io/Instrumentation/?instruments=violin,viola&errors=written-range&fullscreen=1)

[Try transposition practice](https://muk-labs.github.io/Instrumentation/?errors=transposition) or [mix B♭ clarinet, F horn, piccolo and flute](https://muk-labs.github.io/Instrumentation/?errors=transposition&instruments=clarinet-bb,horn-f,piccolo,flute).

## Development

```sh
npm test
```

For browser checks, append `?preview=1` to the app URL. This uses a separate practice-storage namespace, preserving the normal student session.

The test command uses Node's built-in runner and has no package dependencies. Tests check supported instrument/rule combinations, independent error detection, clean corrections, balanced non-repeating generation, matched near-boundary examples for all 23 models, transpositions, storage recovery, reloads, scoring exactly once and lifetime counters.

- [Instrument models, sources and extension guide](docs/rules.md)
- [Notation renderer and dependency provenance](docs/notation.md)
- [Latest verification and desktop/phone previews](artifacts/verification-2026-11-18.md)
- `src/instruments.js`: named instrument models and written pitch ranges.
- `src/engine.js`: rule registry, generators, independent detectors and explanations.
- `src/notation.js`: responsive SVG engraving with locally vendored VexFlow.
- `src/harmonics.js`: artificial harmonic exercises for bowed strings.
- `src/session.js`: versioned, validated local persistence and scoring.
- `src/mastery-deck.js` / `src/mastery-cards.js`: local mastery progress and finite practice sets.
- `src/app.js` / `src/i18n.js`: interface and translations.

Add new errors as explicit rule generators **and** independent detectors, with a clean correction and tests. This keeps the engine extendable without turning ambiguous or merely difficult writing into a false error.

Concept and development: **Adrián Artacho**. Instrument references: VSL Academy and the linked primary documentation in the rules guide. Music engraving: [VexFlow](https://github.com/vexflow/vexflow), with licenses and font credits in [vendor/](vendor/).

## [ToDo (Trello; board access may be required)](https://trello.com/c/qWvA7xPH/128-instrumenterror)
