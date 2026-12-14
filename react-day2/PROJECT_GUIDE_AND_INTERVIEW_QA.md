# 🌿 `react-day2` — Complete Project Guide (What, How, Where & Why) + Interview Q&A

---

## 1. What Is `react-day2`?

`react-day2` is a **React 19 (`^19.3.1`) + Vite 8 (`^8.4.0`)** practice project built for **Day 2** of your 7-Day React Study Plan, themed as a **Bonsai Plant Store**.

It displays:
* A store logo (`bonsai-logo-stacked.svg`)
* A welcome heading (`Welcome to Day2 React Bonsai Plant Store`)
* A responsive Flexbox grid of 5 Bonsai plant product cards (`Bonsaiplant1` through `Bonsaiplant5`), each showing a `.jpg` image and a dynamically calculated price (`$20` to `$60`).

---

## 2. How Was `react-day2` Created & Run?

```powershell
# 1. Scaffolded with Vite's React (JavaScript) template
npm create vite@latest react-day2 -- --template react

# 2. Installed dependencies
cd react-day2
npm install

# 3. Development, linting, and production build commands
npm.cmd run dev      # Starts Vite dev server with HMR
npm.cmd run lint     # Runs ESLint (eslint.config.js)
npm.cmd run build    # Creates optimized production bundle in dist/
```

---

## 3. Complete Folder & File Structure (What, Where & Why)

```text
react-day2/
├── node_modules/                      # Installed packages (react, react-dom, vite, eslint)
├── public/                            # Static files served directly at root URL '/'
│   ├── assets/                        # Plant images & logo served as static URLs (/assets/...)
│   │   ├── bonsai-logo-stacked.svg
│   │   ├── Bonsaiplant1.jpg           # 114,539 bytes
│   │   ├── Bonsaiplant2.jpg           # 267,010 bytes
│   │   ├── Bonsaiplant3.jpg           # 267,010 bytes
│   │   ├── Bonsaiplant4.jpg           # 267,010 bytes
│   │   └── Bonsaiplant5.jpg           # 267,010 bytes
│   ├── favicon.svg                    # Browser tab icon
│   └── icons.svg                      # Default Vite SVG icons
├── src/                               # Source code processed & bundled by Vite
│   ├── assets/                        # Imported assets (processed by Vite bundler)
│   │   ├── bonsai-logo-stacked.svg    # Imported in src/App.jsx
│   │   └── Bonsaiplant1..5.jpg        # (Duplicate copies; currently served from public/assets/)
│   ├── components/                    # Reusable UI components
│   │   └── BosaiPlantComponent.jsx    # Renders the 5 Bonsai plant cards & prices
│   ├── App.css                        # (Currently empty) Component-level CSS for App
│   ├── App.jsx                        # Root component rendering logo, heading & BosaiPlantComponent
│   ├── index.css                      # Global styles (.logo, .plantComponent, .plantCard, .plantImage, .plantPrice)
│   └── main.jsx                       # Entry point mounting <App /> into <div id="root">
├── .gitignore                         # Ignores node_modules, dist, logs, editor files
├── eslint.config.js                   # ESLint flat config (React Hooks + React Refresh)
├── index.html                         # HTML shell (<div id="root"> + /src/main.jsx)
├── package-lock.json                  # Exact dependency version lockfile
├── package.json                       # Manifest ("type": "module", scripts, dependencies)
├── PROJECT_GUIDE_AND_INTERVIEW_QA.md  # This guide
├── README.md                          # Default Vite + React README
└── vite.config.js                     # Vite config (@vitejs/plugin-react + devtools)
```

### Detailed File-by-File Breakdown (What / Where / Why)

| File | Where | What It Does | Why It Exists |
| :--- | :--- | :--- | :--- |
| **`index.html`** | Root | Defines `<div id="root"></div>` and loads `/src/main.jsx`. | Entry HTML shell for the Single Page Application (SPA). |
| **`src/main.jsx`** | `src/` | Imports `index.css` & `App.jsx`, calls `createRoot(...).render(<StrictMode><App /></StrictMode>)`. | Bootstraps React 19 into the browser DOM. |
| **`src/App.jsx`** | `src/` | Imports `bonsai-logo-stacked.svg` from `src/assets/` and renders `<BosaiPlantComponent />`. | Top-level UI layout container. |
| **`src/components/BosaiPlantComponent.jsx`** | `src/components/` | Loops over `plantsList` with `.map()` and renders `.plantCard` `<div>`s with `<img src="/assets/${plant}.jpg">` and price. | Separates product card rendering into its own reusable component. |
| **`src/index.css`** | `src/` | Styles `.logo`, `.plantComponent` (Flexbox grid), `.plantCard` (`300x400`), `.plantImage`, `.plantPrice`. | Controls layout, card borders/shadows, and image sizing. |
| **`public/assets/*.jpg`** | `public/assets/` | Holds `Bonsaiplant1.jpg`–`Bonsaiplant5.jpg` served directly at `/assets/...`. | Allows dynamic template-string image paths like `` `/assets/${plant}.jpg` ``. |
| **`src/assets/bonsai-logo-stacked.svg`** | `src/assets/` | Imported via ES module `import day2Logo from './assets/bonsai-logo-stacked.svg'`. | Bundled and cache-hashed by Vite at build time. |

---

## 4. How the App Works (Data & Rendering Flow)

1. **Browser loads `index.html`** → loads `/src/main.jsx`.
2. **`main.jsx`** imports `src/index.css` (applying `.logo`, `.plantComponent`, `.plantCard`, `.plantImage`, `.plantPrice`) and mounts `<App />`.
3. **`App.jsx`** renders:
   - `<img src={day2Logo} className="logo" />` (bundled from `src/assets/`)
   - `<h1 className="h1">Welcome to Day2 React Bonsai Plant Store</h1>`
   - `<BosaiPlantComponent />`
4. **`BosaiPlantComponent.jsx`** maps over `plantsList`:
   ```jsx
   const plantsList = ["Bonsaiplant1", "Bonsaiplant2", "Bonsaiplant3", "Bonsaiplant4", "Bonsaiplant5"];
   ```
   - For each `plant`, it renders a `<div key={plant} className="plantCard">`.
   - Image source resolves to `/assets/Bonsaiplant1.jpg` .. `/assets/Bonsaiplant5.jpg` (served from `public/assets/`).
   - Price is computed dynamically: `Price: ${index * 10 + 20}` (`$20`, `$30`, `$40`, `$50`, `$60`).

---

## 5. Bugs Encountered & Why They Happened (Troubleshooting Log)

Every bug hit while building `react-day2` taught an important real-world React/Vite rule:

| Issue | What Was Wrong | Why It Failed | How It Was Fixed |
| :--- | :--- | :--- | :--- |
| **1. Syntax Error in Component** | `let platsList = [...]` was placed between `function BosaiPlantComponent()` and `{`. | In JavaScript, a function's `{` must immediately follow its `(...)`. | Moved `const plantsList = [...]` inside `{ ... }`. |
| **2. Images in `src/assets/` Not Loading with String Path** | Used `src="./assets/${plant}.jpg"` when files were only in `src/assets/`. | String paths in `src` resolve against **`public/`**, not `src/assets/`. Files in `src/assets/` must be `import`ed. | Copied `assets/` into `public/assets/` (and changed `./assets/` to `/assets/`). |
| **3. Only 1 Image Loaded (`Bonsaiplant1`)** | Array had `"BonsaiPlant2"`–`"BonsaiPlant5"` (capital `P`), while files were `Bonsaiplant2.jpg`–`5.jpg` (lowercase `p`). | Vite's dev server is **case-sensitive** even on Windows, so `BonsaiPlant2.jpg` returned `404`. | Changed array items to lowercase `"Bonsaiplant2"`–`"Bonsaiplant5"`. |
| **4. CSS Typo** | `boarder-radius: 10px;` in `index.css`. | Invalid CSS property name (`boarder` instead of `border`) is silently ignored by browsers. | Fixed to `border-radius: 10px;`. |
| **5. Duplicate `.plantComponent` Wrapper** | Both `App.jsx` and `BosaiPlantComponent.jsx` wrapped content in `<div className="plantComponent">`. | Unnecessary nested flex container. | Keep only one wrapper (inside `BosaiPlantComponent.jsx` or `App.jsx`). |

> **Note on current image files:** `Bonsaiplant2.jpg` through `Bonsaiplant5.jpg` in `public/assets/` are all `267,010` bytes (copies of the same image). Replace them with 4 distinct photos whenever you want unique pictures per card. Also, the duplicate `Bonsaiplant*.jpg` copies in `src/assets/` can be deleted if you keep serving from `public/assets/`.

---

## 6. Day 2 Study Plan Check: What's Done vs. Next Upgrade

Right now, `react-day2` works cleanly (`npm.cmd run lint` = 0 errors, `npm.cmd run build` = 0 errors), **but** `plantsList` is still hardcoded inside `BosaiPlantComponent.jsx`.

To complete all **4 Day 2 curriculum concepts**, upgrade your Bonsai store like this:

| Day 2 Concept | What to Upgrade | Example |
| :--- | :--- | :--- |
| **1. Unidirectional Data Flow (Props)** | Move the plant data array into `App.jsx` and pass `name`, `price`, `image`, `isPopular` down to each card. | `<PlantCard name="Juniper Bonsai" price={20} image="/assets/Bonsaiplant1.jpg" />` |
| **2. Props Destructuring & Defaults** | Unpack props directly in the function parameters with fallback defaults. | `function PlantCard({ name = 'Bonsai', price = 0, image, isPopular = false, children })` |
| **3. `children` Prop (Composition)** | Pass a unique CTA `<button>` between `<PlantCard>...</PlantCard>` in `App.jsx` and render `{children}` inside the card. | `<PlantCard ...><button>Add to Cart</button></PlantCard>` |
| **4. CSS Modules (`*.module.css`)** | Move card styles from global `index.css` into `BosaiPlantComponent.module.css` to avoid class name collisions. | `className={`${styles.plantCard} ${isPopular ? styles.popular : ''}`}` |

---

## 7. Interview Questions & Answers (Based on `react-day2`)

### Q1. Why did `src="./assets/Bonsaiplant1.jpg"` fail when the file was in `src/assets/`, and work after moving it to `public/assets/`?
**Answer:**  
In Vite, **`public/`** is served directly at the root URL `/` as static files, so string paths like `/assets/Bonsaiplant1.jpg` resolve to `public/assets/Bonsaiplant1.jpg`. By contrast, **`src/assets/`** is part of the module bundle graph — files there must be imported via ES module `import` (`import img from './assets/...'`) so Vite can hash and bundle them.

---

### Q2. Why is `./assets/...` risky compared to `/assets/...` in a React SPA?
**Answer:**  
`./assets/...` is relative to the **current browser URL path**. On `/` it works, but on a nested route like `/products/123`, `./assets/...` resolves to `/products/assets/...` and breaks with a `404`. A leading slash **`/assets/...`** always resolves from the domain root.

---

### Q3. Why did `"BonsaiPlant2"` fail when the file was `Bonsaiplant2.jpg` on Windows?
**Answer:**  
Although the Windows filesystem is case-insensitive, Vite's dev server and Linux production servers (Vercel, Netlify, Docker) perform **case-sensitive** path matching. Always match exact filename casing in code.

---

### Q4. Why should we avoid using array `index` as `key` in `.map()`?
**Answer:**  
In `plantsList.map((plant, index) => ...)`, if items are later sorted, filtered, or deleted, array indices shift (`0, 1, 2...`), which can cause React to reuse the wrong DOM/state for an item. Using a unique, stable identifier like `key={plant}` (or `key={plant.id}`) keeps reconciliation accurate.

---

### Q5. What is the difference between `index.css` (Global CSS) and `*.module.css` (CSS Modules)?
**Answer:**  
- **`index.css`** applies class names **globally** across the entire app, so two components using `.card` can accidentally override each other.
- **`Component.module.css`** scopes class names **locally** to that component by generating unique hashed class names at build time (e.g., `_plantCard_1a2b3`), preventing style collisions.

---

### Q6. What is the `children` prop in React, and why is it useful?
**Answer:**  
`children` is a special built-in prop containing whatever JSX is passed between a component's opening and closing tags (`<Card><button>Buy</button></Card>`). It enables **slot-based composition**, letting one card component render different buttons, badges, or extra content per usage without bloating props.
