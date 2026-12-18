/* ==========================================================================
   ScholarFinder Design System & Variables
   ========================================================================== */
:root {
  --navy: #1E3A8A;
  --navy-hover: #172E6E;
  --blue-50: #EFF6FF;
  --blue-100: #DBEAFE;
  --bg: #F8FAFC;
  --white: #FFFFFF;
  --text: #0F172A;
  --muted: #64748B;
  --border: #E2E8F0;
  --link: #2563EB;
  --success-bg: #ECFDF5;
  --success-text: #065F46;
  --success-border: #A7F3D0;
  --danger-bg: #FEF2F2;
  --danger-text: #991B1B;
  --danger-border: #FECACA;
  --radius-card: 12px;
  --radius-btn: 8px;
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
  --shadow-md: 0 4px 12px rgba(15, 23, 42, 0.06);
}

/* Base Reset */
*, *::before, *::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font-sans);
  font-weight: 400;
  color: var(--text);
  background-color: var(--bg);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4 {
  margin: 0 0 0.5rem;
  color: var(--navy);
  font-weight: 700;
  line-height: 1.25;
}

h1 { font-size: clamp(1.75rem, 3.5vw, 2.5rem); }
h2 { font-size: clamp(1.35rem, 2.4vw, 1.75rem); }
h3 { font-size: 1.125rem; }

p {
  margin: 0 0 1rem;
}

a {
  color: var(--link);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

button, input, select, textarea {
  font-family: inherit;
  font-size: 0.95rem;
}

:focus-visible {
  outline: 2px solid var(--link);
  outline-offset: 2px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.container {
  width: 100%;
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 1rem;
}

.text-muted { color: var(--muted); }
.text-link { color: var(--link); font-weight: 600; }
.required { color: #DC2626; }

/* Views */
.view {
  display: none;
}

.view.active {
  display: block;
}

/* ==========================================================================
   Buttons
   ========================================================================== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.65rem 1.25rem;
  border-radius: var(--radius-btn);
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
  text-decoration: none;
}

.btn:hover {
  text-decoration: none;
}

.btn-primary {
  background-color: var(--navy);
  color: var(--white);
  border-color: var(--navy);
}

.btn-primary:hover {
  background-color: var(--navy-hover);
  border-color: var(--navy-hover);
}

.btn-secondary {
  background-color: var(--white);
  color: var(--navy);
  border-color: var(--navy);
}

.btn-secondary:hover {
  background-color: var(--blue-50);
}

.btn-outline {
  background-color: transparent;
  color: var(--navy);
  border-color: var(--border);
}

.btn-outline:hover {
  border-color: var(--navy);
  background-color: var(--blue-50);
}

.btn-lg {
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
}

.btn-block {
  width: 100%;
}

.btn-link {
  background: none;
  border: none;
  padding: 0;
  color: var(--link);
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
}

.btn-link:hover {
  text-decoration: underline;
}

/* ==========================================================================
   Sticky Navbar
   ========================================================================== */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--white);
  border-bottom: 1px solid var(--border);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 68px;
  gap: 1rem;
  flex-wrap: wrap;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--navy);
  font-weight: 700;
  font-size: 1.15rem;
  text-decoration: none;
}

.brand:hover {
  text-decoration: none;
}

.brand-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: var(--navy);
  color: var(--white);
}

.hamburger {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  padding: 8px;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: var(--radius-btn);
  cursor: pointer;
}

.hamburger-bar {
  display: block;
  width: 100%;
  height: 2px;
  background-color: var(--navy);
  border-radius: 2px;
}

.nav-links {
  display: none;
  flex-direction: column;
  width: 100%;
  gap: 0.25rem;
  padding: 0.75rem 0 1rem;
  border-top: 1px solid var(--border);
}

.nav-links.open {
  display: flex;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.6rem 0.5rem;
  color: var(--muted);
  font-weight: 500;
  border-radius: var(--radius-btn);
  text-decoration: none;
}

.nav-link:hover {
  color: var(--navy);
  background-color: var(--blue-50);
  text-decoration: none;
}

.nav-link.active {
  color: var(--navy);
  font-weight: 700;
}

.nav-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background-color: var(--navy);
  color: var(--white);
  font-size: 0.75rem;
  font-weight: 600;
}

.nav-login-btn {
  margin-top: 0.5rem;
  width: 100%;
}

/* ==========================================================================
   Hero Section
   ========================================================================== */
.hero-section {
  background-color: var(--blue-50);
  border-bottom: 1px solid var(--border);
  padding: 3rem 0;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;
}

.eyebrow {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--navy);
  background-color: var(--blue-100);
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  margin-bottom: 1rem;
}

.hero-subtext {
  font-size: 1.075rem;
  color: var(--muted);
  margin-bottom: 1.5rem;
  max-width: 52ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.search-bar {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.hero-search {
  max-width: 580px;
}

.search-input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-btn);
  background-color: var(--white);
  color: var(--text);
}

.hero-card {
  background-color: var(--blue-100);
  border: 1px solid #BFDBFE;
  border-radius: var(--radius-card);
  padding: 2rem;
  text-align: center;
}

.hero-card-label {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--navy);
  margin-bottom: 0.5rem;
}

.hero-card-title {
  font-size: 1.5rem;
  color: var(--navy);
  margin-bottom: 1.25rem;
}

.hero-card-graphic {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background-color: var(--white);
  color: var(--navy);
  margin-bottom: 1.25rem;
  box-shadow: var(--shadow-sm);
}

.hero-card-note {
  font-size: 0.9rem;
  color: var(--navy);
  opacity: 0.85;
  margin-bottom: 0;
}

/* ==========================================================================
   Sections, Cards & Grids
   ========================================================================== */
.section {
  padding: 2.75rem 1rem;
}

.section-sm {
  padding: 0 1rem 3rem;
}

.section-header, .page-header {
  margin-bottom: 1.75rem;
}

.center-header {
  text-align: center;
  max-width: 640px;
  margin-left: auto;
  margin-right: auto;
}

.section-header-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.grid-3 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

.card, .feature-card, .scholarship-card {
  background-color: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
}

.feature-card p:last-child {
  margin-bottom: 0;
}

.feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: var(--radius-btn);
  background-color: var(--blue-50);
  color: var(--navy);
  margin-bottom: 1rem;
}

/* Scholarship Card */
.scholarship-card {
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.scholarship-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.card-image-placeholder {
  background-color: var(--blue-100);
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--navy);
  position: relative;
  border-bottom: 1px solid var(--border);
}

.card-image-placeholder span.placeholder-tag {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  background-color: rgba(255, 255, 255, 0.85);
  color: var(--navy);
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
}

.deadline-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  background-color: var(--white);
  color: var(--navy);
  border: 1px solid var(--border);
}

.deadline-badge.urgent {
  background-color: #FEF3C7;
  color: #92400E;
  border-color: #FDE68A;
}

.deadline-badge.closed {
  background-color: var(--danger-bg);
  color: var(--danger-text);
  border-color: var(--danger-border);
}

.scholarship-card-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.scholarship-card-body h3 {
  margin-bottom: 0.25rem;
}

.card-provider {
  font-size: 0.9rem;
  color: var(--muted);
  margin-bottom: 0.75rem;
}

.card-meta-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
  font-size: 0.825rem;
}

.meta-pill {
  background-color: var(--blue-50);
  color: var(--navy);
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 6px;
}

.scholarship-card-footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
}

.card-deadline-text {
  font-size: 0.825rem;
  color: var(--muted);
}

/* CTA Banner */
.cta-banner {
  background-color: var(--blue-50);
  border: 1px solid var(--blue-100);
  border-radius: var(--radius-card);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.25rem;
}

.cta-banner p {
  margin-bottom: 0;
}

/* ==========================================================================
   Search Filter Panel
   ========================================================================== */
.filter-panel {
  background-color: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  padding: 1.25rem;
  margin-bottom: 1.75rem;
}

.filters-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-top: 1rem;
}

.filter-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
  font-size: 0.9rem;
}

/* ==========================================================================
   Forms
   ========================================================================== */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text);
}

.form-control {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-btn);
  background-color: var(--white);
  color: var(--text);
}

.form-control:focus {
  border-color: var(--navy);
}

.field-hint {
  font-size: 0.8rem;
  color: var(--muted);
}

.form-row-2 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.form-card {
  max-width: 780px;
  margin: 0 auto;
}

.card-title {
  margin-bottom: 1.25rem;
}

/* Alerts */
.alert {
  padding: 0.9rem 1rem;
  border-radius: var(--radius-btn);
  border: 1px solid transparent;
  margin-bottom: 1.25rem;
  font-size: 0.925rem;
}

.alert-success {
  background-color: var(--success-bg);
  color: var(--success-text);
  border-color: var(--success-border);
}

.alert-error {
  background-color: var(--danger-bg);
  color: var(--danger-text);
  border-color: var(--danger-border);
}

/* ==========================================================================
   Scholarship Details View
   ========================================================================== */
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: none;
  border: none;
  padding: 0;
  color: var(--link);
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 1.25rem;
}

.back-link:hover {
  text-decoration: underline;
}

.details-card {
  background-color: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.details-cover {
  background-color: var(--blue-100);
  height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  color: var(--navy);
  border-bottom: 1px solid var(--border);
}

.details-body {
  padding: 1.5rem;
}

.details-header {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.details-provider {
  font-size: 1rem;
  color: var(--muted);
  margin: 0;
}

.info-tiles {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
}

.info-tile {
  background-color: var(--blue-50);
  border: 1px solid var(--blue-100);
  border-radius: var(--radius-btn);
  padding: 1rem;
}

.info-tile-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
  margin-bottom: 0.25rem;
}

.info-tile-value {
  font-size: 1rem;
  font-weight: 700;
  color: var(--navy);
}

.details-section {
  margin-bottom: 2rem;
}

.checklist {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.6rem;
}

.checklist li {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
}

.checklist-icon {
  color: var(--navy);
  font-weight: 700;
  flex-shrink: 0;
}

.details-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
}

/* ==========================================================================
   AI Matcher View
   ========================================================================== */
.matcher-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  align-items: start;
}

.panel-blue {
  background-color: var(--blue-50);
  border: 1px solid var(--blue-100);
  border-radius: var(--radius-card);
  padding: 1.5rem;
  min-height: 360px;
}

.empty-state {
  text-align: center;
  padding: 2.5rem 1rem;
}

.empty-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: var(--white);
  color: var(--navy);
  margin-bottom: 1rem;
  border: 1px solid var(--border);
}

/* ==========================================================================
   Login View
   ========================================================================== */
.login-section {
  display: flex;
  justify-content: center;
  padding-top: 3.5rem;
  padding-bottom: 4.5rem;
}

.login-card {
  width: 100%;
  max-width: 440px;
  padding: 2rem;
}

.sf-badge {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background-color: var(--navy);
  color: var(--white);
  font-weight: 700;
  font-size: 1.15rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

.login-title {
  text-align: center;
  font-size: 1.5rem;
}

.login-subtitle {
  text-align: center;
  font-size: 0.925rem;
  margin-bottom: 1.5rem;
}

.login-footer {
  text-align: center;
  margin: 1.25rem 0 0;
  font-size: 0.9rem;
}

/* ==========================================================================
   Toast & Footer
   ========================================================================== */
.toast {
  position: fixed;
  bottom: 1.25rem;
  right: 1.25rem;
  z-index: 200;
  background-color: var(--navy);
  color: var(--white);
  padding: 0.8rem 1.2rem;
  border-radius: var(--radius-btn);
  box-shadow: var(--shadow-md);
  font-size: 0.9rem;
  font-weight: 500;
}

.footer {
  background-color: var(--white);
  border-top: 1px solid var(--border);
  padding: 2rem 0;
  margin-top: 2rem;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.footer-brand {
  display: block;
  color: var(--navy);
  font-size: 1.05rem;
  margin-bottom: 0.25rem;
}

.footer-inner p {
  margin: 0;
  font-size: 0.875rem;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.9rem;
}

.footer-links a {
  color: var(--muted);
  font-weight: 500;
}

.footer-links a:hover {
  color: var(--navy);
}

/* ==========================================================================
   Responsive Breakpoints
   Tablet: 640px - 1024px | Desktop: > 1024px
   ========================================================================== */
@media (min-width: 640px) {
  .container {
    padding: 0 1.5rem;
  }

  .search-bar {
    flex-direction: row;
  }

  .filters-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .grid-3 {
    grid-template-columns: repeat(2, 1fr);
  }

  .info-tiles {
    grid-template-columns: repeat(3, 1fr);
  }

  .form-row-2 {
    grid-template-columns: repeat(2, 1fr);
  }

  .section-header-row {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .cta-banner {
    flex-direction: row;
    align-items: center;
  }

  .details-body {
    padding: 2rem;
  }

  .footer-inner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

@media (min-width: 1024px) {
  .hamburger {
    display: none;
  }

  .nav-links {
    display: flex;
    flex-direction: row;
    align-items: center;
    width: auto;
    padding: 0;
    border-top: none;
    gap: 0.5rem;
  }

  .nav-login-btn {
    margin-top: 0;
    margin-left: 0.5rem;
    width: auto;
  }

  .hero-section {
    padding: 4.5rem 0;
  }

  .hero-grid {
    grid-template-columns: 1.25fr 0.75fr;
    gap: 3rem;
  }

  .filters-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .grid-3 {
    grid-template-columns: repeat(3, 1fr);
  }

  .matcher-grid {
    grid-template-columns: 1fr 1.15fr;
    gap: 2rem;
  }
}
