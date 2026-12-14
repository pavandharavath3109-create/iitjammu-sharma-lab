/**
 * IIT Jammu - Research Group of Dr. Nalin Kumar Sharma
 * Main Client-Side JavaScript
 * Handlers for Mobile Navigation, Sticky Header, BibTeX toggles, Contact Form
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Drawer Toggle
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('open');
    });

    // Close mobile menu when a nav link is clicked
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active Navigation Link Highlighting
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Back to Top Button
  const backToTopBtn = document.querySelector('.back-to-top-btn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // BibTeX Drawer Toggle & Clipboard Copy
  window.toggleBibtex = function(id) {
    const drawer = document.getElementById(id);
    if (drawer) {
      drawer.classList.toggle('active');
    }
  };

  window.copyBibtex = function(id, btnElement) {
    const drawer = document.getElementById(id);
    if (!drawer) return;
    const textToCopy = drawer.innerText.trim();

    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalText = btnElement.innerHTML;
      btnElement.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        Copied!
      `;
      btnElement.style.background = '#10b981';
      btnElement.style.color = '#ffffff';

      setTimeout(() => {
        btnElement.innerHTML = originalText;
        btnElement.style.background = '';
        btnElement.style.color = '';
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy BibTeX: ', err);
    });
  };

  // Contact Form Submission Handler (Mailto generator & validation)
  const contactForm = document.getElementById('academic-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const category = document.getElementById('sender-category').value;
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
      }

      const emailSubject = encodeURIComponent(`[${category}] ${subject} - ${name}`);
      const emailBody = encodeURIComponent(
        `Dear Dr. Nalin Kumar Sharma,\n\n` +
        `${message}\n\n` +
        `Best regards,\n` +
        `${name}\n` +
        `Email: ${email}\n` +
        `Category: ${category}\n`
      );

      // Trigger mailto link
      window.location.href = `mailto:nalin.sharma@iitjammu.ac.in?cc=er.nalinsharma@gmail.com&subject=${emailSubject}&body=${emailBody}`;

      const feedback = document.getElementById('form-feedback');
      if (feedback) {
        feedback.style.display = 'block';
        feedback.innerHTML = `<strong>Thank you, ${name}!</strong> Your default mail client has opened to send your inquiry directly to Dr. Nalin Kumar Sharma (nalin.sharma@iitjammu.ac.in).`;
      }
    });
  }
});
