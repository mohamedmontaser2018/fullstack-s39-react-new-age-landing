# Session 39 – Quick Review & Practice on React

Rebuilt from the **iNSTANT FULL-ON-SW** recording *"session-39_2026-11-15 _Quick Rev & Practice on React"*.

## What the session covered
- Quick review: `index.html` `#root` → `index.js` `createRoot().render(<App/>)` → `App.js`, component files (`Navbar.jsx`, `Footer.jsx`, `AllAbout.js`, `Contact.jsx`, `Details.jsx`).
- **Practice: converting an old static template** ("New Age – Bootstrap Theme", `oldcode/old.html`) into React components inside `src/Home/`:
  `Navbar` (with the *Send Feedback* modal), `Header` ("Showcase your app beautifully."), `About` (quote), `Device` (Device Mockups / Flexible Use …), `Age` ("Enter a new age of web design"), `Download` ("DownLoad For Free" banner), `Apped`, `Footer`.
- HTML → JSX fixes: `class` → `className`, self-closing `<br/>` and `<img/>`, comments as `{/* */}`, images from the `public` folder (`/img/...`), and **inline styles as objects** (`style={{color: "#fff", textAlign: "left"}}`) – the error you get when you pass a string.
- Moving the old `style.css` and Bootstrap/Font Awesome links into the React project.
- `npm run build` → the `build/` folder, uploading to **GitHub** and deploying to **Vercel**.

## Project
The New Age landing page as React components (Vite, Bootstrap 5 + Font Awesome from CDN; the screenshot images are replaced with a CSS phone mockup and an Unsplash photo).

```bash
npm install
npm run dev
```
