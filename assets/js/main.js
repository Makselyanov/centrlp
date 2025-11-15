// Основной файл скриптов CentrLP
// Подключите здесь цели Яндекс.Метрики. Пример:
// ym(YOUR_METRIKA_ID, 'reachGoal', 'phone_click');
// Для удобства у элементов добавлены data-metric атрибуты.

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('[data-action="toggle-nav"]');
  const navMenu = document.querySelector('[data-element="nav-menu"]');
  const ctaButtons = document.querySelectorAll('.btn-primary');
  const parallaxHero = document.querySelector('[data-parallax]');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', navMenu.classList.contains('active'));
    });
  }

  // Упрощение анимации на мобильных
  const reduceMotionQuery = window.matchMedia('(max-width: 768px)');
  if (reduceMotionQuery.matches) {
    ctaButtons.forEach((button) => button.classList.add('no-pulse'));
  }

  // Параллакс для hero-блока
  if (parallaxHero) {
    window.addEventListener('scroll', () => {
      const offset = window.scrollY * 0.15;
      parallaxHero.style.backgroundPosition = `center ${offset}px`;
    });
  }

  // Обработка форм: имитация отправки и показ сообщения благодарности
  const forms = document.querySelectorAll('form[data-form="lead"]');
  forms.forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const requiredCheckboxes = form.querySelectorAll('input[type="checkbox"][required]');
      for (const checkbox of requiredCheckboxes) {
        if (!checkbox.checked) {
          checkbox.focus();
          return;
        }
      }

      // Подключите сюда отправку в CRM или почту
      // fetch('/api/send', { method: 'POST', body: new FormData(form) });

      form.reset();

      const success = form.parentElement.querySelector('.form-success');
      if (success) {
        success.classList.add('active');
        success.setAttribute('tabindex', '-1');
        success.focus();
      }

      // Пример вызова цели Метрики
      // ym(YOUR_METRIKA_ID, 'reachGoal', 'form_submit');
    });
  });

  // Пример обработчиков для Метрики
  const phoneLinks = document.querySelectorAll('[data-metric="phone-click"]');
  phoneLinks.forEach((phone) => {
    phone.addEventListener('click', () => {
      // ym(YOUR_METRIKA_ID, 'reachGoal', 'phone_click');
    });
  });

  const messengerLinks = document.querySelectorAll('[data-metric="messenger-click"]');
  messengerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      // ym(YOUR_METRIKA_ID, 'reachGoal', 'messenger_click');
    });
  });
});
