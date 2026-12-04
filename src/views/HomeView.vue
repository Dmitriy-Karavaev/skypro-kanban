<template>
  <div class="wrapper">
    <BaseHeader @open-exit="onOpenExit" />
    <main class="main">
      <div class="container">
        <div class="main__block">
          <p v-if="error" class="main__error">
            {{ error }}
            <button type="button" class="main__retry" @click="loadTasks">
              Попробовать ещё раз
            </button>
          </p>
          <div v-else class="main__content">
            <AppColumn v-for="column in columns" :key="column.id" :title="column.title" :cards="column.cards"
              :loading="loading" />
          </div>
          <RouterView />
        </div>
      </div>
    </main>
    <ExitModal v-if="isExitOpen" @confirm="onExitConfirm" @close="isExitOpen = false" />
  </div>
</template>

<script setup>
import { computed, inject, onMounted, provide, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppColumn from '@/components/AppColumn.vue'
import BaseHeader from '@/components/BaseHeader.vue'
import ExitModal from '@/components/ExitModal.vue'
import { columnTitles } from '@/lib/data'
import { fetchTasks } from '@/lib/store'

const router = useRouter()
const isExitOpen = ref(false)

const { removeUser } = inject('auth')

const loading = ref(false)
const tasks = ref([])
const error = ref('')

provide('tasksData', { tasks, loading, error })

const columns = computed(() =>
  columnTitles.map((title) => ({
    title,
    cards: tasks.value.filter((card) => card.status === title),
  })),
)

async function loadTasks() {
  error.value = ''
  try {
    loading.value = true
    const [data] = await Promise.all([
      fetchTasks(),
      new Promise((resolve) => setTimeout(resolve, 400)),
    ])
    tasks.value = data ?? []
  } catch (err) {
    console.error('Ошибка загрузки задач:', err)
    error.value = 'Не удалось загрузить задачи. Проверьте подключение к интернету и попробуйте ещё раз'
  } finally {
    loading.value = false
  }
}

onMounted(loadTasks)

function onExitConfirm() {
  removeUser()
  isExitOpen.value = false
  router.push('/login')
}

function onOpenExit() {
  isExitOpen.value = true
}
</script>

<style scoped>
.wrapper {
  min-height: 100vh;
  background: var(--color-bg);
}

.container {
  max-width: 1260px;
  width: 100%;
  margin: 0 auto;
  padding: 0 30px;
}

.main {
  background: var(--color-bg-main);
}

.main__block {
  padding: 25px 0 49px;
}

.main__content {
  display: flex;
  gap: 30px;
}

.main__error {
  color: #ff6d00;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.main__retry {
  background: none;
  border: 1px solid var(--color-primary);
  border-radius: 4px;
  color: var(--color-primary);
  cursor: pointer;
  padding: 6px 12px;
  font-size: 14px;
}

@media screen and (max-width: 1200px) {
  .main__block {
    padding: 40px 0 64px;
  }

  .main__content {
    display: block;
  }
}

@media screen and (max-width: 495px) {
  .container {
    padding: 0 16px;
  }
}
</style>
