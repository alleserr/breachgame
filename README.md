# Terminal Breach

Terminal Breach is a frontend-only React mini-game built with TypeScript and Vite.

The player starts a terminal session, picks words hidden in generated memory lines, and receives a likeness score for each guess. Likeness counts letters that match the password at the same position.

## Scripts

```bash
npm install
npm run dev
npm test
npm run build
npm run lint
```

## Structure

```text
src/
  app/
  components/
  game/
  utils/
```

Game rules and state transitions live in `src/game`. React components only render state and dispatch user actions.
