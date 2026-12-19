// Verified Malaysian scholarship data
const scholarships = [
  {
    "id": 1,
    "name": "Biasiswa Jabatan Perkhidmatan Awam (JPA)",
    "provider": "Public Service Department (JPA)",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Any"
    ],
    "fieldText": "Various fields, depending on sponsorship programme.",
    "eligibility": "Malaysian citizens who meet the academic and programme-specific requirements.",
    "deadline": "Varies by programme and application intake.",
    "deadlineDate": null,
    "link": "https://penajaan.jpa.gov.my/index.php/program-pelajar",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 2,
    "name": "MARA Education Sponsorship",
    "provider": "Majlis Amanah Rakyat (MARA)",
    "levels": [
      "Diploma",
      "Undergraduate",
      "Postgraduate"
    ],
    "levelText": "Diploma / Undergraduate / Postgraduate",
    "fields": [
      "Any"
    ],
    "fieldText": "Various approved fields of study.",
    "eligibility": "Eligible Bumiputera students who meet MARA's academic and sponsorship requirements.",
    "deadline": "Depends on the sponsorship programme.",
    "deadlineDate": null,
    "link": "https://www.mara.gov.my",
    "bumiputeraOnly": true,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 3,
    "name": "Bank Negara Malaysia Scholarship (Kijang Scholarship)",
    "provider": "Bank Negara Malaysia (BNM)",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Economics",
      "Accounting",
      "Finance",
      "Law",
      "Data Science"
    ],
    "fieldText": "Economics, Accounting, Finance, Law, Data Science and related disciplines.",
    "eligibility": "Malaysian citizens with excellent academic results, leadership qualities and extracurricular achievements. Specific academic requirements apply.",
    "deadline": "Annual application period; check the official portal.",
    "deadlineDate": null,
    "link": "https://www.bnm.gov.my/scholarships",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 4,
    "name": "Biasiswa Kerajaan Negeri Sabah (BKNS)",
    "provider": "Sabah State Government",
    "levels": [
      "Diploma",
      "Undergraduate",
      "Postgraduate"
    ],
    "levelText": "Diploma / Undergraduate / Postgraduate",
    "fields": [
      "Any"
    ],
    "fieldText": "Various approved fields.",
    "eligibility": "Malaysian citizens with at least one parent who is a Malaysian citizen originating from and residing in Sabah; additional academic requirements apply.",
    "deadline": "Varies by application series.",
    "deadlineDate": null,
    "link": "https://ptps.sabah.gov.my/",
    "bumiputeraOnly": false,
    "sabahOnly": true,
    "incomeConsidered": false
  },
  {
    "id": 5,
    "name": "Yayasan Sabah Higher Education Scholarship",
    "provider": "Yayasan Sabah Group",
    "levels": [
      "Certificate",
      "Diploma",
      "Undergraduate",
      "Postgraduate",
      "Master's",
      "PhD"
    ],
    "levelText": "Certificate / Diploma / Undergraduate / Master's / PhD",
    "fields": [
      "Any"
    ],
    "fieldText": "Various fields of study.",
    "eligibility": "Eligible students who fulfil Yayasan Sabah's sponsorship and academic requirements.",
    "deadline": "Varies by intake.",
    "deadlineDate": null,
    "link": "https://ptps.sabah.gov.my/landing/scholarship.php",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 6,
    "name": "PETRONAS Education Sponsorship Programme",
    "provider": "PETRONAS",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Engineering",
      "Science",
      "Technology"
    ],
    "fieldText": "Engineering, Science, Technology and other approved disciplines.",
    "eligibility": "Malaysian students who meet PETRONAS academic, leadership and programme requirements.",
    "deadline": "Announced during the annual application period.",
    "deadlineDate": null,
    "link": "https://www.petronas.com/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 7,
    "name": "Yayasan Khazanah Scholarship",
    "provider": "Yayasan Khazanah",
    "levels": [
      "Undergraduate",
      "Postgraduate"
    ],
    "levelText": "Undergraduate / Postgraduate",
    "fields": [
      "Any"
    ],
    "fieldText": "Various approved disciplines.",
    "eligibility": "High-achieving students with strong academic performance and leadership potential.",
    "deadline": "Depends on scholarship programme and intake.",
    "deadlineDate": null,
    "link": "https://www.yayasankhazanah.org.my/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 8,
    "name": "Yayasan Tenaga Nasional Scholarship",
    "provider": "Yayasan Tenaga Nasional (YTN)",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Engineering",
      "Technology",
      "Business"
    ],
    "fieldText": "Engineering, Technology, Business and other approved fields.",
    "eligibility": "Malaysian students who fulfil the academic and sponsorship criteria.",
    "deadline": "Check the official application announcement.",
    "deadlineDate": null,
    "link": "https://www.yayasantnb.com.my/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 9,
    "name": "Yayasan Telekom Malaysia Scholarship",
    "provider": "Yayasan Telekom Malaysia (YTM)",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Information Technology",
      "Engineering",
      "Business"
    ],
    "fieldText": "Information Technology, Engineering, Business and other approved fields.",
    "eligibility": "Eligible Malaysian students who meet the academic and programme-specific requirements.",
    "deadline": "Varies by intake.",
    "deadlineDate": null,
    "link": "https://www.tm.com.my/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 10,
    "name": "Hong Leong Foundation Scholarship",
    "provider": "Hong Leong Foundation",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Any"
    ],
    "fieldText": "Various disciplines, subject to the scholarship terms.",
    "eligibility": "Malaysian students who meet the foundation's academic and financial requirements.",
    "deadline": "Check the official scholarship announcement.",
    "deadlineDate": null,
    "link": "https://www.hongleongcsr.org/index.php/hong-leong-foundation/education/scholarships/undergraduate-scholarship",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": true
  },
  {
    "id": 11,
    "name": "Maybank Group Scholarship Programme",
    "provider": "Maybank Foundation",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Banking",
      "Finance",
      "Business"
    ],
    "fieldText": "Banking, Finance, Business and future-ready disciplines.",
    "eligibility": "Malaysian students with strong academic performance, extracurricular involvement and leadership qualities. Specific university and household income criteria apply.",
    "deadline": "Depends on the annual intake.",
    "deadlineDate": null,
    "link": "https://maybankfoundation.com/what-we-do/our-pillars/education/maybank-groups-scholarship-programme/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": true
  },
  {
    "id": 12,
    "name": "ASEAN-Maybank Scholarship",
    "provider": "Maybank Foundation and ASEAN Secretariat",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Accounting",
      "Business",
      "Finance",
      "Data Science",
      "Information Technology"
    ],
    "fieldText": "Accounting, Business, Finance, Data Science, Information Technology and other approved disciplines.",
    "eligibility": "ASEAN nationals who meet the academic requirements and are accepted into an eligible ASEAN University Network institution outside their home country.",
    "deadline": "Annual application period; check the official announcement.",
    "deadlineDate": null,
    "link": "https://maybankfoundation.com/what-we-do/our-pillars/education/asean-maybank-scholarship/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 13,
    "name": "CIMB ASEAN Scholarship",
    "provider": "CIMB Group",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Business",
      "Finance",
      "Technology"
    ],
    "fieldText": "Business, Finance, Technology and other approved disciplines.",
    "eligibility": "Malaysian citizens for local studies; Malaysian and other ASEAN citizens may apply for eligible overseas studies. Academic and selection requirements apply.",
    "deadline": "Next application period announced by CIMB. The official page currently lists April 2027.",
    "deadlineDate": "2027-04",
    "link": "https://www.cimb.com/en/careers/i-am/undergraduate/cimb-asean-scholarship.html",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 14,
    "name": "Taylor's University Undergraduate Scholarships",
    "provider": "Taylor's University",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Any"
    ],
    "fieldText": "Various undergraduate programmes offered by Taylor's University.",
    "eligibility": "Students who meet the academic requirements and scholarship-specific conditions.",
    "deadline": "Depends on the university intake and scholarship.",
    "deadlineDate": null,
    "link": "https://university.taylors.edu.my/en/study/scholarships-and-financial-aid/undergraduate-scholarships.html",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 15,
    "name": "Yayasan Sime Darby Scholarship",
    "provider": "Yayasan Sime Darby",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Any",
      "Business",
      "Engineering",
      "Sustainability"
    ],
    "fieldText": "Various approved disciplines, including fields relevant to business, engineering and sustainability.",
    "eligibility": "Malaysian students with good academic performance who meet the scholarship programme requirements.",
    "deadline": "Check the official scholarship announcement.",
    "deadlineDate": null,
    "link": "https://www.yayasansimedarby.com/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  }
];

const STORAGE_KEY = 'scholarfinder_saved_ids';
const VALID_ROUTES = ['home', 'scholarships', 'details', 'ai-matcher', 'saved', 'provider', 'login'];
const MALAYSIA_STATES_AND_TERRITORIES = [
    'Johor',
    'Kedah',
    'Kelantan',
    'Melaka',
    'Negeri Sembilan',
    'Pahang',
    'Penang',
    'Perak',
    'Perlis',
    'Sabah',
    'Sarawak',
    'Selangor',
    'Terengganu',
    'Kuala Lumpur',
    'Labuan',
    'Putrajaya'
];

let currentDetailsId = scholarships[0].id;
let savedIds = loadSavedIds();
let lastMatcherProfile = null;
let matcherTimeoutId = null;

/**
 * Loads saved scholarship IDs from localStorage safely inside try/catch.
 * @returns {number[]} Array of saved scholarship IDs.
 */
function loadSavedIds() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

/**
 * Persists the saved scholarship IDs to localStorage safely inside try/catch.
 */
function persistSavedIds() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch (error) {
        // Ignore storage errors (e.g. private browsing restrictions)
    }
}

/**
 * Updates the saved count badges in both desktop and mobile navigation bars.
 */
function updateSavedBadges() {
    const count = String(savedIds.length);
    const navBadge = document.getElementById('nav-saved-badge');
    const mobileBadge = document.getElementById('mobile-saved-badge');
    if (navBadge) navBadge.textContent = count;
    if (mobileBadge) mobileBadge.textContent = count;
}

/**
 * Toggles the saved state of a scholarship by its ID and re-renders relevant UI.
 * @param {number} id - Scholarship identifier.
 */
function toggleSaveScholarship(id) {
    if (savedIds.includes(id)) {
        savedIds = savedIds.filter((item) => item !== id);
    } else {
        savedIds.push(id);
    }
    persistSavedIds();
    updateSavedBadges();
    renderSearchResults();
    renderSavedView();
    updateDetailsSaveButton();
    if (lastMatcherProfile) {
        renderMatcherResults(matchScholarships(lastMatcherProfile), lastMatcherProfile);
    }
}

/**
 * Creates a reusable scholarship row element for Search Results and Saved views.
 * @param {Object} scholarship - Scholarship data object.
 * @returns {HTMLElement} The constructed article row element.
 */
function createScholarshipRow(scholarship) {
    const row = document.createElement('article');
    row.className = 'card result-row';

    const thumb = document.createElement('div');
    thumb.className = 'result-thumb';
    thumb.setAttribute('aria-hidden', 'true');
    const initials = scholarship.provider
        .replace(/[^A-Za-z0-9\s]/g, '')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');
    thumb.textContent = initials || 'SF';

    const info = document.createElement('div');
    info.className = 'result-info';

    const title = document.createElement('h3');
    title.className = 'result-title';
    title.textContent = scholarship.name;

    const provider = document.createElement('p');
    provider.className = 'result-provider';
    provider.textContent = scholarship.provider;

    const deadline = document.createElement('p');
    deadline.className = 'result-deadline';
    deadline.textContent = `Deadline: ${scholarship.deadline}`;

    info.appendChild(title);
    info.appendChild(provider);
    info.appendChild(deadline);

    const actions = document.createElement('div');
    actions.className = 'result-actions';

    const isSaved = savedIds.includes(scholarship.id);
    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = `btn btn-secondary btn-icon${isSaved ? ' saved' : ''}`;
    saveBtn.setAttribute('aria-label', isSaved ? `Remove ${scholarship.name} from saved` : `Save ${scholarship.name}`);
    saveBtn.setAttribute('aria-pressed', String(isSaved));
    saveBtn.innerHTML = isSaved
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
    saveBtn.addEventListener('click', () => toggleSaveScholarship(scholarship.id));

    const detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.className = 'btn btn-secondary btn-sm';
    detailsBtn.textContent = 'View Details';
    detailsBtn.addEventListener('click', () => openDetails(scholarship.id));

    actions.appendChild(saveBtn);
    actions.appendChild(detailsBtn);

    row.appendChild(thumb);
    row.appendChild(info);
    row.appendChild(actions);

    return row;
}

/**
 * Renders the top 3 Popular Scholarships cards on the Home view.
 */
function renderPopularScholarships() {
    const grid = document.getElementById('popular-scholarships-grid');
    if (!grid) return;

    grid.innerHTML = '';
    scholarships.slice(0, 3).forEach((item) => {
        const card = document.createElement('article');
        card.className = 'card popular-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View details for ${item.name}`);

        const title = document.createElement('h3');
        title.className = 'popular-title';
        title.textContent = item.name;

        const level = document.createElement('p');
        level.className = 'popular-level';
        level.textContent = item.levelText;

        card.appendChild(title);
        card.appendChild(level);

        card.addEventListener('click', () => openDetails(item.id));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openDetails(item.id);
            }
        });

        grid.appendChild(card);
    });
}

/**
 * Filters scholarships based on the search query and dropdown selections,
 * then updates the result count and renders matching rows.
 */
function renderSearchResults() {
    const list = document.getElementById('search-results-list');
    const emptyState = document.getElementById('search-empty-state');
    const countEl = document.getElementById('result-count');
    if (!list || !emptyState || !countEl) return;

    const query = (document.getElementById('search-input').value || '').trim().toLowerCase();
    const level = document.getElementById('filter-level').value;
    const field = document.getElementById('filter-field').value;
    const provider = document.getElementById('filter-provider').value;
    const deadlineFilter = document.getElementById('filter-deadline').value;

    const filtered = scholarships.filter((item) => {
        const matchesQuery = !query
            || item.name.toLowerCase().includes(query)
            || item.provider.toLowerCase().includes(query)
            || item.fieldText.toLowerCase().includes(query)
            || item.levelText.toLowerCase().includes(query)
            || item.eligibility.toLowerCase().includes(query);

        const matchesLevel = !level || (Array.isArray(item.levels) && item.levels.includes(level));
        const matchesField = !field || (Array.isArray(item.fields) && (item.fields.includes(field) || item.fields.includes('Any')));
        const matchesProvider = !provider || item.provider === provider;

        let matchesDeadline = true;
        if (deadlineFilter === 'Check official page') {
            matchesDeadline = !item.deadlineDate;
        } else if (deadlineFilter) {
            matchesDeadline = item.deadlineDate === deadlineFilter;
        }

        return matchesQuery && matchesLevel && matchesField && matchesProvider && matchesDeadline;
    });

    list.innerHTML = '';
    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'result' : 'results'} found`;

    if (filtered.length === 0) {
        emptyState.hidden = false;
    } else {
        emptyState.hidden = true;
        filtered.forEach((item) => list.appendChild(createScholarshipRow(item)));
    }
}

/**
 * Resets the search input and all filter dropdowns, then refreshes the results list.
 */
function clearAllFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('filter-level').value = '';
    document.getElementById('filter-field').value = '';
    document.getElementById('filter-provider').value = '';
    document.getElementById('filter-deadline').value = '';
    renderSearchResults();
}

/**
 * Opens the Details view for a specific scholarship ID.
 * @param {number} id - Scholarship identifier.
 */
function openDetails(id) {
    currentDetailsId = id;
    renderDetailsView(id);
    window.location.hash = '#details';
}

/**
 * Populates the Scholarship Details view with data for the given scholarship ID.
 * @param {number} id - Scholarship identifier.
 */
function renderDetailsView(id) {
    const scholarship = scholarships.find((s) => s.id === id) || scholarships[0];
    currentDetailsId = scholarship.id;

    document.getElementById('details-title').textContent = scholarship.name;
    document.getElementById('details-provider').textContent = `Provider: ${scholarship.provider}`;
    document.getElementById('details-deadline').textContent = scholarship.deadline;
    document.getElementById('details-provider-box').textContent = scholarship.provider;
    document.getElementById('details-level').textContent = scholarship.levelText;
    document.getElementById('details-about').textContent = scholarship.fieldText;

    const eligibilityList = document.getElementById('details-eligibility');
    eligibilityList.innerHTML = '';
    const eligibilityItems = Array.isArray(scholarship.eligibility)
        ? scholarship.eligibility
        : [scholarship.eligibility];
    eligibilityItems.forEach((rule) => {
        const li = document.createElement('li');
        li.textContent = rule;
        eligibilityList.appendChild(li);
    });

    const applyBtn = document.getElementById('details-apply-btn');
    applyBtn.href = scholarship.link;

    updateDetailsSaveButton();
}

/**
 * Updates the text and aria-pressed state of the Save Scholarship button on the Details view.
 */
function updateDetailsSaveButton() {
    const saveBtn = document.getElementById('details-save-btn');
    if (!saveBtn) return;
    const isSaved = savedIds.includes(currentDetailsId);
    saveBtn.textContent = isSaved ? 'Saved' : 'Save Scholarship';
    saveBtn.setAttribute('aria-pressed', String(isSaved));
}

/**
 * Renders the Saved Scholarships view with saved items or the empty state.
 */
function renderSavedView() {
    const list = document.getElementById('saved-list');
    const emptyState = document.getElementById('saved-empty-state');
    if (!list || !emptyState) return;

    const savedItems = scholarships.filter((item) => savedIds.includes(item.id));
    list.innerHTML = '';

    if (savedItems.length === 0) {
        emptyState.hidden = false;
    } else {
        emptyState.hidden = true;
        savedItems.forEach((item) => list.appendChild(createScholarshipRow(item)));
    }
}

/**
 * Shows the active view based on the current URL hash and updates navigation highlight.
 */
function handleRouteChange() {
    const rawHash = window.location.hash.replace('#', '');
    const route = VALID_ROUTES.includes(rawHash) ? rawHash : 'home';

    VALID_ROUTES.forEach((name) => {
        const viewEl = document.getElementById(`view-${name}`);
        if (viewEl) {
            viewEl.hidden = name !== route;
        }
    });

    document.querySelectorAll('[data-route]').forEach((link) => {
        link.classList.toggle('active', link.dataset.route === route);
    });

    if (route === 'details') {
        renderDetailsView(currentDetailsId);
    } else if (route === 'saved') {
        renderSavedView();
    } else if (route === 'scholarships') {
        renderSearchResults();
    }

    // Close mobile menu after navigating
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    if (mobileMenu) mobileMenu.hidden = true;
    if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', 'false');

    window.scrollTo({ top: 0, behavior: 'auto' });
}

/**
 * Initializes all event listeners and performs initial page rendering.
 */
function initApp() {
    populateProviderFilter();
    populateMatcherOptions();
    renderPopularScholarships();
    updateSavedBadges();
    renderSearchResults();
    renderSavedView();
    renderDetailsView(currentDetailsId);

    // Hash routing
    window.addEventListener('hashchange', handleRouteChange);
    handleRouteChange();

    // Mobile menu toggle
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    hamburgerBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.hidden;
        mobileMenu.hidden = !isHidden;
        hamburgerBtn.setAttribute('aria-expanded', String(isHidden));
    });

    // Home search bar submits query to #scholarships
    document.getElementById('home-search-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const homeQuery = document.getElementById('home-search-input').value;
        document.getElementById('search-input').value = homeQuery;
        window.location.hash = '#scholarships';
        renderSearchResults();
    });

    // Search view form and live filters
    document.getElementById('search-page-form').addEventListener('submit', (e) => {
        e.preventDefault();
        renderSearchResults();
    });
    document.getElementById('search-input').addEventListener('input', renderSearchResults);
    document.getElementById('filter-level').addEventListener('change', renderSearchResults);
    document.getElementById('filter-field').addEventListener('change', renderSearchResults);
    document.getElementById('filter-provider').addEventListener('change', renderSearchResults);
    document.getElementById('filter-deadline').addEventListener('change', renderSearchResults);
    document.getElementById('clear-filters-btn').addEventListener('click', clearAllFilters);
    document.getElementById('empty-clear-filters-btn').addEventListener('click', clearAllFilters);

    // Details save button
    document.getElementById('details-save-btn').addEventListener('click', () => {
        toggleSaveScholarship(currentDetailsId);
    });

    // AI Matcher form validation, 800ms simulated analysis & results rendering
    document.getElementById('ai-matcher-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const cgpaRaw = document.getElementById('matcher-cgpa').value.trim();
        const cgpa = Number(cgpaRaw);
        const level = document.getElementById('matcher-level').value;
        const field = document.getElementById('matcher-field').value;
        const state = document.getElementById('matcher-state').value;
        const income = document.getElementById('matcher-income').value;
        const errorEl = document.getElementById('matcher-error');
        const statusEl = document.getElementById('matches-status');
        const resultsEl = document.getElementById('matches-results');
        const jsonDetails = document.getElementById('matches-json-details');
        const submitBtn = document.getElementById('matcher-submit-btn');

        const errors = [];
        if (cgpaRaw === '' || Number.isNaN(cgpa) || cgpa < 0 || cgpa > 4) {
            errors.push('Please enter a valid CGPA between 0.00 and 4.00.');
        }
        if (!level) errors.push('Please select a study level.');
        if (!field) errors.push('Please select a field of study.');
        if (!state) errors.push('Please select your state.');
        if (!income) errors.push('Please select an income band.');

        if (errors.length > 0) {
            errorEl.textContent = errors.join(' ');
            errorEl.hidden = false;
            return;
        }

        errorEl.hidden = true;
        if (matcherTimeoutId) {
            clearTimeout(matcherTimeoutId);
        }

        const profile = { cgpa, level, field, state, income };
        lastMatcherProfile = profile;
        resultsEl.innerHTML = '';
        jsonDetails.hidden = true;
        statusEl.textContent = 'Analysing your profile...';
        submitBtn.disabled = true;

        matcherTimeoutId = setTimeout(() => {
            const matches = matchScholarships(profile);
            renderMatcherResults(matches, profile);
            submitBtn.disabled = false;
            matcherTimeoutId = null;
        }, 800);
    });

    // Provider Submission form validation & inline success message
    document.getElementById('provider-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const org = document.getElementById('prov-org').value.trim();
        const email = document.getElementById('prov-email').value.trim();
        const title = document.getElementById('prov-title').value.trim();
        const deadline = document.getElementById('prov-deadline').value;
        const desc = document.getElementById('prov-desc').value.trim();
        const errorEl = document.getElementById('provider-error');
        const successEl = document.getElementById('provider-success');

        if (!org || !email || !title || !deadline || !desc) {
            errorEl.textContent = 'Please fill in all required fields.';
            errorEl.hidden = false;
            successEl.hidden = true;
            return;
        }

        errorEl.hidden = true;
        successEl.textContent = 'Thank you! Your scholarship submission has been received for review.';
        successEl.hidden = false;
        e.target.reset();
    });

    // Login form validation & inline success message
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value.trim();
        const errorEl = document.getElementById('login-error');
        const successEl = document.getElementById('login-success');

        if (!email || !password) {
            errorEl.textContent = 'Please enter both your email address and password.';
            errorEl.hidden = false;
            successEl.hidden = true;
            return;
        }

        errorEl.hidden = true;
        successEl.textContent = 'Login successful!';
        successEl.hidden = false;
    });
}

/**
 * Populates the Provider filter dropdown on the Search page.
 */
function populateProviderFilter() {
    const select = document.getElementById('filter-provider');
    const providers = Array.from(new Set(scholarships.map((s) => s.provider)));
    providers.forEach((provider) => {
        const option = document.createElement('option');
        option.value = provider;
        option.textContent = provider;
        select.appendChild(option);
    });
}

/**
 * Populates the AI Matcher Field of Study and State dropdowns from the dataset and constants.
 */
function populateMatcherOptions() {
    const fieldSelect = document.getElementById('matcher-field');
    const uniqueFields = Array.from(
        new Set(
            scholarships.flatMap((s) => s.fields).filter((f) => f && f !== 'Any')
        )
    ).sort((a, b) => a.localeCompare(b));

    uniqueFields.forEach((field) => {
        const option = document.createElement('option');
        option.value = field;
        option.textContent = field;
        fieldSelect.appendChild(option);
    });

    const stateSelect = document.getElementById('matcher-state');
    MALAYSIA_STATES_AND_TERRITORIES.forEach((state) => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
}

/**
 * Rule-based AI scholarship matching engine (scored out of 100).
 *
 * Scoring breakdown:
 * - Level (40 pts): +40 if the selected level is in scholarship.levels[]; otherwise excluded.
 * - Field (30 pts): +30 if the selected field is in scholarship.fields[];
 *                   +15 if scholarship.fields[] contains "Any"; otherwise +0.
 * - State (20 pts): If sabahOnly is true, include only when state is "Sabah" (+20).
 *                   If sabahOnly is false, +10.
 * - Income (10 pts): +10 whether incomeConsidered is true or false.
 *                    If incomeConsidered is true, adds note "Household income criteria apply".
 * - Bumiputera note: If bumiputeraOnly is true, adds note "Open to Bumiputera students only" (not excluded).
 * - Academic note: Always adds "Strong academic results are expected; check the official page for the exact requirement".
 *
 * @param {Object} profile - { cgpa, level, field, state, income }
 * @returns {Array<Object>} Sorted array of { id, name, provider, score, matchPercent, reasons, notes }
 */
function matchScholarships(profile) {
    const { level, field, state } = profile;
    const results = [];

    scholarships.forEach((scholarship) => {
        let score = 0;
        const reasons = [];
        const notes = [];

        // 1. Level check (mandatory): +40 if matched, otherwise exclude
        if (!Array.isArray(scholarship.levels) || !scholarship.levels.includes(level)) {
            return;
        }
        score += 40;
        reasons.push(`Matches your study level (${level})`);

        // 2. Field check: +30 for exact field match, +15 for "Any", else +0
        const fields = Array.isArray(scholarship.fields) ? scholarship.fields : [];
        if (fields.includes(field)) {
            score += 30;
            reasons.push(`Matches your field of study (${field})`);
        } else if (fields.includes('Any')) {
            score += 15;
            reasons.push('Open to any field of study');
        }

        // 3. State check: sabahOnly requires Sabah (+20); otherwise +10
        if (scholarship.sabahOnly) {
            if (state !== 'Sabah') {
                return;
            }
            score += 20;
            reasons.push('Available for Sabah residents');
        } else {
            score += 10;
            reasons.push('Open to eligible students nationwide');
        }

        // 4. Income check: +10 for both true and false, with note when true
        score += 10;
        if (scholarship.incomeConsidered) {
            notes.push('Household income criteria apply');
        }

        // 5. Bumiputera note (do not exclude)
        if (scholarship.bumiputeraOnly) {
            notes.push('Open to Bumiputera students only');
        }

        // 6. Standard academic expectation note for every result
        notes.push('Strong academic results are expected; check the official page for the exact requirement');

        const matchPercent = Math.min(100, Math.round((score / 100) * 100));

        results.push({
            id: scholarship.id,
            name: scholarship.name,
            provider: scholarship.provider,
            score,
            matchPercent,
            reasons,
            notes
        });
    });

    results.sort((a, b) => b.score - a.score);
    return results;
}

/**
 * Renders the top 5 ranked AI Matcher results as cards with match bars,
 * reasons, notes, View Details buttons, and the raw JSON toggle.
 * @param {Array<Object>} matches - Ranked matches returned by matchScholarships().
 * @param {Object} profile - Submitted user profile (used for CGPA in the summary line).
 */
function renderMatcherResults(matches, profile) {
    const statusEl = document.getElementById('matches-status');
    const resultsEl = document.getElementById('matches-results');
    const jsonDetails = document.getElementById('matches-json-details');
    const jsonOutput = document.getElementById('matches-json-output');

    resultsEl.innerHTML = '';

    if (matches.length === 0) {
        statusEl.textContent = 'No matches found. Try changing your level or field.';
        jsonDetails.hidden = true;
        jsonOutput.textContent = '';
        return;
    }

    const cgpaText = profile && typeof profile.cgpa === 'number'
        ? profile.cgpa.toFixed(2)
        : '';
    const topMatches = matches.slice(0, 5);
    statusEl.textContent = cgpaText
        ? `Showing top ${topMatches.length} of ${matches.length} matches for your profile (CGPA: ${cgpaText})`
        : `Showing top ${topMatches.length} of ${matches.length} matches`;

    topMatches.forEach((match) => {
        const card = document.createElement('article');
        card.className = 'card match-card';

        const header = document.createElement('div');
        header.className = 'match-card-header';

        const title = document.createElement('h3');
        title.className = 'card-title';
        title.textContent = match.name;

        const badge = document.createElement('span');
        badge.className = 'match-percent-badge';
        badge.textContent = `${match.matchPercent}% match`;

        header.appendChild(title);
        header.appendChild(badge);

        const provider = document.createElement('p');
        provider.className = 'card-text';
        provider.textContent = match.provider;

        // Match percentage bar
        const barTrack = document.createElement('div');
        barTrack.className = 'match-bar-track';
        barTrack.setAttribute('role', 'progressbar');
        barTrack.setAttribute('aria-valuenow', String(match.matchPercent));
        barTrack.setAttribute('aria-valuemin', '0');
        barTrack.setAttribute('aria-valuemax', '100');
        barTrack.setAttribute('aria-label', `${match.matchPercent}% match`);

        const barFill = document.createElement('div');
        barFill.className = 'match-bar-fill';
        barFill.style.width = `${match.matchPercent}%`;
        barTrack.appendChild(barFill);

        card.appendChild(header);
        card.appendChild(provider);
        card.appendChild(barTrack);

        if (match.reasons.length > 0) {
            const reasonsList = document.createElement('ul');
            reasonsList.className = 'match-reasons';
            match.reasons.forEach((reason) => {
                const li = document.createElement('li');
                li.textContent = reason;
                reasonsList.appendChild(li);
            });
            card.appendChild(reasonsList);
        }

        if (match.notes.length > 0) {
            const notesList = document.createElement('ul');
            notesList.className = 'match-notes';
            match.notes.forEach((note) => {
                const li = document.createElement('li');
                li.textContent = note;
                notesList.appendChild(li);
            });
            card.appendChild(notesList);
        }

        const actions = document.createElement('div');
        actions.className = 'match-card-actions';

        const detailsBtn = document.createElement('button');
        detailsBtn.type = 'button';
        detailsBtn.className = 'btn btn-secondary btn-sm';
        detailsBtn.textContent = 'View Details';
        detailsBtn.addEventListener('click', () => openDetails(match.id));
        actions.appendChild(detailsBtn);

        card.appendChild(actions);
        resultsEl.appendChild(card);
    });

    jsonOutput.textContent = JSON.stringify(matches, null, 2);
    jsonDetails.hidden = false;
}

document.addEventListener('DOMContentLoaded', initApp);