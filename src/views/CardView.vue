<template>
  <div class="modal-overlay" @click.self="close">
    <div v-if="card" class="pop-browse__block">
      <!-- Шапка: название + пилюля категории -->
      <div class="pop-browse__top-block">
        <h3 v-if="!editing" class="pop-browse__ttl">
          {{ card.title }}
        </h3>
        <input
          v-else
          id="card-title"
          name="title"
          v-model.trim="form.title"
          class="pop-browse__ttl-input"
          type="text"
          placeholder="Название задачи"
        />
        <span class="categories__theme" :class="topicClassOf(card.topic)">
          <p>{{ card.topic }}</p>
        </span>
      </div>

      <!-- Блок «Статус» -->
      <div class="status">
        <p class="status__p subttl">Статус</p>
        <div v-if="!editing" class="status__themes">
          <div class="status__theme">
            <p>{{ card.status }}</p>
          </div>
        </div>
        <div v-else class="status__themes">
          <button
            v-for="item in statuses"
            :key="item"
            type="button"
            class="status__theme status__theme-btn"
            :class="{ _active: form.status === item }"
            @click="selectStatus(item)"
          >
            <p>{{ item }}</p>
          </button>
        </div>
      </div>

      <!-- Описание + Даты -->
      <div class="pop-browse__wrap">
        <div class="pop-browse__form">
          <p class="subttl">Описание задачи</p>
          <div v-if="!editing" class="form-browse__area">
            {{ description }}
          </div>
          <textarea
            v-else
            id="card-description"
            name="description"
            v-model="form.description"
            class="form-browse__area"
            placeholder="Введите описание задачи..."
          ></textarea>
          <p v-if="editing && formError" class="form-error">{{ formError }}</p>
        </div>

        <div class="pop-browse__dates">
          <p class="subttl">Даты</p>
          <div class="status__themes">
            <div v-if="!editing" class="status__theme">
              <p>{{ card.date }}</p>
            </div>
            <input
              v-else
              id="card-deadline"
              name="deadline"
              v-model="form.date"
              class="status__date-input"
              type="date"
            />
          </div>
        </div>
      </div>

      <!-- Футер -->
      <div class="pop-browse__footer">
        <div class="pop-browse__footer-group">
          <template v-if="!editing">
            <button class="_btn-bg _hover01" type="button" :disabled="isSaving" @click="startEdit">
              Редактировать
            </button>
            <button
              class="_btn-bor _hover03"
              type="button"
              :disabled="isSaving"
              @click="removeCard"
            >
              Удалить задачу
            </button>
          </template>
          <template v-else>
            <button class="_btn-bg _hover01" type="button" :disabled="isSaving" @click="saveEdit">
              {{ isSaving ? 'Сохраняем...' : 'Сохранить' }}
            </button>
            <button
              class="_btn-bor _hover03"
              type="button"
              :disabled="isSaving"
              @click="cancelEdit"
            >
              Отменить
            </button>
            <button
              class="_btn-bor _hover03"
              type="button"
              :disabled="isSaving"
              @click="removeCard"
            >
              Удалить задачу
            </button>
          </template>
          <p v-if="serverError" class="form-error">{{ serverError }}</p>
        </div>
        <button class="_btn-bg" type="button" @click="close">Закрыть</button>
      </div>
    </div>

    <p v-else class="not-found">Карточка не найдена</p>
  </div>
</template>

<script setup>
import { computed, inject, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { columnTitles } from '@/lib/data'
import { updateCard, removeCard as removeCardApi } from '@/lib/store'

const route = useRoute()
const router = useRouter()

const { tasks } = inject('tasksData')

const statuses = [...columnTitles]

const card = computed(() => tasks.value.find((item) => String(item.id) === route.params.id))

const editing = ref(false)
const formError = ref('')
const serverError = ref('')
const isSaving = ref(false)
const form = reactive({
  title: '',
  description: '',
  topic: '',
  date: '',
  status: '',
})

function topicClassOf(topic) {
  switch (topic) {
    case 'Web Design':
      return '_orange'
    case 'Research':
      return '_green'
    case 'Copywriting':
      return '_purple'
    default:
      return ''
  }
}

const description = computed(() => card.value?.description ?? 'Описание пока не заполнено')

function toIsoDate(dmy) {
  if (!dmy) return ''
  const parts = dmy.split('.')
  if (parts.length !== 3) return ''
  const [d, m, y] = parts
  const year = y.length === 2 ? `20${y}` : y
  return `${year}-${m}-${d}`
}

function close() {
  router.push('/')
}

function startEdit() {
  form.title = card.value.title
  form.description = card.value.description || ''
  form.topic = card.value.topic
  form.date = toIsoDate(card.value.date)
  form.status = card.value.status
  formError.value = ''
  serverError.value = ''
  editing.value = true
}

function cancelEdit() {
  editing.value = false
  formError.value = ''
  serverError.value = ''
}

function selectStatus(item) {
  form.status = item
}

async function saveEdit() {
  if (!form.title) {
    formError.value = 'Введите название задачи'
    return
  }
  if (!form.date) {
    formError.value = 'Выберите срок исполнения'
    return
  }

  isSaving.value = true
  serverError.value = ''
  try {
    const newTasks = await updateCard(card.value.id, {
      title: form.title,
      description: form.description,
      topic: form.topic,
      status: form.status,
      date: form.date,
    })
    if (newTasks) tasks.value = newTasks
    editing.value = false
  } catch (e) {
    serverError.value = e.message
  } finally {
    isSaving.value = false
  }
}

async function removeCard() {
  isSaving.value = true
  serverError.value = ''
  try {
    const newTasks = await removeCardApi(card.value.id)
    if (newTasks) tasks.value = newTasks
    router.push('/')
  } catch (e) {
    serverError.value = e.message
  } finally {
    isSaving.value = false
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 10;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow-y: auto;
  padding: 40px 16px;
}

.pop-browse__block {
  background-color: var(--color-bg-card);
  max-width: 630px;
  width: 100%;
  padding: 40px 30px 48px;
  border-radius: 10px;
  border: 0.7px solid var(--color-input-border);
  position: relative;
}

.pop-browse__top-block {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 18px;
}

.pop-browse__ttl {
  color: var(--color-text);
  font-size: 20px;
  font-weight: 600;
  line-height: 1;
}

.pop-browse__ttl-input {
  color: var(--color-text);
  font-size: 20px;
  font-weight: 600;
  line-height: 1;
  border: none;
  outline: none;
  background: transparent;
  flex: 1;
  min-width: 0;
}

.status {
  margin-bottom: 18px;
}

.status__p {
  margin-bottom: 14px;
}

.status__themes {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.status__theme {
  border-radius: 24px;
  border: 0.7px solid var(--color-input-border);
  color: var(--color-text-muted);
  padding: 10px 14px;
}

.status__theme p {
  font-size: 14px;
  font-weight: 400;
  line-height: 10px;
  letter-spacing: -0.14px;
  text-align: center;
  color: #94a6be;
  white-space: nowrap;
}

.status__theme-btn {
  border: 0.7px solid var(--color-input-border);
  background: transparent;
  color: var(--color-text-muted);
  font-family: inherit;
  cursor: pointer;
}

.status__theme-btn._active {
  background: #94a6be;
  border-color: #94a6be;
  color: var(--color-white);
}

.status__theme-btn._active p {
  color: #ffffff;
}

.status__date-input {
  border: 0.7px solid var(--color-input-border);
  border-radius: 24px;
  color: var(--color-text);
  padding: 10px 14px;
  font-size: 14px;
  font-family: inherit;
  background: var(--color-bg-card);
}

.pop-browse__wrap {
  display: flex;
  align-items: flex-start;
  gap: 21px;
  margin-bottom: 18px;
}

.pop-browse__form {
  width: 370px;
}

.pop-browse__dates {
  width: 179px;
}

.form-browse__block {
  display: flex;
  flex-direction: column;
}

.form-browse__area {
  max-width: 370px;
  width: 100%;
  padding: 14px;
  background: var(--color-bg-main);
  border: 0.7px solid var(--color-input-border);
  border-radius: 8px;
  font-size: 14px;
  line-height: 1;
  letter-spacing: -0.14px;
  margin-top: 14px;
  height: 200px;
  color: var(--color-text);
  outline: none;
}

textarea.form-browse__area {
  resize: vertical;
}

.form-error {
  color: #ff6d00;
  font-size: 13px;
  margin: 5px 0 0;
}

.pop-browse__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.pop-browse__footer-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.subttl {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
}

.categories__theme {
  display: inline-block;
  height: 30px;
  padding: 8px 20px;
  border-radius: 24px;
  opacity: 0.4;
}

.categories__theme p {
  font-size: 14px;
  font-weight: 600;
  line-height: 14.21px;
  white-space: nowrap;
}

._btn-bg {
  border-radius: 4px;
  background: var(--color-primary);
  border: none;
  outline: none;
  color: var(--color-white);
  font-size: 14px;
  font-weight: 500;
  line-height: 10px;
  padding: 10px 14px;
  cursor: pointer;
}

._btn-bg:hover {
  background: var(--color-primary-hover);
}

._btn-bg:disabled {
  opacity: 0.6;
  cursor: default;
}

._btn-bor {
  border-radius: 4px;
  border: 0.7px solid var(--color-primary);
  outline: none;
  background: transparent;
  color: var(--color-primary);
  font-size: 14px;
  font-weight: 500;
  line-height: 10px;
  padding: 10px 14px;
  cursor: pointer;
}

._btn-bor:hover {
  background: var(--color-primary-hover);
  color: var(--color-white);
}

._btn-bor:disabled {
  opacity: 0.6;
  cursor: default;
}

.not-found {
  text-align: center;
  color: var(--color-white);
  font-size: 20px;
  padding: 40px 0;
}

._orange {
  background: #ffe4c2;
  color: #ff6d00;
}

._green {
  background: #b4fdd1;
  color: #06b16e;
}

._purple {
  background: #e9d4ff;
  color: #9a48f1;
}

@media screen and (max-width: 800px) {
  .pop-browse__wrap {
    display: block;
  }

  .pop-browse__form,
  .pop-browse__dates {
    max-width: 370px;
    margin-bottom: 18px;
  }
}
</style>
