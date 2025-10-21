# Portfolio Project Structure Overview

## 📊 File Organization Chart

```
┌─────────────────────────────────────────────────────────────────┐
│                          index.html                             │
│                        (Main Entry Point)                       │
└────────────┬────────────────────────────────────────────────────┘
             │
    ┌────────┴────────┬──────────────┬─────────────┐
    │                 │              │             │
┌───▼────┐      ┌────▼─────┐   ┌───▼──┐     ┌────▼──────┐
│  CSS   │      │    JS    │   │ HTML │     │  Assets   │
│ Styles │      │  Scripts │   │ Parts│     │  Media    │
└───┬────┘      └────┬─────┘   └───┬──┘     └───────────┘
    │                │              │
    │                │              │
    ├─ base.css      ├─ data.js    ├─ header.html
    ├─ animations.css├─ main.js    ├─ profile.html
    ├─ header.css    └─ animations.js├─ education.html
    ├─ sections.css                ├─ technical-skills.html
    ├─ components.css              ├─ core-skills.html
    └─ responsive.css              ├─ projects.html
                                   ├─ certifications.html
                                   ├─ workshops.html
                                   └─ languages.html
```

## 🔄 Data Flow

```
┌──────────────┐
│   data.js    │  ← Contains all portfolio content
│  (Source)    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   main.js    │  ← Loads components & populates data
│ (Controller) │
└──────┬───────┘
       │
       ▼
┌──────────────────────────────────────┐
│  Components (HTML) + Styles (CSS)    │  ← Rendered to page
│           (View)                     │
└──────────────────────────────────────┘
```

## 🎯 Modification Guide

### Want to change content? 
→ Edit `js/data.js`

### Want to change appearance?
→ Edit files in `css/` folder

### Want to add a new section?
1. Create `components/new-section.html`
2. Add styles to appropriate CSS file
3. Update `js/main.js` to load component
4. Add data to `js/data.js` (if needed)

### Want to change animations?
→ Edit `css/animations.css` or `js/animations.js`

## 📦 Component Breakdown

Each section of the portfolio is independent:

```
┌─────────────────────────────────────────┐
│          HEADER COMPONENT               │
│  Files: header.html + header.css        │
│  Contains: Photo, Name, Contact Info    │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│        PROFILE COMPONENT                │
│  Files: profile.html + base.css         │
│  Contains: Bio/Introduction             │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│       EDUCATION COMPONENT               │
│  Files: education.html + sections.css   │
│  Contains: Academic Timeline            │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│        SKILLS COMPONENTS                │
│  Files: technical-skills.html +         │
│         core-skills.html +              │
│         components.css + data.js        │
│  Contains: Technical & Core Skills      │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│       PROJECTS COMPONENT                │
│  Files: projects.html +                 │
│         sections.css + data.js          │
│  Contains: Project Showcase             │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│   CERTIFICATIONS & WORKSHOPS            │
│  Files: certifications.html +           │
│         workshops.html +                │
│         components.css + data.js        │
│  Contains: Achievements                 │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│       LANGUAGES COMPONENT               │
│  Files: languages.html +                │
│         sections.css + data.js          │
│  Contains: Language Proficiency         │
└─────────────────────────────────────────┘
```

## 🔧 Technology Stack

- **HTML5**: Structure and semantics
- **CSS3**: Styling with gradients, animations, flexbox, grid
- **Vanilla JavaScript**: Component loading and interactivity
- **Fetch API**: Dynamic component loading

## ⚡ Performance Features

- Modular CSS (load only what's needed)
- Async component loading
- Optimized animations (GPU-accelerated)
- Lazy content population
