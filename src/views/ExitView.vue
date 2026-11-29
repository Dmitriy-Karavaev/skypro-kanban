<template>
  <div class="modal-overlay" @click.self="cancelExit">
    <div class="modal-exit">
      <h3 class="modal-exit__ttl">Выйти из аккаунта?</h3>
      <div class="modal-exit__actions">
        <button class="modal-exit__btn _hover01" type="button" @click="confirmExit">
          Да, выйти
        </button>
        <button class="modal-exit__btn modal-exit__btn--cancel" type="button" @click="cancelExit">
          Нет, остаться
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['close', 'confirm']);

function confirmExit() {
  emit('confirm');
}

function cancelExit() {
  emit('close');
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-exit {
  background-color: #FFFFFF;
  width: 370px;
  height: 180px;
  padding: 50px 60px;
  border-radius: 10px;
  border: 0.7px solid #D4DBE5;
  box-shadow: 0 4px 67px -12px rgba(0, 0, 0, 0.13);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.modal-exit__ttl {
  color: var(--color-text, #000);
  font-size: 20px;
  font-weight: 700;
  text-align: center;
}

.modal-exit__actions {
  display: flex;
  gap: 10px;
}

.modal-exit__btn {
  height: 30px;
  padding: 0 20px;
  border: none;
  border-radius: 4px;
  background-color: var(--color-primary, #565EEF);
  color: var(--color-white, #FFFFFF);
  font-size: 14px;
}

.modal-exit__btn--cancel {
  background-color: #FFFFFF;
  border: 0.7px solid var(--color-primary, #565EEF);
  color: var(--color-primary, #565EEF);
}

.modal-exit__btn--cancel:hover {
  background-color: var(--color-primary, #565EEF);
  color: var(--color-white, #FFFFFF);
}
</style>
