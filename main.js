/* ==========================================================================
   ScholarFinder Data Layer
   Replace the objects below with real scholarship data when ready.
   ========================================================================== */
const SCHOLARSHIPS = [
  {
    id: 'ums-scholarship',
    name: 'UMS Scholarship',
    provider: 'Universiti Malaysia Sabah',
    level: 'Undergraduate',
    field: 'Science & Mathematics',
    award: 'Full tuition fee waiver + RM600/month living allowance',
    description:
      'Offered to high-achieving Malaysian students enrolling in full-time undergraduate programmes at Universiti Malaysia Sabah who demonstrate strong academic merit and active co-curricular involvement.',
    eligibility: [
      'Malaysian citizen aged 21 years and below upon application',
      'Minimum CGPA of 3.50 in STPM, Matriculation, or Foundation',
      'Active participation in co-curricular or community leadership activities',
      'Not currently receiving any other financial aid or scholarship'
    ],
    deadline: '2027-02-28',
    link: 'https://www.ums.edu.my/'
  },
  {
    id: 'mara-scholarship',
    name: 'MARA Scholarship',
    provider: 'Majlis Amanah Rakyat (MARA)',
    level: 'Undergraduate',
    field: 'Engineering & Technology',
    award: 'Tuition fees, living allowance, and flight ticket (if applicable)',
    description:
      'A convertible study loan and scholarship programme supporting talented Bumiputera students pursuing strategic fields such as engineering, technology, and professional studies at local and overseas institutions.',
    eligibility: [
      'Malaysian Bumiputera citizen with strong academic standing',
      'Minimum 6A in SPM or CGPA 3.50 at pre-university level',
      'Household income within MARA priority bands',
      'Passed the MARA online assessment and interview'
    ],
    deadline: '2027-01-25',
    link: 'https://www.mara.gov.my/'
  },
  {
    id: 'jpa-scholarship',
    name: 'JPA Scholarship',
    provider: 'Jabatan Perkhidmatan Awam',
    level: 'Pre-University / Foundation',
    field: 'All Fields',
    award: 'Full sponsorship covering tuition, books, and monthly stipend',
    description:
      'The Public Service Department (JPA) sponsors outstanding Malaysian students to pursue pre-university and degree programmes locally and internationally across critical national development fields.',
    eligibility: [
      'Malaysian citizen in good physical and mental health',
      'Minimum 9A+ in SPM (for PIDN / Program Penajaan Nasional)',
      'Strong leadership potential and communication skills',
      'Willing to serve in Malaysia upon graduation if bonded'
    ],
    deadline: '2027-03-15',
    link: 'https://esilav2.jpa.gov.my/'
  },
  {
    id: 'petronas-esp',
    name: 'PETRONAS Education Sponsorship',
    provider: 'PETRONAS',
    level: 'Undergraduate',
    field: 'Engineering & Technology',
    award: 'Full tuition, laptop grant, living allowance, and internship pathway',
    description:
      'Supports exceptional students in engineering, geosciences, computer science, and related disciplines, preparing future leaders for the energy and technology sectors.',
    eligibility: [
      'Malaysian citizen with outstanding SPM or pre-university results',
      'Minimum CGPA of 3.50 or equivalent',
      'Demonstrated leadership in school or community programmes',
      'Strong command of English and Bahasa Melayu'
    ],
    deadline: '2027-04-10',
    link: 'https://educationsponsorship.petronas.com.my/'
  },
  {
    id: 'yayasan-khazanah',
    name: 'Khazanah Global Scholarship',
    provider: 'Yayasan Khazanah',
    level: 'Postgraduate',
    field: 'Business & Economics',
    award: 'Full tuition fees, living expenses, and annual return flights',
    description:
      'A prestigious award aimed at nurturing high-calibre Malaysians to pursue postgraduate studies at top-ranked universities worldwide.',
    eligibility: [
      'Malaysian citizen with a strong academic record (First Class or CGPA 3.70+)',
      'Offer of admission from a recognised top global university',
      'Clear leadership track record and passion for nation-building',
      'Proficiency in written and spoken English'
    ],
    deadline: '2026-12-01',
    link: 'https://www.yayasankhazanah.com.my/'
  },
  {
    id: 'moe-mybrain',
    name: 'MyBrain Postgraduate Award',
    provider: 'Ministry of Higher Education',
    level: 'Postgraduate',
    field: 'Computer Science & IT',
    award: 'Up to RM24,000 tuition assistance for Master’s or PhD',
    description:
      'An initiative supporting Malaysians pursuing postgraduate research in STEM, AI, digital technology, and innovation to build a knowledge-based economy.',
    eligibility: [
      'Malaysian citizen enrolled full-time or part-time in a local university',
      'Minimum CGPA of 3.00 at undergraduate level',
      'No existing full scholarship from other government agencies',
      'Research proposal aligned with national priority areas'
    ],
    deadline: '2027-01-05',
    link: 'https://biasiswa.mohe.gov.my/'
  }
];

/* ==========================================================================
   Application State & Storage Keys
   ========================================================================== */
const STORAGE_KEY_SAVED = 'scholarfinder_saved_ids';
const STORAGE_KEY_USER = 'scholarfinder_user_email';
let lastViewBeforeDetails = 'search';

/* ==========================================================================
   Utility Functions
   ========================================================================== */

/**
 * Loads bookmarked scholarship IDs from localStorage.
 */
function getSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SAVED);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return [];
  }
}

/**
 * Persists bookmarked scholarship IDs to localStorage and updates the nav badge.
 */
function setSavedIds(ids) {
  localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(ids));
  updateSavedBadge();
}

/**
 * Toggles a scholarship bookmark in localStorage.
 */
function toggleSaveScholarship(id) {
  const saved = getSavedIds();
  const index = saved.indexOf(id);
  let isNowSaved = false;

  if (index === -1) {
    saved.push(id);
    isNowSaved = true;
    showToast('Scholarship saved to your favourites.');
  } else {
    saved.splice(index, 1);
    isNowSaved = false;
    showToast('Removed from saved scholarships.');
  }

  setSavedIds(saved);
  return isNowSaved;
}

/**
 * Updates the count badge on the "Saved" navigation link.
 */
function updateSavedBadge() {
  const badge = document.getElementById('savedCountBadge');
  if (!badge) return;
  const count = getSavedIds().length;
  badge.textContent = count;
  badge.hidden = count === 0;
}

/**
 * Calculates days remaining until a deadline and returns a display label and CSS status class.
 */
function getDeadlineInfo(deadlineStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(deadlineStr + 'T00:00:00');
  const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { label: 'Closed', status: 'closed', days: diffDays };
  }
  if (diffDays === 0) {
    return { label: 'Closes today', status: 'urgent', days: 0 };
  }
  if (diffDays <= 30) {
    return { label: `${diffDays} days left`, status: 'urgent', days: diffDays };
  }
  return { label: `${diffDays} days left`, status: 'open', days: diffDays };
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into a readable Malaysian date format.
 */
function formatDate(deadlineStr) {
  const date = new Date(deadlineStr + 'T00:00:00');
  return date.toLocaleDateString('en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

/**
 * Displays a brief floating toast notification.
 */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

/* ==========================================================================
   Navigation & View Switching
   ========================================================================== */

/**
 * Switches between the 7 SPA views, updates the active nav link, and closes the mobile menu.
 */
function switchView(viewName) {
  const views = document.querySelectorAll('.view');
  views.forEach((section) => {
    const isTarget = section.id === `view-${viewName}`;
    section.classList.toggle('active', isTarget);
    section.hidden = !isTarget;
  });

  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    const target = link.getAttribute('data-view');
    const isActive = target === viewName || (viewName === 'details' && target === lastViewBeforeDetails);
    link.classList.toggle('active', isActive);
  });

  // Close mobile hamburger menu if open
  const navContainer = document.getElementById('navLinks');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  if (navContainer && navContainer.classList.contains('open')) {
    navContainer.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  // Refresh dynamic views when visited
  if (viewName === 'saved') {
    renderSavedScholarships();
  } else if (viewName === 'search') {
    applySearchAndFilters();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================================================
   Rendering Functions
   ========================================================================== */

/**
 * Builds the HTML markup for a single scholarship card.
 */
function createScholarshipCardHTML(item) {
  const deadlineInfo = getDeadlineInfo(item.deadline);
  const badgeClass =
    deadlineInfo.status === 'closed'
      ? 'deadline-badge closed'
      : deadlineInfo.status === 'urgent'
        ? 'deadline-badge urgent'
        : 'deadline-badge';

  return `
    <article class="scholarship-card">
      <div class="card-image-placeholder">
        <span class="placeholder-tag">${item.level}</span>
        <span class="${badgeClass}">${deadlineInfo.label}</span>
      </div>
      <div class="scholarship-card-body">
        <h3>${item.name}</h3>
        <p class="card-provider">${item.provider}</p>
        <div class="card-meta-list">
          <span class="meta-pill">${item.field}</span>
        </div>
        <div class="scholarship-card-footer">
          <span class="card-deadline-text">Due: ${formatDate(item.deadline)}</span>
          <button type="button" class="btn btn-outline view-details-btn" data-id="${item.id}">
            View Details
          </button>
        </div>
      </div>
    </article>
  `;
}

/**
 * Renders the 3 Popular Scholarships on the Home view.
 */
function renderPopularScholarships() {
  const grid = document.getElementById('popularScholarshipsGrid');
  if (!grid) return;
  const popularIds = ['ums-scholarship', 'mara-scholarship', 'jpa-scholarship'];
  const items = SCHOLARSHIPS.filter((s) => popularIds.includes(s.id));
  grid.innerHTML = items.map(createScholarshipCardHTML).join('');
}

/**
 * Populates the Level, Field, and Provider dropdown filters from the scholarship dataset.
 */
function populateFilterDropdowns() {
  const levelSelect = document.getElementById('filterLevel');
  const fieldSelect = document.getElementById('filterField');
  const providerSelect = document.getElementById('filterProvider');

  const levels = [...new Set(SCHOLARSHIPS.map((s) => s.level))].sort();
  const fields = [...new Set(SCHOLARSHIPS.map((s) => s.field))].sort();
  const providers = [...new Set(SCHOLARSHIPS.map((s) => s.provider))].sort();

  levels.forEach((val) => {
    levelSelect.insertAdjacentHTML('beforeend', `<option value="${val}">${val}</option>`);
  });
  fields.forEach((val) => {
    fieldSelect.insertAdjacentHTML('beforeend', `<option value="${val}">${val}</option>`);
  });
  providers.forEach((val) => {
    providerSelect.insertAdjacentHTML('beforeend', `<option value="${val}">${val}</option>`);
  });
}

/**
 * Filters SCHOLARSHIPS based on the search query and 4 dropdown filters, then renders results.
 */
function applySearchAndFilters() {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  const level = document.getElementById('filterLevel').value;
  const field = document.getElementById('filterField').value;
  const provider = document.getElementById('filterProvider').value;
  const deadlineFilter = document.getElementById('filterDeadline').value;

  const filtered = SCHOLARSHIPS.filter((item) => {
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.provider.toLowerCase().includes(query) ||
      item.field.toLowerCase().includes(query) ||
      item.level.toLowerCase().includes(query);

    const matchesLevel = !level || item.level === level;
    const matchesField = !field || item.field === field;
    const matchesProvider = !provider || item.provider === provider;

    let matchesDeadline = true;
    const { days } = getDeadlineInfo(item.deadline);
    if (deadlineFilter === 'open') matchesDeadline = days >= 0;
    else if (deadlineFilter === '30') matchesDeadline = days >= 0 && days <= 30;
    else if (deadlineFilter === '60') matchesDeadline = days >= 0 && days <= 60;
    else if (deadlineFilter === 'closed') matchesDeadline = days < 0;

    return matchesQuery && matchesLevel && matchesField && matchesProvider && matchesDeadline;
  });

  const grid = document.getElementById('searchResultsGrid');
  const countEl = document.getElementById('searchResultCount');

  countEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'scholarship' : 'scholarships'}`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="card empty-state" style="grid-column: 1 / -1;">
        <h3>No matching scholarships found</h3>
        <p class="text-muted">Try adjusting your search keywords or clearing one of the filters.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(createScholarshipCardHTML).join('');
}

/**
 * Renders the full Scholarship Details view for a selected scholarship ID.
 */
function openScholarshipDetails(id, fromView = 'search') {
  const item = SCHOLARSHIPS.find((s) => s.id === id);
  if (!item) return;

  lastViewBeforeDetails = fromView;
  const deadlineInfo = getDeadlineInfo(item.deadline);
  const isSaved = getSavedIds().includes(item.id);
  const container = document.getElementById('detailsContent');

  container.innerHTML = `
    <div class="details-cover">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
      <strong>${item.level} · ${deadlineInfo.label}</strong>
    </div>
    <div class="details-body">
      <div class="details-header">
        <h1 id="detailsTitle">${item.name}</h1>
        <p class="details-provider">${item.provider}</p>
      </div>

      <div class="info-tiles">
        <div class="info-tile">
          <span class="info-tile-label">Deadline</span>
          <span class="info-tile-value">${formatDate(item.deadline)} (${deadlineInfo.label})</span>
        </div>
        <div class="info-tile">
          <span class="info-tile-label">Award</span>
          <span class="info-tile-value">${item.award}</span>
        </div>
        <div class="info-tile">
          <span class="info-tile-label">Study Level</span>
          <span class="info-tile-value">${item.level}</span>
        </div>
      </div>

      <div class="details-section">
        <h2>About This Scholarship</h2>
        <p>${item.description}</p>
      </div>

      <div class="details-section">
        <h2>Eligibility</h2>
        <ul class="checklist">
          ${item.eligibility
            .map(
              (rule) => `
              <li>
                <span class="checklist-icon" aria-hidden="true">&#10003;</span>
                <span>${rule}</span>
              </li>
            `
            )
            .join('')}
        </ul>
      </div>

      <div class="details-actions">
        <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">
          Apply Now
        </a>
        <button type="button" class="btn btn-secondary btn-lg" id="detailSaveBtn" data-id="${item.id}">
          ${isSaved ? 'Saved ✓' : 'Save Scholarship'}
        </button>
      </div>
    </div>
  `;

  const saveBtn = document.getElementById('detailSaveBtn');
  saveBtn.addEventListener('click', () => {
    const nowSaved = toggleSaveScholarship(item.id);
    saveBtn.textContent = nowSaved ? 'Saved ✓' : 'Save Scholarship';
  });

  switchView('details');
}

/**
 * Renders the user's saved scholarships from localStorage, or an empty state if none exist.
 */
function renderSavedScholarships() {
  const container = document.getElementById('savedScholarshipsContainer');
  if (!container) return;

  const savedIds = getSavedIds();
  const savedItems = SCHOLARSHIPS.filter((s) => savedIds.includes(s.id));

  if (savedItems.length === 0) {
    container.innerHTML = `
      <div class="card empty-state">
        <div class="empty-icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <h3>No saved scholarships yet</h3>
        <p class="text-muted">Browse our scholarship catalogue and click "Save Scholarship" to bookmark opportunities here.</p>
        <button type="button" class="btn btn-primary" data-view="search">Explore Scholarships</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="grid-3">${savedItems.map(createScholarshipCardHTML).join('')}</div>`;
}

/* ==========================================================================
   // AI MATCHER (Function Stub)
   To be implemented later with weighted scoring / AI ranking logic.
   ========================================================================== */
/**
 * Accepts the 5 student profile inputs from the AI Matcher form and will
 * later return an array of ranked scholarship matches.
 */
function runAiMatcher(cgpa, studyLevel, fieldOfStudy, state, incomeBand) {
  // TODO: Implement actual AI matching & ranking algorithm here.
  console.log('AI Matcher inputs received:', {
    cgpa,
    studyLevel,
    fieldOfStudy,
    state,
    incomeBand
  });
  return [];
}

/* ==========================================================================
   Event Listeners & Initialisation
   ========================================================================== */

/**
 * Updates the Login button text in the navbar based on simulated login state.
 */
function updateAuthUI() {
  const loginBtn = document.getElementById('navLoginBtn');
  if (!loginBtn) return;
  const userEmail = localStorage.getItem(STORAGE_KEY_USER);
  if (userEmail) {
    loginBtn.textContent = 'Account';
    loginBtn.setAttribute('title', `Logged in as ${userEmail}`);
  } else {
    loginBtn.textContent = 'Log In';
    loginBtn.removeAttribute('title');
  }
}

/**
 * Wires up all navigation, search, filter, matcher, provider, and login events.
 */
function initApp() {
  populateFilterDropdowns();
  renderPopularScholarships();
  updateSavedBadge();
  updateAuthUI();

  // Global delegated click handler for view navigation and "View Details" buttons
  document.addEventListener('click', (e) => {
    const viewTrigger = e.target.closest('[data-view]');
    if (viewTrigger) {
      e.preventDefault();
      const targetView = viewTrigger.getAttribute('data-view');
      switchView(targetView);
      return;
    }

    const detailsBtn = e.target.closest('.view-details-btn');
    if (detailsBtn) {
      const id = detailsBtn.getAttribute('data-id');
      const currentActive = document.querySelector('.view.active');
      const fromView = currentActive ? currentActive.id.replace('view-', '') : 'search';
      openScholarshipDetails(id, fromView);
    }
  });

  // Back to Search button in Details view
  document.getElementById('backToSearchBtn').addEventListener('click', () => {
    switchView(lastViewBeforeDetails === 'saved' ? 'saved' : 'search');
  });

  // Mobile hamburger toggle
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  hamburgerBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Home search form jumps directly to Search view with query applied
  document.getElementById('homeSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const query = document.getElementById('homeSearchInput').value;
    document.getElementById('searchInput').value = query;
    switchView('search');
  });

  // Search view form & live dropdown filters
  document.getElementById('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    applySearchAndFilters();
  });

  document.getElementById('searchInput').addEventListener('input', applySearchAndFilters);
  ['filterLevel', 'filterField', 'filterProvider', 'filterDeadline'].forEach((id) => {
    document.getElementById(id).addEventListener('change', applySearchAndFilters);
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    document.getElementById('filterLevel').value = '';
    document.getElementById('filterField').value = '';
    document.getElementById('filterProvider').value = '';
    document.getElementById('filterDeadline').value = '';
    applySearchAndFilters();
  });

  // AI Matcher form handler (calls the stub function)
  document.getElementById('matcherForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const cgpa = parseFloat(document.getElementById('matcherCgpa').value);
    const studyLevel = document.getElementById('matcherLevel').value;
    const fieldOfStudy = document.getElementById('matcherField').value;
    const state = document.getElementById('matcherState').value;
    const incomeBand = document.getElementById('matcherIncome').value;

    const resultsContainer = document.getElementById('matcherResultsContent');
    if (isNaN(cgpa) || !studyLevel || !fieldOfStudy || !state || !incomeBand) {
      showToast('Please complete all fields to run the matcher.');
      return;
    }

    // Call the AI Matcher stub
    runAiMatcher(cgpa, studyLevel, fieldOfStudy, state, incomeBand);

    resultsContainer.innerHTML = `
      <div class="empty-icon" aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
        </svg>
      </div>
      <h3>AI Matching Coming Soon</h3>
      <p class="text-muted">Your profile (CGPA <strong>${cgpa.toFixed(2)}</strong>, <strong>${studyLevel}</strong>, <strong>${fieldOfStudy}</strong>, <strong>${state}</strong>, <strong>${incomeBand}</strong>) has been received. Ranked matching logic will be connected here.</p>
    `;
  });

  // Provider Submission form validation & success state
  document.getElementById('providerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const orgName = document.getElementById('orgName').value.trim();
    const contactEmail = document.getElementById('contactEmail').value.trim();
    const title = document.getElementById('scholarshipTitle').value.trim();
    const deadline = document.getElementById('applicationDeadline').value;
    const description = document.getElementById('scholarshipDescription').value.trim();

    const errorBanner = document.getElementById('providerErrorBanner');
    const successBanner = document.getElementById('providerSuccessBanner');

    errorBanner.hidden = true;
    successBanner.hidden = true;

    if (!orgName || !contactEmail || !title || !deadline || !description) {
      errorBanner.textContent = 'Please fill in all required fields marked with *.';
      errorBanner.hidden = false;
      return;
    }

    if (!contactEmail.includes('@')) {
      errorBanner.textContent = 'Please enter a valid contact email address.';
      errorBanner.hidden = false;
      return;
    }

    successBanner.hidden = false;
    e.target.reset();
    showToast('Submission sent for review.');
  });

  // Simulated Login form
  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const alertBox = document.getElementById('loginAlert');

    if (!email || !password) {
      alertBox.textContent = 'Please enter both your email address and password.';
      alertBox.hidden = false;
      return;
    }

    alertBox.hidden = true;
    localStorage.setItem(STORAGE_KEY_USER, email);
    updateAuthUI();
    showToast(`Welcome back, ${email}!`);
    e.target.reset();
    switchView('home');
  });

  // Simulated Sign Up link
  document.getElementById('signupLink').addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Sign up is simulated in this demo. Enter any email and password to log in.');
  });
}

document.addEventListener('DOMContentLoaded', initApp);
