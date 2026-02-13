# Guitar Practice

Tools for practicing guitar concepts. Currently includes a **CAGED arpeggio** drill.

## caged-practice

A CLI tool to drill CAGED arpeggio shapes. It shows a random tone and CAGED position; you figure out the shape (or try to play it), then press Enter to see the answer on a fretboard diagram.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/) (or npm/yarn)

### Setup

```bash
cd caged-practice
pnpm install
```

### Run

```bash
pnpm start
```

Or with ts-node directly:

```bash
npx ts-node index.ts
```

### Usage

1. A random **tone** (e.g. C, F#/Gb) and **CAGED position** (C, A, G, E, D) are shown.
2. Think through (or play) the major arpeggio shape for that tone at that position.
3. Press **Enter** to see the answer: a fretboard diagram of the shape and starting position.
4. Press **Enter** again for the next question.
5. Type **q** (or `quit` / `exit`) to quit.

### Scripts

| Command | Description |
|--------|-------------|
| `pnpm start` | Run the exercise tool |
| `pnpm test` | Run tests |
| `pnpm test:watch` | Run tests in watch mode |
| `pnpm test:coverage` | Run tests with coverage |

### Tech

- TypeScript
- Jest (tests)
- ts-node (running TS directly)
