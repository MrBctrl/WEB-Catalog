/* Morrow Academy landing page interactions. */

const menuToggle = document.querySelector('.menu-toggle');
const primaryNavigation = document.querySelector('.primary-navigation');

// Mobile navigation
if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    primaryNavigation.classList.toggle('is-open', !isOpen);
  });

  primaryNavigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      primaryNavigation.classList.remove('is-open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      primaryNavigation.classList.remove('is-open');
    }
  });
}

// Programme catalogue filtering and search
const courseCards = [...document.querySelectorAll('.course-card')];
const filterButtons = [...document.querySelectorAll('.filter-button')];
const courseSearch = document.querySelector('#course-search');
const emptyState = document.querySelector('#empty-state');
let activeCategory = 'all';

function filterCourses() {
  const searchTerm = (courseSearch?.value || '').trim().toLowerCase();
  let visibleCount = 0;

  courseCards.forEach((card) => {
    const categoryMatches = activeCategory === 'all' || card.dataset.category === activeCategory;
    const searchableText = `${card.dataset.search || ''} ${card.textContent}`.toLowerCase();
    const searchMatches = searchableText.includes(searchTerm);
    const shouldShow = categoryMatches && searchMatches;

    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });

  if (emptyState) emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.filter || 'all';

    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });

    filterCourses();
  });
});

courseSearch?.addEventListener('input', filterCourses);

// Programme detail content used by the course information dialog.
const programmeDetails = {
  'product-design': {
    title: 'Product Design',
    category: 'DESIGN',
    duration: '12 weeks',
    level: 'Beginner friendly',
    description: 'Learn how to understand a user, frame a problem and design a digital product that is clear, useful and easy to navigate.',
    topics: ['User research and problem definition', 'Information architecture and user journeys', 'Interface design and visual systems', 'Interactive prototyping and usability testing', 'A guided portfolio project']
  },
  'frontend-development': {
    title: 'Frontend Development',
    category: 'TECHNOLOGY',
    duration: '16 weeks',
    level: 'Beginner friendly',
    description: 'Learn the foundations of the web and develop the confidence to build responsive, accessible interfaces with code.',
    topics: ['HTML structure and semantic markup', 'CSS layout, styling and responsive design', 'JavaScript fundamentals and DOM interaction', 'Working with browser tools and debugging', 'A complete responsive website project']
  },
  'digital-marketing': {
    title: 'Digital Marketing',
    category: 'BUSINESS',
    duration: '10 weeks',
    level: 'All levels',
    description: 'Build a practical understanding of digital channels and learn to plan campaigns around clear business and audience goals.',
    topics: ['Audience research and positioning', 'Content planning and social media', 'Campaign fundamentals and paid channels', 'Analytics and performance reporting', 'A practical campaign plan']
  },
  'data-analytics': {
    title: 'Data Analytics',
    category: 'TECHNOLOGY',
    duration: '12 weeks',
    level: 'Beginner friendly',
    description: 'Learn to organise information, ask better questions of data and communicate findings in a way people can act on.',
    topics: ['Working with spreadsheets and structured data', 'Cleaning and preparing datasets', 'Exploratory analysis and useful metrics', 'Charts, dashboards and data storytelling', 'A guided analysis project']
  },
  'brand-identity': {
    title: 'Brand Identity Design',
    category: 'DESIGN',
    duration: '8 weeks',
    level: 'All levels',
    description: 'Explore how a brand communicates through visual choices and develop a considered identity for a real or practice brief.',
    topics: ['Brand foundations and creative direction', 'Typography and colour systems', 'Logo development and supporting elements', 'Layout, consistency and brand applications', 'A complete identity presentation']
  },
  entrepreneurship: {
    title: 'Business and Entrepreneurship',
    category: 'BUSINESS',
    duration: '10 weeks',
    level: 'All levels',
    description: 'Turn an early idea into a clearer business concept by understanding the people you serve and the value you provide.',
    topics: ['Idea validation and customer discovery', 'Business models and value propositions', 'Basic financial and operational planning', 'Marketing, sales and customer experience', 'A practical business plan']
  }
};

const courseDialog = document.querySelector('#course-dialog');
const dialogClose = document.querySelector('.dialog-close');
const dialogTitle = document.querySelector('#dialog-title');
const dialogCategory = document.querySelector('#dialog-category');
const dialogDescription = document.querySelector('#dialog-description');
const dialogDuration = document.querySelector('#dialog-duration');
const dialogLevel = document.querySelector('#dialog-level');
const dialogTopics = document.querySelector('#dialog-topics');
const dialogEnrol = document.querySelector('#dialog-enrol');

function openProgrammeDialog(programmeKey) {
  const programme = programmeDetails[programmeKey];
  if (!programme || !courseDialog) return;

  dialogTitle.textContent = programme.title;
  dialogCategory.textContent = programme.category;
  dialogDescription.textContent = programme.description;
  dialogDuration.textContent = programme.duration;
  dialogLevel.textContent = programme.level;
  dialogTopics.replaceChildren(...programme.topics.map((topic) => {
    const item = document.createElement('li');
    item.textContent = topic;
    return item;
  }));
  dialogEnrol.dataset.enrol = programme.title;

  if (typeof courseDialog.showModal === 'function') {
    courseDialog.showModal();
    document.body.classList.add('dialog-open');
  }
}

document.querySelectorAll('.course-detail-link[data-course]').forEach((button) => {
  button.addEventListener('click', () => openProgrammeDialog(button.dataset.course));
});

dialogClose?.addEventListener('click', () => courseDialog?.close());
courseDialog?.addEventListener('click', (event) => {
  if (event.target === courseDialog) courseDialog.close();
});
courseDialog?.addEventListener('close', () => document.body.classList.remove('dialog-open'));

// Prefill the enquiry form when a visitor chooses a programme.
const programmeSelect = document.querySelector('#programme-select');
const registrationForm = document.querySelector('#registration-form');
const formFeedback = document.querySelector('#form-feedback');

function selectProgramme(programmeName) {
  if (!programmeSelect || !programmeName) return;
  const matchingOption = [...programmeSelect.options].find((option) => option.text.trim() === programmeName.trim());
  if (matchingOption) programmeSelect.value = matchingOption.value;
}

document.addEventListener('click', (event) => {
  const enrolLink = event.target.closest('[data-enrol]');
  if (!enrolLink) return;

  selectProgramme(enrolLink.dataset.enrol);
  if (courseDialog?.open) courseDialog.close();
});

// This demonstration validates the form locally. It does not send or store submissions.
registrationForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!formFeedback) return;

  formFeedback.classList.remove('is-error');

  if (!registrationForm.checkValidity()) {
    formFeedback.textContent = 'Please complete the required fields with valid information.';
    formFeedback.classList.add('is-error');
    registrationForm.reportValidity();
    return;
  }

  const formData = new FormData(registrationForm);
  const firstName = String(formData.get('firstName') || '').trim();
  formFeedback.textContent = `Thank you, ${firstName}. Your details have been checked in this demo. No enquiry has been sent. Connect this form to your admissions email or backend to receive real registrations.`;
  registrationForm.reset();
});

// Keep the footer year current.
const currentYear = document.querySelector('#current-year');
if (currentYear) currentYear.textContent = new Date().getFullYear();
