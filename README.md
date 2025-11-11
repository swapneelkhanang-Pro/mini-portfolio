# Mini Portfolio Website

A professional, responsive mini-portfolio website showcasing business development and proposal leadership expertise.

## 📁 Project Structure

```
mini-portfolio/
├── index.html          # Home page with professional summary and technical skills
├── projects.html       # Projects page with Win-Loss Analysis and EPC Bid Managed tables
├── contact.html        # Contact page with form
├── styles.css          # Shared stylesheet for all pages
├── script.js           # Shared JavaScript for navigation, form validation, and table exports
├── images/
│   └── Profile.jpeg    # Professional profile photo
└── README.md           # This file
```

## 🚀 Running Locally

### Method 1: Simple File Opening (Quick Test)

1. Navigate to the project folder
2. Double-click `index.html` to open it in your default browser
3. **Note:** Some features (like form submissions) may work better with a local server

### Method 2: Using Python HTTP Server (Recommended)

If you have Python installed:

1. Open a terminal/command prompt in the project directory
2. Run one of the following commands:

   **Python 3:**
   ```bash
   python -m http.server 8000
   ```

   **Python 2:**
   ```bash
   python -m SimpleHTTPServer 8000
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

4. Press `Ctrl + C` in the terminal to stop the server

### Method 3: Using Node.js (http-server)

If you have Node.js installed:

1. Install http-server globally (one-time setup):
   ```bash
   npm install -g http-server
   ```

2. Navigate to the project directory in terminal
3. Start the server:
   ```bash
   http-server -p 8000
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

### Method 4: Using VS Code Live Server Extension

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html` in the file explorer
3. Select "Open with Live Server"
4. The site will automatically open in your browser

### Method 5: Using PHP Built-in Server

If you have PHP installed:

```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## ✨ Features

- **Responsive Design:** Works seamlessly on desktop, tablet, and mobile devices
- **Three Main Pages:**
  - **Home:** Professional summary, core competencies, technical skills, and profile photo
  - **Projects:** Win-Loss Analysis and EPC Bid Managed projects with exportable tables
  - **Contact:** Contact form with validation
- **Interactive Elements:**
  - Mobile-friendly hamburger navigation
  - Table export functionality (CSV and PDF)
  - Form validation
  - Sticky table headers on mobile
- **Modern UI:** Dark theme with gradient accents and smooth transitions

## 🌐 Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

- The website uses vanilla HTML, CSS, and JavaScript (no frameworks or build tools required)
- All styles are in `styles.css` for easy customization
- The contact form currently shows a success message but doesn't send emails (backend integration needed for production)
- Table exports (CSV/PDF) work client-side without server requirements

## 🔧 Customization

- **Colors:** Edit CSS variables in `styles.css` (lines 5-11)
- **Content:** Edit the HTML files directly
- **Styling:** Modify `styles.css` for layout and design changes

## 📄 License

Personal portfolio project - All rights reserved.

---

**Created by:** Swapneel Khanang  
**Role:** Business Development & Proposals Leader

