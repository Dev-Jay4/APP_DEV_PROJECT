(() => {
  const data = window.CTC;
  const getElement = (id) => document.getElementById(id);

  const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (character) => {
      const entities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      };

      return entities[character];
    });

  function renderPrograms() {
    getElement('program-list').innerHTML = data.colleges
      .map(
        (college, collegeIndex) => `
          <article class="college-column">
            <div class="college-heading">
              <span class="college-number">0${collegeIndex + 1}</span>
              <h3>${escapeHTML(college.name)}</h3>
            </div>
            <ul class="program-list">
              ${college.programs
                .map(
                  (program, programIndex) => `
                    <li>
                      <span class="program-count">0${programIndex + 1}</span>
                      <div>
                        <h4>${escapeHTML(program.name)}</h4>
                        <span class="program-abbreviation">${escapeHTML(program.abbr || '')}</span>
                        ${
                          program.specializations
                            ? `
                              <div class="specialization-list">
                                <span>Specializations</span>
                                <ul>
                                  ${program.specializations
                                    .map((item) => `<li>${escapeHTML(item)}</li>`)
                                    .join('')}
                                </ul>
                              </div>
                            `
                            : ''
                        }
                      </div>
                    </li>
                  `,
                )
                .join('')}
            </ul>
          </article>
        `,
      )
      .join('');
  }

  const announcementList = getElement('announcement-list');
  const categoryFilter = getElement('category');

  function renderAnnouncements() {
    const query = getElement('search').value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const filteredAnnouncements = data.announcements.filter((announcement) => {
      const matchesCategory =
        selectedCategory === 'All categories' ||
        announcement.category === selectedCategory;
      const searchableText = `${announcement.title} ${announcement.category} ${announcement.excerpt}`.toLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });

    if (filteredAnnouncements.length === 0) {
      announcementList.innerHTML = '<p>No announcements match your search.</p>';
      return;
    }

    announcementList.innerHTML = filteredAnnouncements
      .map(
        (announcement, index) => `
          <article class="announcement-item${announcement.image === 'uniform.jpg' ? ' announcement-item-uniform' : ''}" style="--item-index: ${index}">
            <div class="announcement-image">
              <img src="assets/${announcement.image}" alt="${escapeHTML(announcement.title)}">
            </div>
            <div class="announcement-meta">
              <span>${escapeHTML(announcement.category)}</span>
              <time>${escapeHTML(announcement.date)}</time>
            </div>
            <h3>${escapeHTML(announcement.title)}</h3>
            <p>${escapeHTML(announcement.excerpt)}</p>
            <button class="text-link" data-announcement="${escapeHTML(announcement.title)}">
              Read announcement &rarr;
            </button>
          </article>
        `,
      )
      .join('');
  }

  function renderServices() {
    const serviceIcons = [
      '&#x25A4;',
      '&#x25A3;',
      '&#x2659;',
      '&#x25AD;',
      '&#x2328;',
      '&#x25C7;',
    ];

    getElement('service-list').innerHTML = data.services
      .map(
        (service, index) => `
          <button class="service-row" data-service="${index}">
            <span class="service-index">0${index + 1}</span>
            <span class="service-icon" aria-hidden="true">${serviceIcons[index]}</span>
            <span class="service-text">
              <strong>${escapeHTML(service[0])}</strong>
              <span>${escapeHTML(service[1])}</span>
            </span>
            <span class="service-meta">Details &rarr;</span>
          </button>
        `,
      )
      .join('');
  }

  function renderEvents() {
    getElement('events-list').innerHTML = `
      <div class="events-intro">
        <div class="section-heading">
          <div class="section-index"><span>05</span><span class="section-index-line"></span><span>Activities &amp; events</span></div>
          <h2>Campus life,<br>in celebration.</h2>
          <p>Highlights from CTC's intramurals, student community, and foundation anniversary.</p>
        </div>
      </div>
      <div class="event-card-grid">
        <article class="event-card">
          <button class="event-image-button" type="button" data-event-image="assets/intramurals.png" data-image-alt="Dominion Ceguera Intramurals 2026: A Battle for Glory" aria-label="View the Dominion Intramurals image">
            <img src="assets/intramurals.png" alt="">
            <span class="event-image-hint">View image <span aria-hidden="true">↗</span></span>
          </button>
          <div class="event-content">
            <span class="event-date">November 28, 2026 · 3:00 PM</span>
            <strong>Dominion 2026: Ceguera Intramurals</strong>
            <p class="event-venue">CTC Campus Grounds</p>
            <p class="event-summary">The closing and awarding program celebrates the winning teams, outstanding athletes, sportsmanship, and camaraderie.</p>
          </div>
        </article>
        <article class="event-card">
          <button class="event-image-button" type="button" data-event-image="assets/synergy.png" data-image-alt="Synergy: Grooving Back to the 80s" aria-label="View the Synergy event image">
            <img src="assets/synergy.png" alt="">
            <span class="event-image-hint">View image <span aria-hidden="true">↗</span></span>
          </button>
          <div class="event-content">
            <span class="event-date">November 28, 2026 · 6:00 PM</span>
            <strong>Synergy: Grooving Back to the 80s</strong>
            <p class="event-venue">CTC Quadrangle</p>
            <p class="event-summary">An 80s-themed induction of officers and acquaintance night bringing students together for music, friendship, and fun.</p>
          </div>
        </article>
        <article class="event-card">
          <button class="event-image-button" type="button" data-event-image="assets/anniversary.png" data-image-alt="CTC 42nd Foundation Anniversary parade" aria-label="View the anniversary parade image">
            <img src="assets/anniversary.png" alt="">
            <span class="event-image-hint">View image <span aria-hidden="true">↗</span></span>
          </button>
          <div class="event-content">
            <span class="event-date">February 21, 2026 · 8:00 AM</span>
            <strong>42nd Foundation Anniversary Parade</strong>
            <p class="event-venue">Iriga City parade route; CTC campus opening program</p>
            <p class="event-summary">CTC celebrates 42 years with a community parade, followed by the 9:00 AM opening program and student Indak Saya performance.</p>
          </div>
        </article>
      </div>
    `;
  }

  function renderFAQs() {
    getElement('faq-list').innerHTML = data.faqs
      .map(
        ([question, answer], index) => `
          <details class="faq-item" ${index === 0 ? 'open' : ''}>
            <summary>${escapeHTML(question)}</summary>
            <p>${escapeHTML(answer)}</p>
          </details>
        `,
      )
      .join('');
  }

  const modal = getElement('modal');

  function showModal(label, title, body, isService = false) {
    getElement('info-modal').classList.remove('image-viewer');
    getElement('modal-label').textContent = label;
    getElement('modal-content').innerHTML = `
      <h2>${escapeHTML(title)}</h2>
      <p class="modal-description">${escapeHTML(body)}</p>
      ${isService ? `
        <dl class="modal-meta">
          <div><dt>Location</dt><dd>CTC campus; contact the school to confirm the current office location.</dd></div>
          <div><dt>Hours</dt><dd>Listed school hours are Monday–Sunday, 7:00 AM–5:30 PM. Please call ahead to confirm individual office schedules.</dd></div>
        </dl>
      ` : ''}
      <div class="modal-actions">
        <a class="button button-navy" href="#contact" data-close-modal>Contact CTC &rarr;</a>
        <button class="modal-dismiss" type="button">Close</button>
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function showEventImage(image, alt) {
    const safeImage = /^assets\/[a-z0-9-]+\.(?:png|jpe?g|webp)$/i.test(image) ? image : '';
    if (!safeImage) return;

    getElement('modal-label').textContent = 'Event photo';
    getElement('modal-content').innerHTML = `
      <img class="event-image-full" src="${safeImage}" alt="${escapeHTML(alt)}">
      <p class="image-viewer-caption">${escapeHTML(alt)}</p>
    `;
    getElement('info-modal').classList.add('image-viewer');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function hideModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function handleDocumentClick(event) {
    const eventImageButton = event.target.closest('[data-event-image]');
    if (eventImageButton) {
      showEventImage(eventImageButton.dataset.eventImage, eventImageButton.dataset.imageAlt);
      return;
    }

    const announcementButton = event.target.closest('[data-announcement]');
    if (announcementButton) {
      const announcement = data.announcements.find(
        (item) => item.title === announcementButton.dataset.announcement,
      );

      if (announcement) {
        showModal('Campus news', announcement.title, announcement.details);
      }
    }

    const serviceButton = event.target.closest('[data-service]');
    if (serviceButton) {
      const service = data.services[Number(serviceButton.dataset.service)];

      if (service) {
        showModal('Student service', service[0], service[2], true);
      }
    }

    if (
      event.target.closest('.modal-close, .modal-dismiss, [data-close-modal]') ||
      event.target === modal
    ) {
      hideModal();
    }
  }

  function handleContactSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = formData.get('subject');
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      '',
      formData.get('message'),
    ].join('\n');

    getElement('form-status').textContent = 'Opening your email app...';
    window.location.href =
      `mailto:ceguerairiga@gmail.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  const chatPanel = getElement('chat-panel');
  const conversation = getElement('conversation');

  function addChatMessage(message, role = 'assistant') {
    const messageElement = document.createElement('p');
    messageElement.className = `chat-message from-${role}`;
    messageElement.textContent = message;
    conversation.append(messageElement);
    conversation.scrollTop = conversation.scrollHeight;
  }

  function handleChatSubmit(event) {
    event.preventDefault();

    const input = getElement('chat-input');
    submitQuestion(input.value);
    input.value = '';
  }

  function submitQuestion(rawQuestion) {
    const question = rawQuestion.trim();
    if (!question) return;

    addChatMessage(question, 'user');
    addChatMessage(data.getAnswer(question));
  }

  function initializeChat() {
    const quickReplies = getElement('quick-replies');
    quickReplies.innerHTML = `
      <span>Suggested questions</span>
      ${data.chatTopics
        .map(
          (question) => `
            <button type="button" data-chat-question="${escapeHTML(question)}">
              ${escapeHTML(question)}
            </button>
          `,
        )
        .join('')}
    `;

    quickReplies.addEventListener('click', (event) => {
      const questionButton = event.target.closest('[data-chat-question]');
      if (questionButton) submitQuestion(questionButton.dataset.chatQuestion);
    });

    const chatToggle = getElement('chat-toggle');

    chatToggle.addEventListener('click', () => {
      chatPanel.hidden = !chatPanel.hidden;
      chatToggle.setAttribute('aria-expanded', String(!chatPanel.hidden));
      chatToggle.setAttribute(
        'aria-label',
        chatPanel.hidden ? 'Open CTC chat' : 'Close CTC chat',
      );

      if (!chatPanel.hidden && !conversation.querySelector('.chat-message')) {
        addChatMessage(
          "Hello, I'm the CTC campus assistant. Ask me about programs, enrollment, records, or student services.",
        );
        conversation.scrollTop = conversation.scrollHeight;
      }
    });

    document.querySelector('.chat-close').addEventListener('click', () => {
      chatPanel.hidden = true;
      chatToggle.setAttribute('aria-expanded', 'false');
      chatToggle.setAttribute('aria-label', 'Open CTC chat');
    });

    getElement('chat-form').addEventListener('submit', handleChatSubmit);
  }

  function initializeNavigation() {
    const menuButton = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('.nav-panel');

    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    navigation.addEventListener('click', (event) => {
      if (!event.target.closest('a')) return;

      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  }

  function initializeThemeToggle() {
    const root = document.documentElement;
    const button = getElement('theme-toggle');
    let savedTheme = 'light';

    try {
      savedTheme = window.localStorage.getItem('ctc-theme') || 'light';
    } catch {
      // Keep the default light theme if browser storage is unavailable.
    }

    function applyTheme(theme, animate = false) {
      if (animate) root.classList.add('theme-transition');
      root.dataset.theme = theme;
      button.setAttribute('aria-checked', String(theme === 'dark'));
      button.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
      );
      button.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

      try {
        window.localStorage.setItem('ctc-theme', theme);
      } catch {
        // Theme remains active for this page even without browser storage.
      }

      if (animate) {
        window.setTimeout(() => root.classList.remove('theme-transition'), 420);
      }
    }

    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

    button.addEventListener('click', () => {
      const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme, true);
    });
  }

  function initializeClock() {
    const updateClock = () => {
      getElement('clock').textContent = new Intl.DateTimeFormat('en-PH', {
        timeZone: 'Asia/Manila',
        hour: '2-digit',
        minute: '2-digit',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }).format(new Date());
    };

    updateClock();
    window.setInterval(updateClock, 30_000);
  }

  function initializeBackToTop() {
    const button = getElement('back-top');

    window.addEventListener(
      'scroll',
      () => button.classList.toggle('is-visible', window.scrollY > 600),
      { passive: true },
    );

    button.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initialize() {
    const loader = getElement('site-loader');
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const loaderDuration = reducedMotion ? 300 : 1_250;

    window.setTimeout(() => {
      loader.classList.add('is-leaving');
      window.setTimeout(() => loader.remove(), reducedMotion ? 50 : 450);
    }, loaderDuration);

    renderPrograms();
    renderAnnouncements();
    renderServices();
    renderEvents();
    renderFAQs();

    [...new Set(data.announcements.map((item) => item.category))].forEach(
      (category) => categoryFilter.add(new Option(category, category)),
    );

    getElement('search').addEventListener('input', renderAnnouncements);
    categoryFilter.addEventListener('change', renderAnnouncements);
    const clearButton = getElement('clear');
    if (clearButton) {
      clearButton.addEventListener('click', () => {
        getElement('search').value = '';
        categoryFilter.value = 'All categories';
        renderAnnouncements();
      });
    }

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') hideModal();
    });
    getElement('contact-form').addEventListener('submit', handleContactSubmit);

    initializeChat();
    initializeNavigation();
    initializeThemeToggle();
    initializeClock();
    initializeBackToTop();

    getElement('year').textContent = new Date().getFullYear();
  }

  initialize();
})();
