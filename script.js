/**
 * Shared utility script
 * - Handles nav toggle behaviour for mobile view
 * - Applies footer year
 * - Runs contact form validation when present
 */
document.addEventListener("DOMContentLoaded", () => {
  // Update footer with the current year if the element exists
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Enable hamburger navigation toggle on narrow screens
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open");
    });
  }

  // Export helpers for tables (only bind on pages where buttons exist)
  const exportCsvBtn = document.getElementById("export-epc-csv");
  const exportPdfBtn = document.getElementById("export-epc-pdf");

  function tableToArray(table) {
    const rows = Array.from(table.querySelectorAll("tr"));
    return rows.map((row) =>
      Array.from(row.querySelectorAll("th,td")).map((cell) => {
        // Sanitize cell text for CSV (escape quotes, preserve commas/newlines)
        const text = cell.innerText.replace(/\r?\n+/g, " ").trim();
        const escaped = `"${text.replace(/"/g, '""')}"`;
        return escaped;
      })
    );
  }

  function downloadBlob(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportTableToCSV(tableSelector, filename) {
    const table = document.querySelector(tableSelector);
    if (!table) return;
    const data = tableToArray(table);
    const csv = data.map((row) => row.join(",")).join("\r\n");
    downloadBlob(csv, filename, "text/csv;charset=utf-8;");
  }

  function exportTableToPDF(tableSelector, title = "Table") {
    const table = document.querySelector(tableSelector);
    if (!table) return;
    const w = window.open("", "_blank");
    if (!w) return;
    const styles = `
      <style>
        body { font-family: Arial, system-ui, sans-serif; padding: 16px; }
        h1 { font-size: 18px; margin: 0 0 12px; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        thead th { position: sticky; top: 0; background: #e5eefc; }
        th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; vertical-align: top; }
        tbody tr:nth-child(even) { background: #f8fafc; }
      </style>
    `;
    w.document.write(`<!doctype html><html><head><meta charset="utf-8">${styles}</head><body>`);
    w.document.write(`<h1>${title}</h1>`);
    w.document.write(table.outerHTML);
    w.document.write(`<script>window.addEventListener('load',()=>{window.print();});<\/script>`);
    w.document.write(`</body></html>`);
    w.document.close();
  }

  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => {
      exportTableToCSV(".epc-table", "epc-bid-managed.csv");
    });
  }
  if (exportPdfBtn) {
    exportPdfBtn.addEventListener("click", () => {
      exportTableToPDF(".epc-table", "EPC Bid Managed Projects");
    });
  }

  // Contact form validation logic: run only on the contact page
  const contactForm = document.getElementById("contact-form");
  if (!contactForm) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const successText = document.getElementById("form-success");

  // Helper: show validation message beneath a field
  function showError(inputEl, message) {
    const errorEl = document.getElementById(`${inputEl.id}-error`);
    if (!errorEl) return;
    inputEl.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
  }

  // Helper: clear an existing error message
  function clearError(inputEl) {
    const errorEl = document.getElementById(`${inputEl.id}-error`);
    if (!errorEl) return;
    inputEl.removeAttribute("aria-invalid");
    errorEl.textContent = "";
  }

  // Simple email format test (HTML5 will provide an additional layer)
  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  // Reset success text whenever the user interacts with the form
  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => {
      clearError(input);
      if (successText) successText.textContent = "";
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    if (successText) successText.textContent = "";

    // Validate name
    if (!nameInput.value.trim()) {
      showError(nameInput, "Name is required.");
      valid = false;
    } else {
      clearError(nameInput);
    }

    // Validate email
    const emailValue = emailInput.value.trim();
    if (!emailValue) {
      showError(emailInput, "Email is required.");
      valid = false;
    } else if (!isValidEmail(emailValue)) {
      showError(emailInput, "Please enter a valid email address.");
      valid = false;
    } else {
      clearError(emailInput);
    }

    // Validate message
    if (!messageInput.value.trim()) {
      showError(messageInput, "Message is required.");
      valid = false;
    } else {
      clearError(messageInput);
    }

    if (!valid) return;

    // All good: display confirmation and reset the form
    contactForm.reset();
    if (successText) {
      successText.textContent = "Thanks! Your message has been sent.";
    }
  });
});



