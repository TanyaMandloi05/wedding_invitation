# Wedding Invitation

A digital wedding invitation website built from scratch with **React**, **Vite**, and **Tailwind CSS**.

## Project Structure

```text
├── public/                 # Static assets served as-is (favicon, OG images)
├── src/
│   ├── assets/
│   │   ├── fonts/          # Custom web fonts
│   │   └── images/         # Photos, illustrations, and decorative graphics
│   ├── components/
│   │   ├── layout/         # Layout shells (header, footer, page wrappers)
│   │   └── ui/             # Reusable UI primitives (buttons, cards, dividers)
│   ├── data/
│   │   └── wedding.js      # Centralized invitation content (couple, dates, events)
│   ├── hooks/              # Custom React hooks
│   ├── sections/           # Page sections (hero, story, schedule, venue, RSVP)
│   ├── styles/             # Additional stylesheets or animation utilities
│   ├── utils/              # Helper functions (countdown, calendar links, etc.)
│   ├── App.jsx             # Root application component
│   ├── index.css           # Tailwind CSS entry and design tokens
│   └── main.jsx            # Application entry point
├── .editorconfig
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build:
   ```bash
   npm run preview
   ```
5. Run linting:
   ```bash
   npm run lint
   ```

## Note on Windows PowerShell

If `npm` is blocked by PowerShell script execution policy, use `npm.cmd` (e.g., `npm.cmd run dev`).
