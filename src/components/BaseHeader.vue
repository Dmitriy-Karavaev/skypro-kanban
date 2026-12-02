<template>
  <header class="header">
    <div class="container">
      <div class="header__block">
        <RouterLink to="/" class="header__logo">
          <img src="@/assets/logo.png" alt="Skypro" />
        </RouterLink>
        <nav class="header__nav">
          <RouterLink to="/card/add" class="header__btn-main-new">
            Создать новую задачу
          </RouterLink>
          <a href="#" ref="userLink" class="header__user" @click.prevent="togglePopup">
            {{ user.name }}
          </a>
          <div v-if="isPopupOpen" ref="popup" class="header__pop-user-set">
            <p class="pop-user-set__name">{{ user.name }}</p>
            <p class="pop-user-set__mail">{{ user.login }}</p>
            <div class="pop-user-set__theme">
              <p>Тёмная тема</p>
              <input v-model="themeModel" type="checkbox" class="checkbox" />
            </div>
            <button type="button" @click="logout">Выйти</button>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';

const emit = defineEmits(['open-exit']);

const isPopupOpen = ref(false);
const popup = ref(null);
const userLink = ref(null);

const user = ref(JSON.parse(localStorage.getItem('userInfo') || 'null') || {});

function togglePopup() {
  isPopupOpen.value = !isPopupOpen.value;
}

function handleClickOutside(event) {
  if (
    isPopupOpen.value &&
    popup.value &&
    !popup.value.contains(event.target) &&
    userLink.value &&
    !userLink.value.contains(event.target)
  ) {
    isPopupOpen.value = false;
  }
}

function logout() {
  isPopupOpen.value = false;
  emit('open-exit');
}

/* ---------- тёмная тема ---------- */

const isDarkTheme = ref(localStorage.getItem('theme') === 'dark');

document.documentElement.dataset.theme = isDarkTheme.value ? 'dark' : 'light';

const themeModel = computed({
  get: () => isDarkTheme.value,
  set: (value) => {
    isDarkTheme.value = value;
    localStorage.setItem('theme', value ? 'dark' : 'light');
    document.documentElement.dataset.theme = value ? 'dark' : 'light';
  },
});

onMounted(() => document.addEventListener('click', handleClickOutside));
onBeforeUnmount(() => document.removeEventListener('click', handleClickOutside));
</script>

<style scoped>
.container {
  max-width: 1260px;
  width: 100%;
  margin: 0 auto;
  padding: 0 30px;
}

.header {
  width: 100%;
  background: var(--color-bg-card);
}

.header__block {
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  padding: 0 10px;
}

.header__logo img {
  width: 85px;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 20px;
  position: relative;
}

.header__btn-main-new {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 178px;
  height: 30px;
  padding: 10px 14px;
  margin-right: 20px;
  border: none;
  border-radius: 4px;
  background: var(--color-primary);
  color: var(--color-white);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.header__btn-main-new:hover {
  background: var(--color-primary-hover);
}

.header__user {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 20px;
  font-size: 14px;
  line-height: 20px;
  color: var(--color-primary);
  text-decoration: none;
}

.header__user::after {
  content: '';
  width: 6px;
  height: 6px;
  border-left: 1.9px solid var(--color-primary);
  border-bottom: 1.9px solid var(--color-primary);
  transform: rotate(-45deg);
}

.header__user:hover {
  color: var(--color-primary-hover);
}

.header__user:hover::after {
  border-left-color: var(--color-primary-hover);
  border-bottom-color: var(--color-primary-hover);
}

.header__pop-user-set {
  position: absolute;
  top: 61px;
  right: 0;
  width: 213px;
  height: 205px;
  padding: 34px;
  border: 0.7px solid var(--color-input-border);
  border-radius: 10px;
  background: var(--color-bg-card);
  box-shadow: var(--shadow-popup);
  text-align: center;
  z-index: 2;
}

.pop-user-set__name {
  margin-bottom: 4px;
  font-size: 14px;
  font-weight: 500;
}

.pop-user-set__mail {
  margin-bottom: 10px;
  font-size: 14px;
  color: var(--color-text-muted);
}

.pop-user-set__theme {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30px;
  font-size: 14px;
}

.pop-user-set__theme input {
  position: relative;
  width: 24px;
  height: 13px;
  border-radius: 100px;
  background: var(--color-bg-main);
  appearance: none;
  cursor: pointer;
}

.pop-user-set__theme input::before {
  content: '';
  position: absolute;
  top: 1px;
  left: 1px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--color-text-muted);
  transition: 0.5s;
}

.pop-user-set__theme input:checked::before {
  left: 12px;
}

.header__pop-user-set button {
  width: 72px;
  height: 30px;
  background: transparent;
  border: 1px solid var(--color-primary);
  border-radius: 4px;
  color: var(--color-primary);
  cursor: pointer;
}

@media screen and (max-width: 660px) {
  .header__block {
    flex-wrap: wrap;
    gap: 10px;
  }

  .header__nav {
    margin-left: auto;
    gap: 10px;
  }
}
</style>
