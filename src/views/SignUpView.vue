<template>
  <div class="wrapper">
    <div class="modal__block">
      <form class="modal__form-signup" novalidate @submit.prevent="onSubmit">
        <h2 class="modal__title">Регистрация</h2>
        <div class="modal__fields">
          <input
            id="regName"
            v-model.trim="name"
            class="modal__input"
            :class="{ 'modal__input--error': nameError }"
            type="text"
            name="name"
            autocomplete="name"
            placeholder="Имя"
            @input="validate"
          />
          <p v-if="nameError" class="modal__error">{{ nameError }}</p>
          <input
            id="regEmail"
            v-model.trim="email"
            class="modal__input"
            :class="{ 'modal__input--error': emailError }"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="Эл. почта"
            @input="validate"
          />
          <p v-if="emailError" class="modal__error">{{ emailError }}</p>
          <input
            id="regPassword"
            v-model="password"
            class="modal__input"
            :class="{ 'modal__input--error': passwordError }"
            type="password"
            name="password"
            autocomplete="new-password"
            placeholder="Пароль"
            @input="validate"
          />
          <p v-if="passwordError" class="modal__error">{{ passwordError }}</p>
        </div>
        <p v-if="formError" class="modal__error">{{ formError }}</p>
        <button
          class="modal__btn-enter _hover01"
          type="submit"
          :disabled="isSubmitting || isFormInvalid"
        >
          {{ isSubmitting ? 'Регистрируем...' : 'Зарегистрироваться' }}
        </button>
        <p class="modal__reg-hint">
          Уже есть аккаунт?
          <RouterLink to="/login" class="modal__reg-link">Войдите здесь</RouterLink>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { authApi } from '../services/auth'

const router = useRouter()

const { setUser } = inject('auth')

const name = ref('')
const email = ref('')
const password = ref('')
const nameError = ref('')
const emailError = ref('')
const passwordError = ref('')
const formError = ref('')
const isSubmitting = ref(false)

const isFormInvalid = computed(() =>
  Boolean(nameError.value || emailError.value || passwordError.value),
)

function validate() {
  formError.value = ''
  nameError.value = !name.value ? 'Введите имя' : ''
  emailError.value =
    !email.value || !/^\S+@\S+\.\S+$/.test(email.value) ? 'Введите верные данные' : ''
  passwordError.value = !password.value ? 'Введите пароль' : ''
}

async function onSubmit() {
  validate()
  if (isFormInvalid.value) return

  isSubmitting.value = true
  try {
    const data = await authApi.register({
      login: email.value,
      name: name.value,
      password: password.value,
    })

    if (data?.user) {
      setUser(data.user)
      router.push('/')
    } else {
      formError.value = 'Не удалось зарегистрироваться. Попробуйте ещё раз'
    }
  } catch (e) {
    console.error('Ошибка регистрации:', e)
    formError.value = e.message || 'Не удалось зарегистрироваться. Попробуйте ещё раз'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.wrapper {
  min-height: 100vh;
  background: var(--color-bg-main);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal__block {
  width: 368px;
  background-color: #ffffff;
  border: 0.7px solid #d4dbe5;
  border-radius: 10px;
  padding: 50px 60px;
  box-shadow: 0 4px 67px -12px rgba(0, 0, 0, 0.13);
}

.modal__form-signup {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.modal__title {
  color: var(--color-text, #000);
  font-size: 20px;
  font-weight: 700;
  text-align: center;
}

.modal__fields {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.modal__input {
  width: 100%;
  height: 30px;
  padding: 0 16px;
  background: transparent;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  outline: none;
  color: var(--color-text, #000);
}

.modal__input::placeholder {
  color: #94a6be;
}

.modal__input:focus {
  border-color: var(--color-primary, #565eef);
}

.modal__input--error {
  border-color: #ff6596;
}

.modal__error {
  color: #ff6596;
  font-size: 12px;
  text-align: center;
}

.modal__btn-enter {
  width: 100%;
  height: 30px;
  background: var(--color-primary, #565eef);
  border: none;
  border-radius: 4px;
  color: var(--color-white, #ffffff);
  font-size: 14px;
}

.modal__btn-enter:disabled {
  background-color: #94a6be;
  cursor: not-allowed;
}

.modal__reg-hint {
  font-size: 12px;
  color: #94a6be;
  text-align: center;
}

.modal__reg-link {
  color: var(--color-primary, #565eef);
  text-decoration: underline;
}
</style>
