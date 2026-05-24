# ECLIPSE FITNESS // Cinematic Performance Portal

An intense, atmospheric, and ultra-premium cinematic storytelling web platform for the fictional elite fitness and recovery brand **Eclipse Fitness**. The project is engineered to mimic high-end luxury sports commercial campaigns, combining dark-obsidian graphics, digital HUD elements, and physics-linked movement transitions.

---

## 🚀 Key Performance & Motion Highlights

1. **Fluid Kinetic Scroll**: Powered by **Lenis** smooth scrolling with customized physics-inspired dampening parameters (`lerp: 0.1` and `wheelMultiplier: 1.0`) that prevent clicky wheel jumps and offer a floating scrolling experience.
2. **Dynamic Spotlight Atmosphere**: A high-performance `<canvas>` particle loop (rendering rising dust and cached offscreen smoke textures) overlaid by a hardware-accelerated CSS `radial-gradient` that tracks the cursor position instantly without triggering layout reflows.
3. **Decoupled Custom Cursor**: A custom pointer that hides the default system cursor on desktop viewports. It features an instant inner dot follower and a lagging outer circle that scales up and reveals dynamic context tags (e.g. `DECODE`, `ACQUIRE`, `SCHEDULE`) on interactive hover elements. It automatically disables itself on mobile/touch interfaces to ensure native responsiveness.
4. **Spotlight Program Cards**: Individual program cards that track relative cursor positions on hover and draw a dynamic internal radial backlight highlight.
5. **Interactive Flex Accordion Grid**: A horizontal flex accordion panel displaying technical compression gear that expands column width on hover while compressing adjacent items, revealing structural material specs.
6. **Functional Briefing Selector & Modals**: Implemented interactive modals covering terminal decryption sequences and tour briefing schedulers that scroll users down to the access credentials submission block upon selection.

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 8](https://vite.dev/) (leveraging SWC for HMR)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (using the `@tailwindcss/vite` compiler plugin for lightning-fast bundling)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Scroll Engine**: [Lenis](https://github.com/darkroomengineering/lenis) (vanilla core)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📁 Project Directory Structure

```text
├── public/                 # Static asset public directory
├── src/
│   ├── assets/             # Images and local graphic vectors
│   ├── components/         # Core layout modules
│   │   ├── Atmosphere.jsx  # Particle canvas & background CSS spotlight
│   │   ├── CustomCursor.jsx# Snappy mouse dot and lagging ring expander
│   │   ├── Navbar.jsx      # Glassmorphic header & mobile navigation
│   │   ├── Hero.jsx        # Telemetry HUD panel and main header
│   │   ├── BrandStory.jsx  # manifesto letter reveal and values grid
│   │   ├── Programs.jsx    # Program card spotlight & terminal modals
│   │   ├── ApparelShowcase.jsx # Flex accordion gear expanders & toasts
│   │   ├── Experience.jsx  # Walkthrough viewport scheduler modals
│   │   ├── Testimonials.jsx# Fictional athlete logs
│   │   ├── CaseStudy.jsx   # Drag-physics tracking speedometers
│   │   ├── CTASection.jsx  # Alignment access registration forms
│   │   └── Footer.jsx      # Sitemap index footer
│   ├── App.jsx             # App bootstrap and Lenis initialization
│   ├── index.css           # Global Tailwind directives, scrollbars, cursors
│   └── main.jsx            # DOM compiler mount
├── index.html              # Core document body, meta description, and SEO fonts
├── package.json            # Scripts & project dependencies
└── vite.config.js          # Vite plugins config
```

---

## 💻 Local Development Workflow

To boot the development server locally, complete the following commands:

### 1. Install dependencies
```bash
npm install
```

### 2. Launch Local Dev Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

### 3. Production Build Compilation
```bash
npm run build
```
This compiles your static assets and minifies them into the `dist/` directory, optimized for zero layout shifts and 60fps rendering speeds.

### 4. Local Build Preview
```bash
npm run preview
```
Runs the locally compiled production assets from `dist/` inside a local server.

---

## 🌐 Responsive Layout Standard

The application adapts dynamically across all responsive breakpoints:
- **Mobile Devices (320px - 768px)**: Stacks grids vertically into single columns, converts horizontal accordions into scroll layers, adapts text sizing down to `text-5xl` for headings, disables custom cursor followers in favor of native touch gestures, and activates the slide-out navigation overlay.
- **Tablets (768px - 1024px)**: Uses 2-column card structures, displays full content layers, and enables fluid scrolling.
- **Desktops (1024px+)**: Deploys full flex accordion components, cursor tracking spotlight loops, floating telemetry panels, and widescreen parallax depth offsets.
