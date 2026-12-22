# Personal Portfolio Website

A responsive, multi-page personal portfolio website built with **semantic HTML5**, **CSS3 (Flexbox & Grid)**, and **vanilla JavaScript**, styled after a clean wireframe layout. Designed to fulfill **Experiments 1–5** of the *Front End Lab Instructions*.

## Features

* **Responsive Navigation Menu** (`styles.css`, `script.js`)
  * Wireframe-inspired header with brand logo, uppercase links, and outlined CTA button.
  * Collapses into an animated hamburger dropdown menu on mobile (`<= 768px`).
  * **Sliding active indicator:** A smooth black background pill transitions across navigation buttons on click and persists across page loads using `sessionStorage`.
* **Multi-Page Structure**
  * `index.html` — Home page featuring a hero section, 3-column services grid, featured post + sidebar, about preview with map placeholder, and quick email bar.
  * `about.html` — Personal bio, skills grid, and automatic **Gravatar** profile picture loading via the Web Crypto API (`SHA-256`).
  * `contact.html` — Semantic **Experiment 3** "Get to Know Me / Connect With Me" HTML form organized into 6 `<fieldset>` sections with validation, `Submit`, and `Reset` controls.
  * `dashboard.html` — **Experiment 5** responsive dashboard built with Flexbox header/sidebar navigation and CSS Grid stat/content cards.
* **Responsive Design (Experiment 4)**
  * Fluid layouts using Flexbox and CSS Grid with breakpoints at `900px`, `768px`, and `480px`.

## Project Structure

```text
portfolio/
├── index.html       # Home page (Semantic HTML5 layout + Sidebar)
├── about.html       # About Me page (Gravatar avatar + Skills)
├── contact.html     # Experiment 3: 6-section Semantic HTML Form
├── dashboard.html   # Experiment 5: Flexbox + CSS Grid Dashboard
├── styles.css       # Shared wireframe styling & media queries
├── script.js        # Sliding nav animation, mobile menu, forms & Gravatar
└── README.md        # Project documentation
```

## Getting Started

1. Clone or download this repository.
2. Open `index.html` in any modern web browser (no build tools or dependencies required).

## Gravatar Configuration

To display a different Gravatar image on `about.html`, update the `data-email` attribute on the `#gravatar-avatar` element:

```html
<img
  id="gravatar-avatar"
  class="about-avatar"
  src=""
  alt="Profile picture"
  data-email="your-email@example.com"
/>
```

`script.js` hashes the email address using `crypto.subtle.digest("SHA-256", ...)` and loads the avatar from Gravatar automatically, falling back to an `identicon` if no image is associated with that email.

> **Note:** The Web Crypto API (`crypto.subtle`) works best on `https://` or `http://localhost` (e.g., via VS Code Live Server).

## License

This project is open source and available for personal and educational use.