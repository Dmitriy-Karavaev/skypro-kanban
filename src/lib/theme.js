// Палитра темы проекта
export const theme = {
  // фон и поверхности
  'color-bg': '#F1F1F1', // фон страницы
  'color-bg-main': '#F4F5F6', // фон полей ввода
  'color-bg-header': '#F9FAFB', // фон шапки
  'color-bg-column': '#F0F0F0', // фон колонок
  'color-bg-card': '#FFFFFF', // карточки и модалки
  'color-input-border': 'rgba(148, 166, 190, 0.4)', // границы полей ввода

  // текст
  'color-text': '#151515',
  'color-text-muted': '#94A6BE',

  // акценты и действия
  'color-primary': '#565EEF',
  'color-primary-hover': '#33399B',
  'color-danger': '#EA4949',

  // вспомогательные
  'color-white': '#FFFFFF',
  'color-border-light': '#E7E7E7',
  'color-overlay': 'rgba(0, 0, 0, 0.4)',
  'color-primary-fade': 'rgba(86, 94, 239, 0.2)',

  // тени
  'shadow-popup': '0px 10px 39px rgba(26, 56, 101, 0.21)',
  'shadow-block': '0px 4px 22px rgba(0, 0, 0, 0.1)',

  // плашки тем: фон и цвет текста по отдельности
  'topic-orange-bg': '#FFE4CB',
  'topic-orange-text': '#ECA43E',
  'topic-green-bg': '#D3F2E2',
  'topic-green-text': '#3FBB73',
  'topic-purple-bg': '#F2DEFF',
  'topic-purple-text': '#9A48F1',
}

// Цвета плашек тем — пара «фон + текст» для подстановки через :style
export const topicColors = {
  'Web Design': {
    backgroundColor: 'var(--topic-orange-bg)',
    color: 'var(--topic-orange-text)',
  },
  Research: {
    backgroundColor: 'var(--topic-green-bg)',
    color: 'var(--topic-green-text)',
  },
  Copywriting: {
    backgroundColor: 'var(--topic-purple-bg)',
    color: 'var(--topic-purple-text)',
  },
}

export const darkTheme = {
  'color-bg': '#151515',
  'color-bg-main': '#232323',
  'color-bg-header': '#1E1E1E',
  'color-bg-column': '#202020',
  'color-bg-card': '#2A2A2A',
  'color-input-border': 'rgba(148, 166, 190, 0.25)',
  'color-text': '#F1F1F1',
  'color-text-muted': '#7A8A9E',
  'color-primary': '#565EEF',
  'color-primary-hover': '#33399B',
  'color-danger': '#EA4949',
  'color-white': '#FFFFFF',
  'color-border-light': '#3A3A3A',
  'color-overlay': 'rgba(0, 0, 0, 0.6)',
  'color-primary-fade': 'rgba(86, 94, 239, 0.35)',
  'shadow-popup': '0px 10px 39px rgba(0, 0, 0, 0.5)',
  'shadow-block': '0px 4px 22px rgba(0, 0, 0, 0.4)',
  // плашки тем в тёмной теме — приглушённые
  'topic-orange-bg': 'rgba(236, 164, 62, 0.25)',
  'topic-orange-text': '#ECA43E',
  'topic-green-bg': 'rgba(63, 187, 115, 0.25)',
  'topic-green-text': '#3FBB73',
  'topic-purple-bg': 'rgba(154, 72, 241, 0.25)',
  'topic-purple-text': '#B78AF6',
}

export function applyTheme(isDark) {
  const palette = isDark ? darkTheme : theme
  const root = document.documentElement
  for (const [name, value] of Object.entries(palette)) {
    root.style.setProperty(`--${name}`, value)
  }
}
