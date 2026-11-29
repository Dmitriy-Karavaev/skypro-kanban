<template>
  <div class="overlay" @click.self="$emit('close')">
    <div class="modal">
      <h2 class="modal__title">Выйти из аккаунта?</h2>
      <div class="modal__actions">
        <button class="modal__button modal__button--yes" @click="$emit('confirm')">
          Да, выйти
        </button>
        <button class="modal__button modal__button--no" @click="$emit('close')">
          Нет, остаться
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineEmits(['close', 'confirm']);
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-overlay, rgba(0, 0, 0, 0.4));
}

.modal {
  width: 370px;
  padding: 50px 60px;
  border: 0.7px solid #D4DBE5;
  border-radius: 10px;
  background: #FFFFFF;
  box-shadow: 0px 4px 67px -12px rgba(0, 0, 0, 0.13);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.modal__title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text, #000000);
}

.modal__actions {
  display: flex;
  gap: 7px;
  width: 100%;
}

.modal__button {
  flex: 1;
  height: 30px;
  padding: 0 10px;
  border: 0.7px solid var(--color-primary);
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500; 
  font-family: inherit;
  cursor: pointer;
  transition: background 0.2s;
}

.modal__button--yes {
  background: var(--color-primary);
  color: var(--color-white);
}

.modal__button--yes:hover {
  background: var(--color-primary-hover);
}

.modal__button--no {
  background: transparent;
  color: var(--color-primary);
}

.modal__button--no:hover {
  background: var(--color-primary);
  color: var(--color-white);
}
</style>
