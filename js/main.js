// main.js — small UI helpers for the landing page
(function () {
  'use strict';

  // Cached DOM references
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  const contactForm = document.getElementById('contact-form');
  const ctaTop = document.getElementById('cta-top');
  const formMsg = document.getElementById('form-msg');

  // Initialize event listeners when DOM is ready
  function init() {
    if (navToggle) navToggle.addEventListener('click', toggleNav);
    if (contactForm) contactForm.addEventListener('submit', handleContactSubmit);
    if (ctaTop) ctaTop.addEventListener('click', scrollToContact);
  }

  // Toggle the mobile nav visibility
  function toggleNav() {
    if (!nav) return;
    const isOpen = nav.style.display === 'flex';
    if (isOpen) {
      nav.style.display = 'none';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
    }
  }

  // Basic email validation helper
  function isValidEmail(email) {
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  }

  // Show a short message in the form area (accessible)
  function showFormMessage(message, color = 'green') {
    if (!formMsg) return;
    formMsg.textContent = message;
    formMsg.style.color = color;
  }

  // Handle contact form submission (client-side only)
  function handleContactSubmit(event) {
    event.preventDefault();
    const name = (document.getElementById('name') || {}).value || '';
    const email = (document.getElementById('email') || {}).value || '';
    const message = (document.getElementById('message') || {}).value || '';

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      showFormMessage('Please fill all fields.', 'crimson');
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      showFormMessage('Please enter a valid email.', 'crimson');
      return;
    }

    // In a real app we'd POST to an API here. For the assignment we simulate success.
    showFormMessage('Thanks — we received your message.');
    contactForm.reset();
  }

  // Smooth-scroll helper for CTA
  function scrollToContact(e) {
    if (e && e.preventDefault) e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
  }

  // Start once DOM is loaded
  document.addEventListener('DOMContentLoaded', init);
}());
