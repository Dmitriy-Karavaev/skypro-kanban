<template>
  <div class="wrapper">
    <div class="modal__block">
      <form class="modal__form-login" novalidate @submit.prevent="onSubmit">
        <h2 class="modal__title">Вход</h2>
        <div class="modal__fields">
          <input id="loginEmail" v-model.trim="email" class="modal__input"
            :class="{ 'modal__input--error': emailError }" type="email" name="email" autocomplete="email"
            placeholder="Эл. почта" @input="validate" />
          <p v-if="emailError" class="modal__error">{{ emailError }}</p>
          <input id="loginPassword" v-model="password" class="modal__input"
            :class="{ 'modal__input--error': passwordError }" type="password" name="password"
            autocomplete="current-password" placeholder="Пароль" @input="validate" />
          <p v-if="passwordError" class="modal__error">{{ passwordError }}</p>
        </div>
        <p v-if="serverError" class="modal__error">{{ serverError }}</p>
        <button class="modal__btn-enter _hover01" type="submit" :disabled="isSubmitting || isFormInvalid">
          {{ isSubmitting ? 'Входим...' : 'Войти' }}
        </button>
        <p class="modal__reg-hint">
          Не зарегистрированы?
          <RouterLink to="/register" class="modal__reg-link"> Зарегистрируйтесь здесь </RouterLink>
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

const email = ref('')
const password = ref('')
const emailError = ref('')
const passwordError = ref('')
const serverError = ref('')
const isSubmitting = ref(false)

const isFormInvalid = computed(() =>
  Boolean(emailError.value || passwordError.value),
)

function validate() {
  emailError.value =
    !email.value || !/^\S+@\S+\.\S+$/.test(email.value) ? 'Введите верные данные' : ''
  passwordError.value = !password.value ? 'Введите пароль' : ''
}

async function onSubmit() {
  validate()
  serverError.value = ''
  if (isFormInvalid.value) return

  isSubmitting.value = true
  try {
    const data = await authApi.login({
      login: email.value,
      password: password.value,
    })

    if (data?.user) {
      setUser(data.user)
      router.push('/')
    } else {
      serverError.value = 'Не удалось войти. Попробуйте ещё раз'
    }
  } catch (e) {
    console.error('Ошибка входа:', e)
    serverError.value = e.message || 'Не удалось войти. Попробуйте ещё раз'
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
  background-color: var(--color-bg-card, #ffffff);
  border: 0.7px solid #d4dbe5;
  border-radius: 10px;
  padding: 50px 60px;
  box-shadow: 0 4px 67px -12px rgba(0, 0, 0, 0.13);
}

.modal__form-login {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.modal__title {
  font-size: 20px;
  font-weight: 700;
  text-align: center;
  line-height: 150%;
  letter-spacing: -0.03em;
}

.modal__fields {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.modal__input {
  width: 100%;
  height: 30px;
  padding: 8px 10px;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  border-radius: 8px;
  outline: none;
  background: transparent;
  outline: none;
  color: var(--color-text, #000);
  font-size: 14px;
  font-family: inherit;
}

.modal__input::placeholder {
  color: #94a6be;
}

.modal__input:focus {
  border-color: var(--color-primary, #565eef);
}

.modal__input--error {
  border-color: #f84d4d;
}

.modal__error {
  color: #f84d4d;
  font-size: 12px;
  text-align: center;
}

.modal__btn-enter {
  width: 100%;
  height: 30px;
  padding: 8px 10px;
  border: none;
  border-radius: 4px;
  background-color: var(--color-primary, #565eef);
  color: #ffffff;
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
  color: #565eef;
  text-decoration: underline;
}
</style>
