# TaskFlow — React Todo App

A modern, responsive todo application built with React and Vite. It demonstrates reusable components, a custom hook, client-side persistence, filtering, search, inline editing, priorities, due dates, and light/dark theme switching.

**Live Demo:** [https://ahmed62001.github.io/react-todo-app/](https://ahmed62001.github.io/react-todo-app/)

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

Automated deployment to GitHub Pages is configured in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (with `base: '/react-todo-app/'` in [`vite.config.js`](vite.config.js)) and publishes to [https://ahmed62001.github.io/react-todo-app/](https://ahmed62001.github.io/react-todo-app/). The `dist` output can also be hosted on Vercel or Netlify.

## License

MIT License. See `LICENSE` for details.

---

Built by [Ahmed Mohamed](https://github.com/ahmed62001).
