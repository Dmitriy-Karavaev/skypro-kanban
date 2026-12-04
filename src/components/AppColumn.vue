<template>
  <div class="main__column">
    <div class="column__title">
      <p>{{ title }}</p>
    </div>
    <div class="cards">
      <template v-if="loading">
        <SkeletonCard v-for="n in skeletonCount" :key="n" />
      </template>
      <template v-else>
        <TaskItem v-for="card in cards" :key="card.id" :card="card" />
        <p v-if="cards.length === 0" class="cards__empty">Нет задач</p>
      </template>
    </div>
  </div>
</template>

<script setup>
import TaskItem from '@/components/TaskItem.vue'
import SkeletonCard from '@/components/SkeletonCard.vue'

defineProps({
  title: { type: String, required: true },
  cards: { type: Array, required: true },
  loading: { type: Boolean, default: false },
})

const skeletonCount = Math.floor(Math.random() * 4) + 1
</script>

<style scoped>
.main__column {
  width: calc((100% - 120px) / 5);
}

.column__title {
  margin: 15px 0;
  padding: 0 10px;
}

.column__title p {
  font-size: 14px;
  font-weight: 600;
  line-height: 100%;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.cards__empty {
  font-size: 14px;
  font-weight: 600;
  line-height: 100%;
  text-transform: uppercase;
  color: var(--color-text-muted);
  padding: 0 10px;
}

.cards {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

@media screen and (max-width: 1200px) {
  .main__column {
    width: 100%;
  }

  .cards {
    display: flex;
    overflow-x: auto;
  }
}
</style>
