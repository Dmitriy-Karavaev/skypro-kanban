<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="not-found">
    <div class="not-found__card">
      <p class="not-found__code">404</p>
      <h1 class="not-found__title">Страница не найдена</h1>
      <p class="not-found__text">
        Похоже, такой страницы не существует. Проверьте адрес
        или вернитесь на главную — там ваши задачи ждут вас.
      </p>
      <RouterLink to="/" class="not-found__button">На главную</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: #f1f1f1;
}

.not-found__card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: 360px;
  padding: 40px 48px;
  background: #ffffff;
  border-radius: 10px;
  text-align: center;
}

.not-found__code {
  margin: 0;
  font-size: 64px;
  font-weight: 700;
  line-height: 1;
  color: #655cf0;
}

.not-found__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #000000;
}

.not-found__text {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: #94a6be;
}

.not-found__button {
  margin-top: 8px;
  padding: 12px 32px;
  border-radius: 4px;
  background: #655cf0;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s;
}

.not-found__button:hover {
  background: #554dc7;
}
</style>
