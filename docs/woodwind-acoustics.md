# Rohrlabor: bore shape, standing pressure waves and overblowing

[Open the Rohrlabor](https://muk-labs.github.io/Instrumentation/sound-labs.html?lab=woodwinds). Start with **Grundton → Überblasen** on the clarinet, then compare the flute, recorder or oboe. All models start from the same **sounding C4**, so you hear what changes when the bore shape or opening changes.

| Model | Pressure boundary at the mouth end | Ideal resonances, relative to P1 | First overblown step |
| --- | --- | --- | --- |
| Flute: approximately cylindrical | The open embouchure hole is approximately a pressure node. The air jet excites the column. | P1, P2, P3, … | P2, **2:1, an octave** |
| Recorder: represented by a pipe open at both ends | The windway guides an air jet across the open window toward the labium. | P1, P2, P3, … | P2, **2:1, an octave** |
| Clarinet: approximately cylindrical | The reed makes the inlet acoustically almost closed, close to a pressure antinode. | P1, P3, P5, … | P3, **3:1, a twelfth** (octave plus fifth) |
| Oboe, saxophone, bassoon: approximated as cones | The reed inlet is also almost closed. The increasing cross-section changes the standing waves. | P1, P2, P3, … in the complete-cone model | P2, **2:1, an octave** |

Thus a cylinder alone does not determine the register jump: compare the flute and clarinet. A reed alone does not determine it either: compare the clarinet and saxophone. "P3" means three times the fundamental and, in the ideal clarinet, is the **second available resonance**. The ideal 3:1 twelfth is roughly two cents wider than 19 equal-tempered semitones.

## Reading the diagram

The colored curve shows an instant in the cycle of **acoustic pressure relative to the surrounding air pressure**. Its peaks and troughs reverse a half-cycle later. It is not a trace of moving air particles. A pressure node is a place where the pressure stays nearly constant. Both ends of the open cylinder are pressure nodes; the almost closed end of the clarinet is a pressure antinode.

A register vent can weaken the lower mode and leave the higher one near a pressure node. Compare P1 and P3 on the clarinet while keeping the main tube length fixed. The ideal example puts the vent at about a third of the length from the reed; the comparable position in the complete cone is about halfway along, for P2. These schematic locations illustrate the ideal pressure patterns; actual vent placement and fingering vary. On the flute, adjusting the air jet helps favor a higher resonance; some real flute fingerings also use venting.

On the [recorder model](https://muk-labs.github.io/Instrumentation/sound-labs.html?lab=woodwinds&tube=recorder), the open window sets the same approximate boundary condition as the flute's embouchure hole. A partly open thumb hole helps produce many upper-register notes. The schematic vent sits at the midpoint of the ideal tube, where P2 has a pressure node but P1 does not. This illustrates the principle, not the physical hole position or a fingering for C5. The shared C4 is the tenor recorder's lowest sounding note; the pipe length in the lab is an effective length. Real recorders have shaped bores and tone holes.

The cone's pointed start is a **virtual apex**. A real reed instrument has a truncated cone, with a mouthpiece or reed at the narrow end. The acoustic effect of this assembly can roughly compensate for the missing part of the cone, and actual resonances depart from the ideal series.

## What the simulation models

- With speed of sound `c = 343 m/s` and effective length `L`, the ideal open cylinder and full cone have `fₙ = nc/(2L)`; the cylinder closed at one end has `fₙ = nc/(4L)` for odd `n`. At the **same length**, the closed cylinder starts an octave lower. At the lab's **same starting pitch**, it needs half the length.
- For distance `x` from the inlet divided by effective length, the normalized pressure shapes are `sin(nπx)` (open cylinder), `cos(nπx/2)` (closed cylinder), and `sin(nπx)/(nπx)` (complete cone, with a finite limit of 1 at the apex).
- The effective length control models the shift in underlying resonances when the acoustic end moves. On many real fingerings the first large open tone hole is a useful approximation to that end. Hole sizes, nearby open holes, bore taper, and end corrections affect it. A small register vent does **not** act like the open end of a much shorter tube.
- Higher marks are theoretical resonances. The sounds illustrate pitches by synthesis; they are neither recorded timbres nor a fingering chart. Even harmonics can be present in a recorded clarinet sound though the ideal cylindrical bore mode series has no even-numbered resonances. When using PolySpectra to compare, its spectrum shows the full integer series.

## Sources

- Joe Wolfe, UNSW Music Acoustics: [Pipes and harmonics: cylindrical and conical bores](https://newt.phys.unsw.edu.au/jw/pipes.html) and [Open vs Closed Pipes](https://newt.phys.unsw.edu.au/music/flutes.v.clarinets.html). Equations, pressure boundary conditions and virtual apex.
- UNSW instrument guides: [flute](https://newt.phys.unsw.edu.au/jw/fluteacoustics.html), [clarinet register holes](https://www.phys.unsw.edu.au/jw/clarinetacoustics.html#register), [oboe and bassoon register holes](https://phys.unsw.edu.au/jw/double-reed-acoustics.html#register), and [saxophone](https://newt.phys.unsw.edu.au/jw/saxacoustics.html). Mechanisms and departures from the ideal models.
- Joe Wolfe, [*The Acoustics of Woodwind*](https://phys.unsw.edu.au/jw/reprints/Wolfe_AT2018.pdf) (*Acoustics Today*). A survey with measured impedance and the role of tone holes.
- Recorder references: [Moeck, *Wissenswertes über die Blockflöte*](https://www.moeck.com/fileadmin/user_upload/Moeck_KM_deutsch_Ansicht.pdf#page=5) for the sounding pitches of the recorder family; Yamaha’s [bore and tone-hole guide](https://www.yamaha.com/en/musical_instrument_guide/recorder/mechanism/mechanism002.html) and [recorder playing guide](https://www.yamaha.com/en/musical_instrument_guide/recorder/play/) for the bore, thumb vent and overblowing.
- Jim Woodhouse, [*The world of wind instruments*](https://euphonics.org/11-1-the-world-of-wind-instruments/) (*Euphonics*). An independent account of the cylinder/cone comparison and reed/jet excitation.
- Vincent Debut, Jean Kergomard and Franck Laloë, [*Analysis and optimisation of the tuning of the twelfths for a clarinet resonator*](https://arxiv.org/abs/physics/0309051). Why real twelfths depart from the ideal ratios.
