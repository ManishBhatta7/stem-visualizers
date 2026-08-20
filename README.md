# 🌐 STEM Visualizers — Interactive 3D Learning Modules

> Browser-based 3D simulations for abstract STEM concepts. No installation needed.

[![Live Demo](https://img.shields.io/badge/🚀%20Live%20Demo-GitHub%20Pages-blue)](https://manishbhatta7.github.io/stem-visualizers)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?logo=javascript)
![Three.js](https://img.shields.io/badge/Three.js-r160-black?logo=three.js)
![WebGL](https://img.shields.io/badge/WebGL-2.0-red)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🎮 [Try the Live Demo →](https://manishbhatta7.github.io/stem-visualizers)

Interactive visualizations designed for students preparing for JEE/NEET and competitive exams. Each module uses 3D graphics to make abstract concepts tangible.

---

## 📦 Available Modules

| Module | Concept | Status |
|--------|---------|--------|
| 🔴 **Orbital Mechanics** | Planetary orbits, gravitational forces, Kepler's laws | ✅ Live |
| 🌳 **Binary Search Tree** | BST insertion, deletion, traversal animations | ✅ Live |
| 📊 **Sorting Algorithm Race** | Bubble, Merge, Quick sort — side-by-side visual | 🚧 Coming Soon |
| ⚡ **Electric Field Lines** | Coulomb's law, field visualization around charges | 🚧 Coming Soon |
| 📐 **3D Vector Operations** | Cross product, dot product, projections | 🚧 Coming Soon |

---

## 🚀 Getting Started

No build step required. Just open in a browser:

```bash
git clone https://github.com/ManishBhatta7/stem-visualizers.git
cd stem-visualizers
# Open index.html in your browser
start index.html  # Windows
open index.html   # macOS
```

Or visit the **[live GitHub Pages demo](https://manishbhatta7.github.io/stem-visualizers)**.

---

## 📂 Project Structure

```
stem-visualizers/
├── index.html            # Landing page with module selector
├── js/
│   ├── main.js           # Three.js scene setup & shared utilities
│   ├── orbital.js        # Orbital mechanics simulation
│   └── bst.js            # Binary search tree visualizer
├── css/
│   └── style.css         # Dark-mode UI styling
└── README.md
```

---

## 🎨 Design Philosophy

These modules are built for **low-bandwidth environments** (Indian students on mobile connections):
- **No frameworks** — pure vanilla JS + Three.js CDN
- **No build step** — works offline after first load
- **Responsive** — works on mobile and tablet
- **Dark-first UI** — reduces eye strain for long study sessions

---

## 🛠️ Tech Stack

- **Rendering:** Three.js (WebGL)
- **UI:** Vanilla HTML5 / CSS3
- **Animation:** `requestAnimationFrame` loop
- **No dependencies** beyond Three.js CDN

---

## 👨‍💻 Author

**Manish Bhatta** — Technical Learning Designer  
📧 manishbhatta2013@gmail.com | 💼 [LinkedIn](https://www.linkedin.com/in/manishbhatta)

---

## 📄 License

MIT License
