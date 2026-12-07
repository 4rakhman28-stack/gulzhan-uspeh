/* ==========================================================================
   Gulzhan (@gulzhan_potok) — Interactive Logic
   ========================================================================== */

(function () {
  'use strict';

  const INSTAGRAM_URL = 'https://www.instagram.com/gulzhan_potok';

  /* 1. Sticky Header & Mobile Drawer */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.classList.toggle('is-open');
      mobileDrawer.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('is-open');
        mobileDrawer.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 2. «Мой путь к успеху» — Interactive 4-Chapter Story */
  const chapters = [
    {
      num: 'Глава I · Точка перелома',
      title: 'Когда привычка «тащить всё самой» перестала работать',
      text: 'Как и многие женщины, я долго жила из позиции контроля и напряжения: казалось, что большие деньги и успех приходят только через бесконечную гонку и усталость. В какой-то момент я упёрлась во внутренний и финансовый потолок — внешне всё было правильно, но внутри не хватало воздуха, лёгкости и радости.',
      quote: '«Невозможно прийти к женскому счастью и изобилию, воюя с собой и миром».',
      img: 'img/p0.jpg',
      pos: '50% 62%',
      alt: 'Гульжан на фоне горной панорамы — начало пути'
    },
    {
      num: 'Глава II · Денежные убеждения',
      title: 'Глубокая работа с подсознанием и правом иметь больше',
      text: 'Я погрузилась в психологию и коучинг денежного мышления. Шаг за шагом начала распутывать родовые сценарии, страх осуждения, чувство вины за траты на себя и установку «деньги достаются тяжело». Когда меняются убеждения в голове — меняется масштаб решений и открываются новые возможности.',
      quote: '«Деньги — это отражение того, насколько вы разрешаете себе проявляться и принимать».',
      img: 'img/p5.jpg',
      pos: '50% 50%',
      alt: 'Гульжан в саду на фоне цветущих деревьев и гор'
    },
    {
      num: 'Глава III · Возвращение к себе',
      title: 'Пробуждение истинной женственности и внутренней опоры',
      text: 'Настоящий прорыв случился тогда, когда к психологии денег добавилось раскрытие женственности. Контакт с телом, доверие своим желаниям, мягкость вместо брони — именно из этого состояния ушла тревога, появилась притягательная энергия, и результаты начали приходить без надрыва.',
      quote: '«Женственность — это не слабость. Это ваша самая мощная точка притяжения».',
      img: 'img/p2.jpg',
      pos: '50% 58%',
      alt: 'Гульжан с поднятой рукой на вершине — свобода и поток'
    },
    {
      num: 'Глава IV · Жизнь в потоке и миссия',
      title: 'Проводник для женщин, готовых к новому уровню жизни',
      text: 'Сегодня я живу в согласии с собой, путешествую, выбираю лучшее без чувства вины и веду за собой женщин. Мой авторский интенсив «Раскрытие женственности» и личная онлайн-работа объединяют всё, что дало результат мне и моим клиенткам: глубокую психологию, денежный коучинг и бережную поддержку.',
      quote: '«Мой путь доказал: когда женщина возвращается в свой поток, мир отвечает ей щедростью».',
      img: 'img/p8.jpg',
      pos: '55% 28%',
      alt: 'Гульжан улыбается за столиком на фоне вертолёта и гор'
    }
  ];

  let activeChapter = 0;
  const tabButtons = document.querySelectorAll('[data-chapter-index]');
  const chImg = document.getElementById('chapter-img');
  const chNum = document.getElementById('chapter-num');
  const chTitle = document.getElementById('chapter-title');
  const chText = document.getElementById('chapter-text');
  const chQuote = document.getElementById('chapter-quote');
  const chCounter = document.getElementById('chapter-counter');
  const prevBtn = document.getElementById('chapter-prev');
  const nextBtn = document.getElementById('chapter-next');

  function renderChapter(index) {
    activeChapter = (index + chapters.length) % chapters.length;
    const data = chapters[activeChapter];

    tabButtons.forEach((btn, idx) => {
      const isActive = idx === activeChapter;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    if (chImg) {
      chImg.style.opacity = '0.35';
      setTimeout(() => {
        chImg.src = data.img;
        chImg.style.objectPosition = data.pos;
        chImg.alt = data.alt;
        chImg.style.opacity = '1';
      }, 130);
    }
    if (chNum) chNum.textContent = data.num;
    if (chTitle) chTitle.textContent = data.title;
    if (chText) chText.textContent = data.text;
    if (chQuote) chQuote.textContent = data.quote;
    if (chCounter) chCounter.textContent = `0${activeChapter + 1} / 0${chapters.length}`;
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-chapter-index'));
      renderChapter(idx);
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => renderChapter(activeChapter - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderChapter(activeChapter + 1));

  /* 3. Interactive Express Diagnostic */
  const diagnostics = [
    {
      title: 'Синдром «стеклянного потолка» и усталость от гиперконтроля',
      body: 'Когда вы привыкли полагаться только на сверхусилия, психика начинает воспринимать рост дохода как рост нагрузки — и незаметно блокирует новые деньги. Нам важно снять внутренний запрет на лёгкость и перестроить убеждение «большие деньги = тяжёлый труд».',
      format: 'Личная онлайн-работа 1:1 по денежным убеждениям',
      dm: 'Привет, Гульжан! Прошла диагностику на сайте: узнала себя в том, что много работаю, но упираюсь в финансовый потолок. Хочу записаться на личную онлайн-работу ✨'
    },
    {
      title: 'Блок на принятие и запрет ставить себя на первое место',
      body: 'Чувство вины при тратах на себя и неловкость от подарков или комплиментов говорят о том, что ваша внутренняя «ёмкость принятия» зажата. Раскрывая самоценность и чувственность, вы возвращаете себе естественное право принимать заботу, любовь и финансы.',
      format: 'Интенсив «Раскрытие женственности»',
      dm: 'Привет, Гульжан! На сайте откликнулась тема принятия и разрешения себе большего. Расскажи, пожалуйста, как попасть на интенсив «Раскрытие женственности» 🌸'
    },
    {
      title: 'Жизнь на «мужских энергиях» и потеря контакта с желаниями',
      body: 'Постоянный режим «я сама» истощает женский ресурс: пропадает блеск в глазах, игривость и ощущение потока. Возвращение в женское состояние начинается с тела, снятия эмоциональной брони и бережного восстановления вашего внутреннего источника энергии.',
      format: 'Интенсив «Раскрытие женственности»',
      dm: 'Привет, Гульжан! Чувствую, что устала всё контролировать и хочу вернуть лёгкость и женскую энергию. Хочу на интенсив «Раскрытие женственности» ✨'
    },
    {
      title: 'Страх масштаба, проявленности и нового финансового уровня',
      body: 'За страхом назвать достойную цену или выйти в масштаб часто стоят глубинные подсознательные сценарии безопасности («не высовывайся», «большие деньги опасны»). В индивидуальной терапии онлайн мы точечно убираем этот корень за несколько сессий.',
      format: 'Личная онлайн-работа с психологом / коучем',
      dm: 'Привет, Гульжан! Хочу проработать страх масштаба и денежные убеждения в личной онлайн-работе с тобой. Как можно записаться?'
    }
  ];

  const promptOptions = document.querySelectorAll('[data-diag-index]');
  const diagTitle = document.getElementById('diag-result-title');
  const diagBody = document.getElementById('diag-result-body');
  const diagFormat = document.getElementById('diag-result-format');
  const diagCta = document.getElementById('diag-result-cta');
  let currentDiagDm = diagnostics[0].dm;

  promptOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-diag-index'));
      const item = diagnostics[idx];
      if (!item) return;

      promptOptions.forEach((b) => {
        b.classList.toggle('is-selected', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });

      if (diagTitle) diagTitle.textContent = item.title;
      if (diagBody) diagBody.textContent = item.body;
      if (diagFormat) diagFormat.textContent = item.format;
      currentDiagDm = item.dm;
    });
  });

  if (diagCta) {
    diagCta.addEventListener('click', () => {
      openBookingModal('Ваш персональный запрос', currentDiagDm);
    });
  }

  /* 4. FAQ Accordion */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const t = other.querySelector('.faq-trigger');
        const p = other.querySelector('.faq-panel');
        if (t) t.setAttribute('aria-expanded', 'false');
        if (p) p.style.maxHeight = '0px';
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* 5. Booking Concierge Modal (Copy DM + Open @gulzhan_potok) */
  const bookingModal = document.getElementById('booking-modal');
  const modalTitle = document.getElementById('booking-modal-title');
  const messageInput = document.getElementById('booking-message-input');
  const copyOpenBtn = document.getElementById('btn-copy-and-open');
  const copyOnlyBtn = document.getElementById('btn-copy-only');
  const copyToast = document.getElementById('copy-toast');
  const modalCloseBtn = document.getElementById('booking-modal-close');

  const presetMessages = {
    intensive: {
      heading: 'Запись на интенсив «Раскрытие женственности»',
      text: 'Привет, Гульжан! Пришла с вашего сайта 🌸 Хочу узнать подробности и записаться на интенсив «Раскрытие женственности».'
    },
    personal: {
      heading: 'Запись на личную онлайн-работу',
      text: 'Привет, Гульжан! Пришла с вашего сайта ✨ Хочу записаться на личную онлайн-консультацию (психология / денежные убеждения). Подскажите свободные окошки.'
    },
    general: {
      heading: 'Написать Гульжан в Instagram',
      text: 'Привет, Гульжан! Пришла с вашего сайта-визитки ✨ Подскажите, с какого формата лучше начать работу с вами?'
    }
  };

  function openBookingModal(headingText, messageText) {
    if (!bookingModal) return;
    if (modalTitle) modalTitle.textContent = headingText;
    if (messageInput) messageInput.value = messageText;
    if (copyToast) copyToast.textContent = '';
    bookingModal.classList.add('is-open');
    bookingModal.setAttribute('aria-hidden', 'false');
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove('is-open');
    bookingModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-booking]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const key = trigger.getAttribute('data-booking') || 'general';
      const preset = presetMessages[key] || presetMessages.general;
      openBookingModal(preset.heading, preset.text);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeBookingModal);
  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeBookingModal();
    });
  }

  async function copyMessage() {
    if (!messageInput) return false;
    try {
      await navigator.clipboard.writeText(messageInput.value);
      if (copyToast) {
        copyToast.textContent = 'Текст сообщения скопирован — просто вставьте его в Direct @gulzhan_potok';
      }
      return true;
    } catch (_) {
      messageInput.select();
      document.execCommand('copy');
      if (copyToast) {
        copyToast.textContent = 'Текст скопирован — вставьте его в Direct @gulzhan_potok';
      }
      return true;
    }
  }

  if (copyOnlyBtn) {
    copyOnlyBtn.addEventListener('click', () => {
      copyMessage();
    });
  }

  if (copyOpenBtn) {
    copyOpenBtn.addEventListener('click', async () => {
      await copyMessage();
      window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer');
    });
  }

  /* 6. Lookbook Photo Lightbox */
  const lightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('[data-lightbox-src]').forEach((card) => {
    card.addEventListener('click', () => {
      const src = card.getAttribute('data-lightbox-src');
      const alt = card.getAttribute('data-lightbox-alt') || 'Гульжан';
      if (!lightbox || !lightboxImg || !src) return;
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingModal();
      closeLightbox();
    }
  });

  /* 7. Scroll Reveal Observer */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();
