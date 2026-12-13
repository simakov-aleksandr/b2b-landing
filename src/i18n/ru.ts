/**
 * Russian copy of the landing page, grouped by section. Markup never holds copy:
 * an English version will be a module of the same shape.
 * Non-breaking spaces are written as \u00A0.
 */
export const ru = {
  meta: {
    title:
      "Александр Симаков — автоматизация для предпринимателей в\u00A0Будапеште и\u00A0ЕС",
    description:
      "Создаю автоматизации, которые сами сверяют цены с\u00A0поставщиком, собирают счета из\u00A0почты для\u00A0бухгалтера и\u00A0обновляют данные в\u00A0ваших сервисах.",
  },
  header: {
    logo: "simakov.dev",
    navLabel: "Разделы",
    /** Keys are the ids of the sections the links lead to, in nav order. */
    nav: {
      how: "Как работаем",
      prices: "Цены",
      product: "Для фаундеров",
      about: "Обо мне",
      contacts: "Контакты",
    },
    menuLabel: "Меню",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
  },
  firstScreen: {
    name: "СИМАКОВ",
    kicker:
      "Автоматизация для предпринимателей и\u00A0небольших компаний в\u00A0Будапеште и\u00A0ЕС",
    title: "Настраиваю то, что должно работать само",
    lead: "Создаю автоматизации, которые сами сверяют цены с\u00A0поставщиком, собирают счета из\u00A0почты для\u00A0бухгалтера и\u00A0обновляют данные в\u00A0ваших сервисах. Если вашей задаче хватит ChatGPT, скажу об\u00A0этом на\u00A0первом звонке.",
    portraitAlt: "Александр Симаков",
  },
  contactPair: {
    telegram: "Написать в\u00A0Telegram",
    booking: "Выбрать время звонка",
    caption:
      "Бесплатный звонок на\u00A030\u00A0минут, запись через Google Calendar.",
  },
} as const;
