# Kruthica Architects | Premium Architectural Portfolio Website

A premium, minimal, and detail-oriented website designed for **Kruthica Architects**—an architecture and interior design studio based in CBI Colony, Jubilee Hills, Hyderabad.

The design functions as an architect's digital portfolio, using structural grids, asymmetrical alignments, and layered modules to create visual depth and project authority.

---

## 📐 Design & Structural Highlights

*   **Prominent Trust Proof**: Features a high-impact **"Studio Authority Block"** integrated directly into the Hero grid, showing their **4.7/5 average score**, **56+ Google Reviews**, and **58 Justdial Ratings**.
*   **Asymmetrical Layout Hierarchy**: Employs an editorial type system utilizing **Outfit** for structural headlines and **Inter** for readable copy, arranged over asymmetric columns that mirror architectural floor plans.
*   **Tactile Visual Depth**: Integrates subtle 1px blueprint borders, background grid-line overlays, overlapping card modules, and low-key ambient shadows (`rgba(0,0,0,0.05)` to `0.08`) to give the interface dimension.
*   **Tactile Material tab Switcher**: Includes an interactive component focused on their physical design pillars (Clay Bricks, Concrete Beams, Native Woods, Natural Light).
*   **Full-Screen Immersive Lightbox**: Features a custom-coded lightbox that allows visitors to click on workspace and studio images to view fine textures in full resolution.
*   **Consultation Logging & Validation**: Provides a custom-validated client inquiry form that validates fields and registers requests with success animations.

---

## 📁 File Structure

The project has been kept modular, fast, and free of bloated dependencies:

```text
├── index.html          # Semantic HTML markup, structured SEO tags, and layouts
├── styles.css          # Custom architectural layout engine, colors, and shadows
├── app.js              # Tab controls, lightbox modal engine, and form validations
├── logo.jpg            # Primary studio brand logo
└── bussiness images/   # Studio portfolio imagery showcasing material displays
```

---

## 🚀 How to View Locally

No installation or environment configuration is required. You can load and review the website immediately:

1.  Clone the repository:
    ```bash
    git clone https://github.com/Godasisai/kruthica-architects.git
    cd kruthica-architects
    ```
2.  Open the [index.html](index.html) file directly in any modern browser.

Alternatively, spin up a quick, lightweight local development server to test active form submissions:

**Python:**
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.
