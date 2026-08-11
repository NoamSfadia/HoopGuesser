# HoopGuesser 🏀

A basketball-themed guessing game inspired by Wordle — try to guess the mystery NBA player in a limited number of tries, using feedback on attributes like team, position, and more after each guess.

## How to Play

1. A player is selected for the round.
2. Type in your guess for the player's name.
3. After each guess, you'll get feedback comparing your guessed player to the mystery player (e.g. team, position, height, or other attributes).
4. Use the clues to narrow down your next guess.
5. Guess the correct player before you run out of attempts!

## Tech Stack

- **Frontend:** React + TypeScript, built with [Vite](https://vitejs.dev/)
- **Backend:** Node.js + TypeScript
- **Database:** SQL (see `schema.sql` for structure and `players_125_with_deni.sql` for seed data)

## Project Structure

```
HoopGuesser/
├── src/
│   ├── back/
│   │   ├── game.ts               # Core game logic
│   │   ├── gameService.ts        # Game session/business logic
│   │   ├── index.ts              # Backend entry point
│   │   ├── playerRepository.ts   # Player data access
│   │   ├── sessionRepository.ts  # Game session data access
│   │   └── types.ts              # Shared TypeScript types
│   └── front/
│       ├── HoopGuesser.tsx       # Main game UI component
│       ├── index.html            # HTML entry point
│       ├── main.tsx              # React entry point
│       └── vite.config.ts        # Vite configuration
├── schema.sql                    # Database schema
├── players_125_with_deni.sql     # Player data seed file
├── start.bat                     # Windows startup script
├── tsconfig.json                 # TypeScript configuration
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later recommended)
- A SQL database instance (matching whatever engine `schema.sql` targets)

### Installation

1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/HoopGuesser.git
   cd HoopGuesser
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your database:
   - Create a database and run `schema.sql` to set up the tables.
   - Load sample data with `players_125_with_deni.sql`.

4. Configure environment variables:
   - Create a `.env` file in the project root with your database connection details (see `.env` usage in `src/back` for required variables).

### Running the App

On Windows, you can use the included script:
```bash
start.bat
```

Or manually:
```bash
npm run dev
```

This will start both the backend and the Vite dev server for the frontend.
