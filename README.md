# STRESSLESS HOMEWORK

A starter project scaffold for the STRESSLESS HOMEWORK platform.

## Included
- React + Vite frontend
- Teacher and student role selection for a local demonstration
- Teacher-created class groups with join codes
- Students can join a group using a code; they cannot create groups
- Homework entry and a simple daily workload/stress indicator
- Exam calendar placeholder
- Backend/data model documentation and Base44 integration notes

## Important implementation note
This is a **recreated starter project**, not an export of your private Base44 project. The original Base44 backend, database records, authentication configuration, and any deployed secrets are not included. The frontend demo stores data in browser `localStorage` so you can run and test the basic flow locally. Replace the demo storage layer with your actual Base44 SDK/API calls before production use.

## Run locally
1. Install Node.js (LTS).
2. Open a terminal in this folder.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Project structure
- `src/` — React frontend
- `backend/` — backend function and Base44 integration specifications
- `database/` — suggested data schema
- `.env.example` — environment variable template

## Workload rules represented in the demo
- Normal day: up to 3 teacher submissions per class.
- Heavy-work/exam period: up to 2 teacher submissions per class.
- A critical/high-stress state blocks new homework.
- Multi-day heavy work is represented as a reserved workload item during its active period.
- Daily limits reset by date; unfinished assignments remain visible.
- Stress indicator: green for low, red for high.

These are starter rules and should be validated against your final school policy before deployment.
