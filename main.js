// ============================================================
// SCHOLARSHIP DATA
// Replace this array with your real scholarship records using
// the exact schema below:
// {
//   id, name, provider, levelText, fieldText,
//   eligibility, deadline, link, levels: [], fields: []
// }
// ============================================================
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

// LocalStorage key for persisting saved/bookmarked scholarships
const STORAGE_KEY = "scholarfinder_saved_ids";

// Application State
let savedIds = loadSavedIds();
let showingSavedOnly = false;
let currentQuery = "";
let selectedLevel = "All";
let selectedField = "All";
let selectedProvider = "All";

// DOM Elements
const gridEl = document.getElementById("scholarship-grid");
const emptyStateEl = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const levelFilter = document.getElementById("level-filter");
const fieldFilter = document.getElementById("field-filter");
const providerFilter = document.getElementById("provider-filter");
const clearFiltersBtn = document.getElementById("clear-filters-btn");
const resultCountEl = document.getElementById("result-count");
const savedBadge = document.getElementById("saved-count-badge");
const mobileSavedBadge = document.getElementById("mobile-saved-count");
const sectionHeading = document.getElementById("section-heading");
const sectionSubheading = document.getElementById("section-subheading");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

/**
 * Load saved scholarship IDs from localStorage safely
 */
function loadSavedIds() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        return [];
    }
}

/**
 * Save current bookmarked scholarship IDs to localStorage
 */
function persistSavedIds() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch (e) {
        console.warn("Unable to save bookmarks to localStorage:", e);
    }
}

/**
 * Dynamically populate Field and Provider dropdowns from the data
 */
function populateFilterDropdowns() {
    // Collect unique fields (exclude "Any" from the dropdown options as it matches all)
    const fieldSet = new Set();
    const providerSet = new Set();

    scholarships.forEach(item => {
        if (Array.isArray(item.fields)) {
            item.fields.forEach(f => {
                if (f && f.trim().toLowerCase() !== "any") {
                    fieldSet.add(f.trim());
                }
            });
        }
        if (item.provider) {
            providerSet.add(item.provider.trim());
        }
    });

    // Populate Field dropdown
    Array.from(fieldSet).sort().forEach(field => {
        const opt = document.createElement("option");
        opt.value = field;
        opt.textContent = field;
        fieldFilter.appendChild(opt);
    });

    // Populate Provider dropdown
    Array.from(providerSet).sort().forEach(provider => {
        const opt = document.createElement("option");
        opt.value = provider;
        opt.textContent = provider;
        providerFilter.appendChild(opt);
    });
}

/**
 * Render scholarship cards based on search, dropdown filters, and saved view
 */
function renderScholarships() {
    gridEl.innerHTML = "";

    const filtered = scholarships.filter(item => {
        // Saved filter
        const matchesSaved = showingSavedOnly ? savedIds.includes(item.id) : true;

        // Level filter (uses levels array only, not display text)
        const matchesLevel = selectedLevel === "All" ||
            (Array.isArray(item.levels) && item.levels.includes(selectedLevel));

        // Field filter (treats "Any" as matching all fields)
        const matchesField = selectedField === "All" ||
            (Array.isArray(item.fields) && (
                item.fields.includes("Any") ||
                item.fields.includes(selectedField)
            ));

        // Provider filter
        const matchesProvider = selectedProvider === "All" || item.provider === selectedProvider;

        // Search box keyword filter
        const q = currentQuery.trim().toLowerCase();
        const matchesQuery = q === "" ||
            (item.name && item.name.toLowerCase().includes(q)) ||
            (item.provider && item.provider.toLowerCase().includes(q)) ||
            (item.levelText && item.levelText.toLowerCase().includes(q)) ||
            (item.fieldText && item.fieldText.toLowerCase().includes(q)) ||
            (item.eligibility && item.eligibility.toLowerCase().includes(q));

        return matchesSaved && matchesLevel && matchesField && matchesProvider && matchesQuery;
    });

    // Update section headings
    if (showingSavedOnly) {
        sectionHeading.textContent = "Saved Scholarships";
        sectionSubheading.textContent = "Your bookmarked opportunities for quick access.";
    } else if (currentQuery.trim() !== "") {
        sectionHeading.textContent = `Search Results for "${currentQuery.trim()}"`;
        sectionSubheading.textContent = "Filtered by your active search and dropdown selections.";
    } else {
        sectionHeading.textContent = "Featured Scholarships";
        sectionSubheading.textContent = "Explore top active opportunities open for Malaysian applicants.";
    }

    // Update result count badge
    resultCountEl.textContent = `${filtered.length} ${filtered.length === 1 ? "scholarship" : "scholarships"} found`;

    if (filtered.length === 0) {
        emptyStateEl.classList.remove("hidden");
        return;
    }

    emptyStateEl.classList.add("hidden");

    filtered.forEach(item => {
        const isSaved = savedIds.includes(item.id);
        const card = document.createElement("article");
        card.className = "scholarship-card animate-fade-in bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between";

        card.innerHTML = `
            <div>
                <!-- Card Header: Provider & Bookmark Button -->
                <div class="flex items-start justify-between gap-3 mb-3">
                    <p class="text-xs font-semibold uppercase tracking-wider text-blue-600">${item.provider}</p>
                    <button
                        onclick="toggleSave(${JSON.stringify(item.id)})"
                        aria-label="Save scholarship"
                        class="p-2 -mt-1 -mr-1 rounded-lg transition ${isSaved ? 'text-blue-600 bg-blue-50' : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50'}"
                    >
                        <svg class="w-5 h-5" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
                        </svg>
                    </button>
                </div>

                <!-- Scholarship Name -->
                <h3 class="text-lg font-bold text-slate-900 leading-snug mb-4">${item.name}</h3>

                <!-- Scholarship Details (Display text only) -->
                <div class="space-y-2.5 text-sm text-slate-700 border-t border-slate-100 pt-4 mb-5">
                    <div>
                        <span class="font-semibold text-slate-900">Level:</span> ${item.levelText}
                    </div>
                    <div>
                        <span class="font-semibold text-slate-900">Field:</span> ${item.fieldText}
                    </div>
                    <div>
                        <span class="font-semibold text-slate-900">Eligibility:</span> ${item.eligibility}
                    </div>
                    <div>
                        <span class="font-semibold text-slate-900">Deadline:</span> ${item.deadline}
                    </div>
                </div>
            </div>

            <!-- Card Action Footer -->
            <div class="flex gap-2.5 pt-2">
                <a
                    href="${item.link}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition shadow-sm"
                >
                    Official Link
                </a>
                <button
                    onclick="toggleSave(${JSON.stringify(item.id)})"
                    class="px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${isSaved ? 'border-blue-200 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-600'}"
                >
                    ${isSaved ? 'Saved' : 'Save'}
                </button>
            </div>
        `;
        gridEl.appendChild(card);
    });
}

/**
 * Toggle saving a scholarship by ID and persist to localStorage
 */
function toggleSave(id) {
    const index = savedIds.indexOf(id);
    if (index > -1) {
        savedIds.splice(index, 1);
        showToast("Removed from saved scholarships.");
    } else {
        savedIds.push(id);
        showToast("Scholarship saved to your list!");
    }
    persistSavedIds();
    updateSavedCounters();
    renderScholarships();
}

/**
 * Update saved counters in desktop & mobile navbars
 */
function updateSavedCounters() {
    savedBadge.textContent = savedIds.length;
    mobileSavedBadge.textContent = savedIds.length;
}

/**
 * Switch view to show only saved scholarships
 */
function toggleSavedFilter() {
    showingSavedOnly = true;
    mobileMenu.classList.add("hidden");
    renderScholarships();
    document.getElementById("scholarships").scrollIntoView({ behavior: "smooth" });
}

/**
 * Clear all active filters, search query, and saved view
 */
function clearAllFilters() {
    showingSavedOnly = false;
    currentQuery = "";
    selectedLevel = "All";
    selectedField = "All";
    selectedProvider = "All";

    searchInput.value = "";
    levelFilter.value = "All";
    fieldFilter.value = "All";
    providerFilter.value = "All";

    renderScholarships();
}

/**
 * Display a temporary toast notification
 */
let toastTimeout;
function showToast(message) {
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toast-message");
    toastMessage.textContent = message;
    toast.classList.remove("translate-y-20", "opacity-0");

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add("translate-y-20", "opacity-0");
    }, 2800);
}

// Event Listeners
searchBtn.addEventListener("click", () => {
    showingSavedOnly = false;
    currentQuery = searchInput.value;
    renderScholarships();
    document.getElementById("scholarships").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        showingSavedOnly = false;
        currentQuery = searchInput.value;
        renderScholarships();
        document.getElementById("scholarships").scrollIntoView({ behavior: "smooth" });
    }
});

levelFilter.addEventListener("change", (e) => {
    selectedLevel = e.target.value;
    renderScholarships();
});

fieldFilter.addEventListener("change", (e) => {
    selectedField = e.target.value;
    renderScholarships();
});

providerFilter.addEventListener("change", (e) => {
    selectedProvider = e.target.value;
    renderScholarships();
});

clearFiltersBtn.addEventListener("click", clearAllFilters);

mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

// Initialize on page load
window.addEventListener("DOMContentLoaded", () => {
    updateSavedCounters();
    populateFilterDropdowns();
    renderScholarships();
});
