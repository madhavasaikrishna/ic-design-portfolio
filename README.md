# Gamalapally Madhava Sai Krishna - IC Design & VLSI Academic Portfolio

A modern, high-performance, and responsive academic & engineering portfolio website built for **Gamalapally Madhava Sai Krishna**, tailored for **Master's / Ph.D. graduate admissions** (National Taiwan University, US/EU/Asian top semiconductor programs) and **VLSI / IC Design engineering recruiters**.

Built with pure, modern HTML5, CSS3, and Vanilla JavaScript. **100% ready for instant hosting on GitHub Pages with zero build dependencies!**

---

## 🌟 Key Highlights

- **Aesthetic**: Cutting-edge semiconductor & silicon die dark/light theme with interactive Manhattan circuit-trace background canvas.
- **Academic Intent & Vision**: Dedicated sections highlighting prospective Master's / Ph.D. research focus in low-power digital ICs, RISC-V architectures, and Edge AI hardware acceleration.
- **Interactive Silicon Lab**:
  - **SoC Architecture Inspector**: Click-to-inspect modular RV32I core, custom MAC accelerator, SRAM memory subsystem, and clock gating.
  - **Cadence RTL-to-GDSII ASIC Pipeline Stepper**: Interactive step-by-step walkthrough covering Synthesis (Genus), Floorplanning (Innovus), Placement, CTS, Routing, and Signoff / STA (Tempus & Voltus).
- **Engineering Projects Deep Dive**:
  - 32-bit RISC-V SoC with Custom MAC Accelerator (Major Research Project).
  - RTL-to-GDSII Implementation of 32-bit RISC-V Processor (Cadence EDA 45nm).
  - Smart FPGA-Based Charging Adapter with Programmable Logic.
  - FPGA Implementation of 32-bit ALU in Verilog HDL.
- **Research Poster & Publications**: Osmania University technical poster presentation on Neural Networks for Edge AI.
- **Skills Matrix & EDA Ecosystem**: Categorized competencies across RTL, Physical Design, EDA tools (Cadence Innovus, Genus, Virtuoso, Tempus, Voltus, Vivado), and programming.
- **Industrial Training & Certifications**: Entuple & SSIT Physical Design training, Maven Silicon (SoC, Verification, Mixed-Signal), Intel, and Coursera.
- **Academic Contact Form**: Built-in interactive mail launcher with clipboard copy utilities.

---

## 📂 Project Structure

```text
ic-design-portfolio/
├── index.html                 # Main portfolio HTML page
├── style.css                  # Custom semiconductor CSS & design system
├── script.js                  # Interactive engine (Silicon canvas, tabs, modals, theme)
├── README.md                  # Instructions and documentation
├── .github/
│   └── workflows/
│       └── deploy.yml         # Automated GitHub Actions Pages deployment
└── assets/                    # (Optional) Store your resume PDF or project screenshots
```

---

## 🚀 How to Run Locally

You do **not** need Node.js or any build tools to preview the site!

### Method 1: Direct File Open
Simply double-click `index.html` to open it in Google Chrome, Microsoft Edge, Firefox, or Safari.

### Method 2: Python HTTP Server (Recommended)
Open a terminal (PowerShell or Bash) in this folder and run:
```bash
python -m http.server 8000
```
Then visit [http://localhost:8000](http://localhost:8000) in your browser.

---

## 🌐 How to Push to GitHub & Enable GitHub Pages

### Step 1: Initialize Git and Commit
Open PowerShell or your terminal in this project directory:
```powershell
cd C:\Users\madhav\.gemini\antigravity\scratch\ic-design-portfolio
git init
git add .
git commit -m "Initial commit: IC Design & VLSI academic portfolio"
```

### Step 2: Create a Repository on GitHub
1. Go to [GitHub](https://github.com/new).
2. For personal site URL `https://<your-username>.github.io`:
   - Name the repository: `<your-username>.github.io` (e.g. `madhavsaikrishna.github.io`).
3. Or name it anything you like (e.g., `ic-design-portfolio`).
4. Keep it **Public**.
5. Do **not** initialize with a README (this folder already has one).

### Step 3: Link Remote and Push
```powershell
git branch -M main
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

### Step 4: Enable GitHub Pages in 2 Clicks
1. On your GitHub repository page, click **Settings** (top right tab).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment**:
   - **Source**: Select **GitHub Actions** (the included `.github/workflows/deploy.yml` will automatically build and publish).
   - Alternatively, select **Deploy from a branch** -> Branch: `main` -> `/ (root)` -> Save.
4. Within 60 seconds, your site is live at:
   `https://<your-username>.github.io/<repository-name>/` (or `https://<your-username>.github.io/`)!

---

## ✏️ Customization Tips

1. **LinkedIn & GitHub Links**:
   In `index.html`, search for `https://linkedin.com` and `https://github.com` to replace them with your exact profile URLs (e.g. `https://linkedin.com/in/madhavasaikrishna` and `https://github.com/madhavasaikrishna`).
2. **Resume PDF**:
   Save your latest resume PDF as `assets/resume.pdf`, and link it to any button in `index.html` via `<a href="assets/resume.pdf" target="_blank">Download CV</a>`.
3. **Application Cover Letters & Statement of Purpose (SOP)**:
   Add this link directly to your CV header and Graduate Application forms:
   > *Portfolio & Architecture Demonstrations: `https://<your-username>.github.io`*
