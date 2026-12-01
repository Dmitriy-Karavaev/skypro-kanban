<template>
  <div class="layout">
    <RouterView />
  </div>
</template>

<script setup>
import { provide, ref } from 'vue';
import { RouterView } from 'vue-router';

const userInfo = ref(readSavedUser());

function readSavedUser() {
  try {
    const saved = localStorage.getItem('userInfo');
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    console.error('ошибка чтения userInfo:', e);
    return null;
  }
}

function setUserInfo(value) {
  userInfo.value = value;
  try {
    localStorage.setItem('userInfo', JSON.stringify(value));
    const token = value?.token || value?.user?.token;
    if (token) localStorage.setItem('token', token);
  } catch (e) {
    console.error('ошибка записи userInfo:', e);
  }
}

function removeUserInfo() {
  userInfo.value = null;
  try {
    localStorage.removeItem('userInfo');
    localStorage.removeItem('token');
  } catch (e) {
    console.error('ошибка удаления userInfo:', e);
  }
}

provide('auth', {
  user: userInfo,
  setUser: setUserInfo,
  removeUser: removeUserInfo,
});
</script>

<style scoped>
.layout {
  min-height: 100vh;
}
</style>
