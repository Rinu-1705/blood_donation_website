const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.main-nav');
const toast = document.getElementById('toast');
const yearEl = document.getElementById('year');

function setYear() {
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toast._timeout);
  toast._timeout = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

function closeNav() {
  navMenu.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}

function openNav() {
  navMenu.classList.add('open');
  navToggle.setAttribute('aria-expanded', 'true');
}

navToggle?.addEventListener('click', () => {
  const isOpen = navMenu.classList.contains('open');
  if (isOpen) closeNav();
  else openNav();
});

// Close navigation when selecting a link on mobile
navMenu?.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  if (window.innerWidth < 780) {
    closeNav();
  }
});

// Smooth-scrolling polyfill for older browsers (optionally)
if ('scrollBehavior' in document.documentElement.style === false) {
  // fallback: let the browser do it
}

// Fake location search for demonstration
const centers = [
  {
    name: 'Community Health Center',
    address: '88 Maple Ave, Springdale',
    hours: '10AM – 4PM',
    bookingLink: '#register',
  },
  {
    name: 'Downtown Donor Drive',
    address: '112 Oak Street',
    hours: '9AM – 2PM',
    bookingLink: '#register',
  },
  {
    name: 'Eastside Blood Bank',
    address: '250 Elm Rd',
    hours: '8AM – 6PM',
    bookingLink: '#register',
  },
];

const locationForm = document.getElementById('location-form');
const locationResults = document.getElementById('location-results');

if (locationForm) {
  locationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.getElementById('location');
    const query = input?.value?.trim();

    if (!query) {
      showToast('Please enter a city or ZIP code.');
      return;
    }

    // Simulate search results
    if (!locationResults) return;
    locationResults.innerHTML = '';

    const heading = document.createElement('p');
    heading.textContent = `Showing nearby centers for "${query}"`;
    heading.style.fontWeight = '600';
    heading.style.marginBottom = '10px';
    locationResults.appendChild(heading);

    centers.forEach((center) => {
      const card = document.createElement('div');
      card.className = 'location-card';

      const title = document.createElement('h4');
      title.textContent = center.name;
      card.appendChild(title);

      const address = document.createElement('p');
      address.textContent = center.address;
      card.appendChild(address);

      const hours = document.createElement('p');
      hours.textContent = `Hours: ${center.hours}`;
      card.appendChild(hours);

      const link = document.createElement('a');
      link.href = center.bookingLink;
      link.textContent = 'Book a time';
      card.appendChild(link);

      locationResults.appendChild(card);
    });

    showToast('Search complete. Tap a location to book.');
  });
}

// Register form submission
const donorForm = document.getElementById('donor-form');

if (donorForm) {
  donorForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(donorForm);
    const name = formData.get('fullName');
    const appointment = formData.get('appointment');

    if (!name || !appointment) {
      showToast('Please complete all required fields.');
      return;
    }

    // Simulate booking flow
    showToast(`Thanks ${name}! Your appointment is booked.`);
    donorForm.reset();
  });
}

// Close mobile nav on escape
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeNav();
  }
});

setYear();
