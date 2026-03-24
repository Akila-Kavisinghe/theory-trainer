# Music Theory Trainer

A clean, minimal web app for practicing music theory concepts with five interactive modes.

## Features

### Mode 1: Chord Quiz
- **Random Quiz Generation**: Get random questions combining 12 chromatic root notes with 4 basic triad qualities
- **Chord Types**: Major, Minor, Diminished, Augmented
- **Formula Cheat Sheet**: Collapsible reference showing interval formulas
- **Score Tracking**: Track total questions and answers revealed

### Mode 2: Step Game
- **Chromatic Navigation**: Practice moving through notes using whole steps (W) and half steps (H)
- **Pattern Generation**: Randomly generated sequences like WWH, HWWH, etc.
- **Configurable Length**: Adjust pattern length from 1 to 8 steps
- **Step Type Toggles**: Enable/disable whole steps and half steps independently
- **Step Legend**: Quick reference showing W = 2 semitones, H = 1 semitone
- **Score Tracking**: Track your practice progress

### Mode 3: Interval Game
- **Interval Identification**: Practice finding intervals from root notes (e.g., "Find the Perfect 5th of C")
- **Multiple Intervals**: Perfect 4th, Perfect 5th, Major/Minor 3rds, 2nds, 6ths, 7ths, Octave, Tritone
- **Configurable Practice**: Toggle which intervals to practice using checkboxes
- **Default Set**: Starts with beginner-friendly intervals (Perfect 4th, Perfect 5th, Major 3rd, Minor 3rd)
- **Key Filters**:
  - Sharp Keys (uses sharp notation: C#, D#, F#, G#, A#)
  - Flat Keys (uses flat notation: Db, Eb, Gb, Ab, Bb)
  - All Keys (includes both sharps and flats)
- **Music Theory Reference**: Comprehensive collapsible cheat sheet showing:
  - Interval semitone values
  - Order of sharps (F C G D A E B)
  - Order of flats (B E A D G C F)
  - Circle of Fifths (sharp and flat sides)
  - Examples for intervals and key signatures
- **Score Tracking**: Track your practice progress

### Mode 4: Scale Degree Game
- **Scale Degree Identification**: Practice finding scale degrees in keys (e.g., "Find the 5th of C Major")
- **Major & Minor Scales**: Toggle between major and natural minor scales
- **All Scale Degrees**: Practice 1st through 7th degrees
- **Named Degrees**: Shows both number and name (Tonic, Dominant, etc.)
- **Scale Reference**: Collapsible cheat sheet showing major/minor patterns and examples
- **Score Tracking**: Track your practice progress

### Mode 5: Accidental Drill
- **Accidental Identification**: Determine if a note is natural, sharp, or flat in a major key
- **Multiple Choice with Immediate Feedback**: Select from Natural, Sharp, or Flat options and get instant visual feedback
- **All Major Keys**: Practice with all 15 major key signatures
- **Key Filters**:
  - Common Keys Only (excludes C#, F#, Cb, Gb)
  - Sharp Keys Only (C, G, D, A, E, B, F#, C#)
  - Flat Keys Only (C, F, Bb, Eb, Ab, Db, Gb, Cb)
  - All Keys
- **Answer Explanations**: Instantly shows which sharps/flats are in each key when you select an answer
- **Key Signature Cheat Sheet**: Collapsible reference showing:
  - Order of sharps (F C G D A E B)
  - Order of flats (B E A D G C F)
  - Circle of Fifths (sharp and flat sides)
  - Quick examples
- **Instant Visual Feedback**: Correct answers in green, incorrect in red - no need to click "Show Answer"
- **Score Tracking**: Track your practice progress

### General Features
- **Mode Switching**: Easily toggle between all five practice modes
- **Clean UI**: Minimal, mobile-friendly design
- **No Dependencies**: Pure React + TypeScript, no UI frameworks

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open your browser to the URL shown (typically http://localhost:5173)

### Build for Production

```bash
npm run build
```

## How to Use

### Chord Quiz Mode
1. A random chord is displayed (e.g., "C major" or "F# diminished")
2. Mentally recall the notes in that chord
3. Click "Show Answer" to reveal the correct notes
4. Click "Next Question" to get a new random chord
5. Use the "Formula Cheat Sheet" dropdown to review interval patterns

### Step Game Mode
1. A starting note and pattern are displayed (e.g., "C" with pattern "W W H")
2. Mentally calculate the final note after applying each step
3. Click "Show Answer" to reveal the correct final note
4. Click "Next Question" to get a new random pattern (or click the same button again)
5. Adjust "Pattern Length" to change difficulty (1-8 steps)
6. Toggle "Whole Steps" and "Half Steps" checkboxes to practice specific step types
7. Use the "Step Legend" dropdown to review what W and H mean

### Interval Game Mode
1. A starting note and interval are displayed (e.g., "C" and "Perfect 5th")
2. Mentally calculate what note is at that interval from the root
3. Click "Show Answer" to reveal the correct note
4. Click "Next Question" to get a new random interval question (or click the same button again)
5. Toggle interval checkboxes to choose which intervals to practice
6. Use "Key Type" buttons to filter by All Keys, Sharp Keys, or Flat Keys
7. Use the "Music Theory Reference" dropdown to review:
   - Interval semitone values
   - Order of sharps and flats
   - Circle of Fifths
   - Key signature examples

### Scale Degree Game Mode
1. A key and scale degree are displayed (e.g., "C Major" and "5th (Dominant)")
2. Mentally calculate what note is the 5th degree of C Major
3. Click "Show Answer" to reveal the correct note (G)
4. Click "Next Question" to get a new random question (or click the same button again)
5. Toggle "Major Scales" and "Minor Scales" checkboxes to choose which to practice
6. Use the "Scale Reference" dropdown to review major/minor scale patterns

### Accidental Drill Mode
1. A key and note letter are displayed (e.g., "B Major" and "F")
2. Select whether F is Natural, Sharp, or Flat in B Major
3. Immediate feedback: Your selection is highlighted and the correct answer is revealed with an explanation
4. Click "Next Question" to get a new random question
5. Toggle "Common Keys Only" to practice common keys or all keys
6. Use "Key Type" buttons to filter by All Keys, Sharp Keys Only, or Flat Keys Only
7. Use the "Key Signature Cheat Sheet" to review order of sharps/flats and Circle of Fifths

## Project Structure

```
src/
├── data/
│   ├── musicData.ts            # Chord formulas, root notes, data models
│   ├── stepGameData.ts         # Step game types and constants
│   ├── intervalGameData.ts     # Interval game types and constants
│   ├── scaleDegreeGameData.ts  # Scale degree game types and constants
│   └── accidentalDrillData.ts  # Accidental drill types and key signatures
├── utils/
│   ├── chordCalculator.ts      # Functions to compute chord notes
│   ├── stepCalculator.ts       # Functions for W/H step calculations
│   ├── intervalCalculator.ts   # Functions to compute intervals
│   ├── scaleDegreeCalculator.ts # Functions to compute scale degrees
│   └── accidentalCalculator.ts # Functions to determine accidentals in keys
├── components/
│   ├── ChordQuiz.tsx           # Chord quiz mode component
│   ├── StepGame.tsx            # Step game component
│   ├── IntervalGame.tsx        # Interval game component
│   ├── ScaleDegreeGame.tsx     # Scale degree game component
│   ├── AccidentalDrill.tsx     # Accidental drill component
│   ├── FormulaSheet.tsx        # Collapsible formula reference
│   └── ScoreTracker.tsx        # Statistics display
├── App.tsx                     # Main app with mode switching
├── App.css                     # Styles
└── main.tsx                    # React entry point
```

## Extensibility

This app is designed to be easily extended with:

- **More chord types**: 7th chords, extended chords, suspended chords
- **Interval training**: Practice identifying intervals
- **Inversions**: Practice chord inversions
- **Timed quizzes**: Add timer and scoring based on speed
- **User input validation**: Let users type answers instead of just revealing
- **Enharmonic preferences**: Improve note spelling based on key context
- **Audio playback**: Play chords to develop ear training
- **Key-based spelling**: Smart enharmonic choices based on musical context

### How to Extend

1. **Add new chord types**: Update `CHORD_QUALITIES` in `src/data/musicData.ts`
2. **Add new scale types**: Update `SCALE_TYPES` in `src/data/scaleDegreeGameData.ts` (e.g., harmonic minor, modes)
3. **Add minor key signatures**: Update `MAJOR_KEY_SIGNATURES` in `src/data/accidentalDrillData.ts` with minor keys
4. **Add more game modes**: Create a new component following the pattern of existing game components and add it to the mode switcher in `App.tsx`
5. **Add intervals**: Update `INTERVALS` in `src/data/intervalGameData.ts`
6. **Add user input**: Modify quiz components to include input fields and validation logic
7. **Add descending patterns**: Extend `stepCalculator.ts` or `intervalCalculator.ts` to support negative semitone movements
8. **Add timing**: Use React state and `useEffect` for countdown timers in quiz modes

## Tech Stack

- **React 18** with **TypeScript**
- **Vite** for fast development and building
- **Vanilla CSS** for styling (no framework dependency)

## Future Roadmap

### Chord Quiz Enhancements
- [ ] 7th chords and extended harmonies
- [ ] Inversion practice
- [ ] User input validation (type the chord notes)

### Step Game Enhancements
- [ ] Descending patterns (negative movement)
- [ ] User input validation (type the final note)
- [ ] Interval naming for total distance
- [ ] Multiple choice mode
- [ ] Visualization of intermediate steps

### Interval Game Enhancements
- [x] Basic interval identification (Perfect 4th, 5th, Major/Minor 3rds, etc.)
- [ ] Descending intervals
- [ ] Compound intervals (beyond octave)
- [ ] User input validation (type the answer note)
- [ ] Multiple choice mode
- [ ] Interval recognition (given two notes, identify the interval)
- [ ] Audio playback for ear training

### Scale Degree Game Enhancements
- [x] Major and natural minor scales
- [ ] Harmonic minor
- [ ] Melodic minor
- [ ] Modal scales (Dorian, Phrygian, Lydian, Mixolydian, etc.)
- [ ] User input validation (type the answer note)
- [ ] Reverse mode (given a note in a key, identify the scale degree)
- [ ] Multiple choice mode

### Accidental Drill Enhancements
- [x] All major key signatures
- [x] Multiple choice (Natural/Sharp/Flat)
- [x] Common keys toggle
- [x] Circle of Fifths reference
- [ ] Minor key signatures
- [ ] User text input instead of multiple choice
- [ ] Timed mode
- [ ] Accuracy scoring (track correct vs incorrect)
- [ ] Reverse mode (identify the key from accidentals)
- [ ] Audio playback for key context

### General Features
- [ ] Timed quiz mode with scoring
- [ ] Audio playback with Web Audio API
- [ ] Preferences for enharmonic spelling
- [ ] Key-aware note spelling
- [ ] Dark mode
- [ ] Save progress and statistics locally
- [ ] Leaderboard/achievements
