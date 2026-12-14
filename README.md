# Research Group of Dr. Nalin Kumar Sharma — Academic Website
### Department of Electrical Engineering, Indian Institute of Technology Jammu (IIT Jammu)

---

## 🏛️ Overview

This repository contains the complete, production-grade, responsive academic research laboratory website for **Dr. Nalin Kumar Sharma**, Assistant Professor in the Department of Electrical Engineering at the **Indian Institute of Technology Jammu (IIT Jammu)**, India.

The website reflects a visual fusion inspired by the **Stanford Autonomous Systems Lab (ASL)** (research thrust presentations, clean typography, whitespace, publication BibTeX toggles) and the **IC-ResQ Lab at IIT Jammu** (institutional emblem, panoramic campus header, faculty profile layout, updates feed, and academic workshop poster grid).

---

## 🌟 Key Features

1. **100% Factual Integrity:**
   - Accurate academic details sourced from Dr. Sharma's official record (Ph.D. from IIT Delhi, Postdoctoral fellowship at Chalmers University of Technology, Sweden, former faculty at ABV-IIITM Gwalior, Assistant Professor at IIT Jammu, IEEE Senior Member).
   - Core published research areas:
     - **Cyber-Physical Systems (CPS)**
     - **Intelligent Transportation Systems (ITS)**
     - **Control Systems (Discrete-Time Higher-Order Sliding Mode Control)**
   - Genuine archival publications in *IEEE Transactions on Intelligent Transportation Systems*, *IEEE Transactions on Circuits and Systems II*, and his *Springer Nature* research monograph (*Discrete-Time Higher Order Sliding Mode: The Concept and the Control*, ISBN: 978-3-030-00171-1).

2. **Complete 8-Page Academic Architecture:**
   - `index.html` — Homepage with dynamic hero, research overview, PI highlight, monograph spotlight, news feed, and opportunities banner.
   - `about.html` — Detailed academic profile, qualifications, appointments, and research vision.
   - `research.html` — Distinct research thrusts with technical architecture diagrams (CPS closed-loop, eco-driving platooning, sliding mode phase plane).
   - `projects.html` — Research projects portfolio with active testbed descriptions and editable templates for future grants.
   - `publications.html` — Dedicated archival publications repository with live search, category filter (Journals, Conferences, Books), interactive BibTeX drawers, and one-click copy.
   - `people.html` — Principal Investigator profile, academic collaborators (IIT Delhi, Chalmers University), doctoral positions notice, and student researcher guidance.
   - `news.html` — Academic workshop posters (GIAN courses, IEEE symposia, conclaves) and chronological timeline.
   - `contact.html` — Institutional coordinates, interactive inquiry form with automatic mailto dispatcher, and Google Maps campus integration.

3. **Zero Dependencies & Free Hosting:**
   - Pure, modern, lightweight HTML5, CSS3, and vanilla ES6+ JavaScript.
   - No node_modules, no npm build step, no paid APIs, no server or database required.
   - Vector SVG assets for ultra-sharp rendering on all 4K retina and mobile displays.

---

## 📁 Repository Directory Structure

```text
iitjammu-sharma-lab/
├── index.html                 # Homepage
├── about.html                 # About Dr. Nalin Kumar Sharma
├── research.html              # Core Research Thrusts
├── projects.html              # Projects Showcase & Testbeds
├── publications.html          # Publications, Monograph & BibTeX
├── people.html                # Team, PI, Collaborators, Openings
├── news.html                  # Academic Workshops, News & Timeline
├── contact.html               # Institutional Contacts & Map
├── .nojekyll                  # GitHub Pages static asset bypass
├── README.md                  # Comprehensive Documentation & Guide
└── assets/
    ├── css/
    │   └── style.css          # Master Design System stylesheet
    ├── js/
    │   ├── main.js            # Mobile navigation, smooth scrolling, forms
    │   └── publications.js    # Live search & filter system
    └── images/
        ├── iitjammu-logo.svg  # Official IIT Jammu emblem & typography
        ├── campus-banner.svg  # Panoramic Jagti campus hillside illustration
        ├── cps-diagram.svg    # Cyber-Physical Systems architecture diagram
        ├── its-diagram.svg    # Eco-Driving & Platooning system diagram
        ├── smc-diagram.svg    # Discrete Sliding Mode phase-plane diagram
        ├── avatar-dr-sharma.svg # Distinguished PI profile portrait
        ├── avatar-placeholder.svg # Student & collaborator portrait placeholder
        ├── book-cover-springer.svg # Springer Nature Monograph book cover
        ├── poster-event-1.svg # Workshop on ITS & Eco-Driving Poster
        ├── poster-event-2.svg # GIAN Course on Sliding Mode Poster
        ├── poster-event-3.svg # IEEE Distinguished Seminar Poster
        └── poster-event-4.svg # Industry Academia Conclave Poster
```

---

## 🚀 Step-by-Step Free Deployment to GitHub Pages

*(Written especially for beginners with zero prior web development or coding experience!)*

### Step 1: Create a Free GitHub Account
1. Visit [https://github.com](https://github.com) and sign up for a free account if you do not already have one.

### Step 2: Create a New Repository
1. Log in to GitHub and click the **`+`** icon in the top right corner, then select **New repository**.
2. Set the **Repository name** to:
   - `iitjammu-sharma-lab` (Your site will be available at: `https://<your-username>.github.io/iitjammu-sharma-lab/`), OR
   - `<your-username>.github.io` (Your site will be available directly at: `https://<your-username>.github.io/`).
3. Make sure the repository is marked as **Public**.
4. Leave "Add a README file" unchecked (since we already have one).
5. Click **Create repository**.

### Step 3: Upload the Files
1. On your newly created repository page, click **uploading an existing file**.
2. Drag and drop all files and folders from this project folder:
   - `index.html` through `contact.html`
   - `.nojekyll`
   - `README.md`
   - The entire `assets/` folder (including `css/`, `js/`, and `images/`)
3. Scroll down, enter a commit message such as `"Initial release of IIT Jammu research lab website"`, and click **Commit changes**.

### Step 4: Enable GitHub Pages
1. Go to your repository's **Settings** tab.
2. In the left sidebar, click on **Pages** (under the "Code and automation" section).
3. Under **Build and deployment**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `main` (or `master`), and leave the folder as `/ (root)`.
4. Click **Save**.
5. Wait 60–90 seconds. Refresh the page, and GitHub will provide you with a live green link:
   > **"Your site is live at https://&lt;username&gt;.github.io/iitjammu-sharma-lab/"**

---

## ✏️ Maintenance & Content Updates Guide

### 1. How to Add a New Publication
1. Open [`publications.html`](file:///C:/Users/pavan/.gemini/antigravity/scratch/iitjammu-sharma-lab/publications.html) in any text editor (Notepad, VS Code, or directly on GitHub by clicking the pencil icon).
2. Locate the appropriate section: `International Journals` or `International Conference Proceedings`.
3. Copy an existing `<article class="pub-entry">` block and paste it at the top of that section.
4. Update the **Paper Title**, **Authors**, **Venue**, **Year**, and **DOI Link**.
5. Update the BibTeX entry in the corresponding `<div id="..." class="bibtex-drawer">` block.

### 2. How to Add a New Ph.D. or Master's Student
1. Open [`people.html`](file:///C:/Users/pavan/.gemini/antigravity/scratch/iitjammu-sharma-lab/people.html).
2. Under the `<section class="people-category-block">` for Ph.D. Scholars or Postgraduate Researchers, add a person card:
   ```html
   <div class="person-card">
     <div class="person-photo-wrap">
       <img src="assets/images/avatar-placeholder.svg" alt="Student Name" class="person-photo">
     </div>
     <h3 class="person-name">Student Full Name</h3>
     <div class="person-role">Ph.D. Scholar (Enrolled 2026)</div>
     <div class="person-topic">Research Topic: Resilient Observers for Cyber-Physical Systems</div>
     <div class="person-social-links">
       <a href="mailto:student@iitjammu.ac.in">Email</a>
     </div>
   </div>
   ```

### 3. How to Add a New Event or News Item
1. Open [`news.html`](file:///C:/Users/pavan/.gemini/antigravity/scratch/iitjammu-sharma-lab/news.html).
2. To add a timeline update, duplicate one of the timeline blocks in the chronological archive section.
3. To add a poster card, add an `<article class="event-poster-card">` with an image, date, and description.

### 4. How to Replace Photographs with Real Photos
- To use Dr. Sharma's official photo:
  1. Save the photo as `dr-sharma.jpg` inside the `assets/images/` directory.
  2. In `index.html`, `about.html`, and `people.html`, find `src="assets/images/avatar-dr-sharma.svg"` and change it to `src="assets/images/dr-sharma.jpg"`.

---

## 🔒 Verification & Compliance
- **No Paid APIs or Subscriptions:** 100% free static deployment.
- **Accessible (WCAG 2.1 AA):** High contrast color choices, screen reader landmarks, skip-to-content links.
- **Mobile Responsive:** Verified across smartphone, tablet, laptop, and ultra-wide desktop breakpoints.
- **Institutional Alignment:** Respects official IIT Jammu guidelines, nomenclature, and Dr. Nalin Kumar Sharma's factual academic record.
