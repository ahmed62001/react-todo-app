# TaskFlow — React Todo App

A modern, responsive todo application built with React. It demonstrates reusable components, a custom hook, client-side persistence, filtering, search, editing, priorities, due dates, and theme switching.

## Features

- Add, edit, delete, and complete tasks
- Filter by all, active, or completed tasks
- Search tasks by title
- Priority labels and due dates
- Persistent data with `localStorage`
- Light and dark themes
- Responsive, accessible interface
- Zero backend and no external UI dependencies

## Tech Stack

- React
- Vite
- React Hooks
- CSS3
- Browser `localStorage` API

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. Create a production build with:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── App.jsx
├── App.css
├── main.jsx
└── hooks/
    └── useTodos.js
```

## Deployment

This project can be deployed to Vercel, Netlify, or GitHub Pages. For GitHub Pages, configure the build output (`dist`) through a GitHub Actions workflow or a supported deployment integration.

## License

MIT License. See `LICENSE` for details.

---

Built by [Ahmed Mohamed](https://github.com/ahmed62001).
