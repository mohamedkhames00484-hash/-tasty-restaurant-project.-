// Mobile navigation: open and close the menu on small screens.
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('show');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });
}

// Highlight the current page in the shared navigation.
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.dataset.page === currentPage) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});

// Menu category filter.
const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const selected = button.dataset.filter;
    menuCards.forEach(card => {
      card.hidden = selected !== 'all' && card.dataset.category !== selected;
    });
  });
});

// FAQ accordion: each question toggles its own answer.
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const item = question.closest('.faq-item');
    item.classList.toggle('open');
    question.querySelector('span').textContent = item.classList.contains('open') ? '−' : '+';
  });
});

// Shared email validator used by the forms.
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
function showError(id, message) {
  const element = document.getElementById(id);
  if (element) element.textContent = message;
}
function clearErrors(ids) {
  ids.forEach(id => showError(id, ''));
}

// Booking form validation.
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  const fields = ['name', 'email', 'date', 'time', 'guests'];
  bookingForm.addEventListener('submit', event => {
    event.preventDefault();
    clearErrors(['nameError', 'emailError', 'dateError', 'timeError', 'guestsError']);
    document.getElementById('formSuccess').style.display = 'none';
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    let valid = true;
    if (!name) { showError('nameError', 'Please enter your name.'); valid = false; }
    if (!email) { showError('emailError', 'Please enter your email.'); valid = false; }
    else if (!isValidEmail(email)) { showError('emailError', 'Please enter a valid email address.'); valid = false; }
    if (!date) { showError('dateError', 'Please choose a date.'); valid = false; }
    else if (new Date(date + 'T00:00:00') < new Date(new Date().toDateString())) { showError('dateError', 'Please choose today or a future date.'); valid = false; }
    if (!time) { showError('timeError', 'Please choose a preferred time.'); valid = false; }
    if (!guests) { showError('guestsError', 'Please select the number of guests.'); valid = false; }
    if (valid) document.getElementById('formSuccess').style.display = 'block';
  });
}

// Contact form validation.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    clearErrors(['contactNameError', 'contactEmailError', 'messageError']);
    document.getElementById('contactSuccess').style.display = 'none';
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('message').value.trim();
    let valid = true;
    if (!name) { showError('contactNameError', 'Please enter your name.'); valid = false; }
    if (!email) { showError('contactEmailError', 'Please enter your email.'); valid = false; }
    else if (!isValidEmail(email)) { showError('contactEmailError', 'Please enter a valid email address.'); valid = false; }
    if (!message) { showError('messageError', 'Please write a message.'); valid = false; }
    if (valid) document.getElementById('contactSuccess').style.display = 'block';
  });
}
