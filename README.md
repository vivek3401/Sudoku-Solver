# Sudoku Solver Web App

A simple Sudoku solver web app built with Node.js, Express, and a C++ back-end solver.

## Project Overview

This project provides a browser-based Sudoku interface and a server endpoint that forwards a Sudoku puzzle to a command-line C++ solver. The solver reads a 9x9 board from standard input, completes the puzzle using backtracking, and returns the solved board.

## What’s Included

- `server.js` - Express server that serves static files and handles `/solve` POST requests.
- `index.html` - Web UI for entering Sudoku puzzles and submitting them to the solver.
- `sudoku_solver.cpp` - C++ solver implementation using backtracking.
- `sudoku_solver.exe` - Compiled solver executable expected by the server.
- `test_solve.js` - Example Node.js script that sends a hard-coded sudoku puzzle to the solver executable.
- `form.html` - A separate static HTML form page (not part of the solver workflow).

## Requirements

- Node.js (recommended 18+)
- npm
- `express` dependency (installed via npm)
- A compiled `sudoku_solver.exe` in the project root
- If you want to rebuild the solver from source: a C++ compiler such as `g++`

## Setup

1. Open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

3. If you do not already have `sudoku_solver.exe`, compile the C++ source:

```bash
g++ sudoku_solver.cpp -o sudoku_solver.exe
```

## Run the App

Start the Express server:

```bash
npm start
```

Open your browser to:

```
http://localhost:3000
```

## How It Works

1. The web UI sends the puzzle data as plain text to `POST /solve`.
2. `server.js` spawns the `sudoku_solver.exe` process.
3. The solver reads the board from stdin, solves the puzzle, and prints the solution.
4. The server returns the solver output as text.

## Example Puzzle Format

The solver expects a 9x9 grid with zeros for blank cells. Example payload:

```
0 0 7 1 0 0 0 6 0
1 0 5 2 0 8 0 0 0
6 0 0 0 0 7 1 2 0
3 1 2 4 0 5 0 0 8
0 0 6 0 9 0 2 0 0
0 0 0 0 0 3 0 0 1
0 0 1 0 0 4 9 8 6
8 0 3 9 0 6 0 0 0
0 6 0 0 8 2 7 0 3
```

## Notes

- The solver uses backtracking and is tailored for standard 9x9 Sudoku puzzles.
- The `server.js` file serves the static site from the project root, so `index.html` is accessible directly.
- `form.html` is a separate example form and does not interact with the Sudoku solver.

## Troubleshooting

- If the server cannot start, ensure `express` is installed and `server.js` is present.
- If the solver fails to start, confirm `sudoku_solver.exe` exists and is executable.
- If the solver outputs "No solution found", the provided board may be invalid or unsolvable.

## License

This repository is provided as-is for learning and demonstration purposes.
