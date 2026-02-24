// TASK 4 & TASK 5 combined in script.js (external)
// This file is linked from both index.html and contact.html

/* ========== TASK 5: INTERACTIVITY (at least three effects) ========== */
document.addEventListener('DOMContentLoaded', function() {
  // ------ 1. Button click alert ------
  const alertBtn = document.getElementById('alertBtn');
  if (alertBtn) {
    alertBtn.addEventListener('click', function() {
      alert('🚀 You clicked the alert button! Hello from JavaScript.');
    });
  }

  // ------ 2. Change text when button clicked ------
  const textChangerBtn = document.getElementById('textChangerBtn');
  const dynamicText = document.getElementById('dynamicText');
  if (textChangerBtn && dynamicText) {
    textChangerBtn.addEventListener('click', function() {
      dynamicText.textContent = '✨ The text has been changed! (button click effect)';
      dynamicText.style.fontWeight = 'bold';
      dynamicText.style.color = '#2563eb';
    });
  }

  // ------ 3. Change background color using JavaScript (toggle between two modes) ------
  const colorToggleBtn = document.getElementById('colorToggleBtn');
  let bgToggle = false; // false = original light, true = darkish
  if (colorToggleBtn) {
    colorToggleBtn.addEventListener('click', function() {
      if (!bgToggle) {
        document.body.style.backgroundColor = '#2c3e50';
        document.body.style.color = '#ecf0f1';
        bgToggle = true;
      } else {
        document.body.style.backgroundColor = '#f8fafc'; // back to original from css
        document.body.style.color = '#1e293b';
        bgToggle = false;
      }
    });
  }

  // ------ 4. Display current date and time ------
  const dateBtn = document.getElementById('dateBtn');
  const dateDisplay = document.getElementById('dateDisplay');
  if (dateBtn && dateDisplay) {
    dateBtn.addEventListener('click', function() {
      const now = new Date();
      dateDisplay.textContent = `📆 Current: ${now.toLocaleDateString()} at ${now.toLocaleTimeString()}`;
    });
  }

  // ------ 5. Show/hide a section (toggle) ------
  const toggleSectionBtn = document.getElementById('toggleSectionBtn');
  const toggleSection = document.getElementById('toggleSection');
  if (toggleSectionBtn && toggleSection) {
    toggleSectionBtn.addEventListener('click', function() {
      if (toggleSection.style.display === 'none') {
        toggleSection.style.display = 'block';
        toggleSectionBtn.textContent = '👁️ Hide the message';
      } else {
        toggleSection.style.display = 'none';
        toggleSectionBtn.textContent = '👁️ Show the message';
      }
    });
  }

  /* ========== TASK 4: FORM VALIDATION (contact.html) ========== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault(); // stop actual submission for demo

      // Get form fields
      const fullName = document.getElementById('fullName');
      const email = document.getElementById('email');
      const message = document.getElementById('message');

      // Reset any previous inline style borders (optional)
      [fullName, email, message].forEach(field => {
        if (field) field.style.borderColor = '#cbd5e1'; // back to default
      });

      // Validation flags
      let isValid = true;
      let errorMessages = [];

      // 1. Check empty fields
      if (!fullName.value.trim()) {
        errorMessages.push('Full name is required.');
        fullName.style.borderColor = '#dc2626';
        isValid = false;
      }
      if (!email.value.trim()) {
        errorMessages.push('Email address is required.');
        email.style.borderColor = '#dc2626';
        isValid = false;
      } else if (!email.value.includes('@')) {    // 2. Check email contains @
        errorMessages.push('Email must contain "@" (e.g., name@domain.com).');
        email.style.borderColor = '#dc2626';
        isValid = false;
      }
      if (!message.value.trim()) {
        errorMessages.push('Message cannot be empty.');
        message.style.borderColor = '#dc2626';
        isValid = false;
      }

      // Show alert messages according to TASK 4
      if (isValid) {
        alert('✅ Success! Form successfully validated (no actual submit).');
        // Optionally reset form
        contactForm.reset();
      } else {
        // Join errors with newlines for alert
        alert('❌ Validation error:\n- ' + errorMessages.join('\n- '));
      }
    });
  }
});
