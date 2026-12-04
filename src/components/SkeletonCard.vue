<template>
  <div class="skeleton-card">
    <div class="skeleton-card__top">
      <div class="skeleton-pill"></div>
      <div class="skeleton-dash">—</div>
    </div>
    <div class="skeleton-card__body">
      <div class="skeleton-line _wide"></div>
      <div class="skeleton-line _short"></div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-card {
  background: var(--color-bg-card);
  border-radius: 10px;
  padding: 15px 20px;
  box-shadow:
    0 4px 6px -2px rgba(16, 24, 40, 0.03),
    0 12px 16px -4px rgba(16, 24, 40, 0.08);
}

.skeleton-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.skeleton-pill {
  width: 57px;
  height: 14px;
  border-radius: 12px;
}

.skeleton-pill,
.skeleton-line {
  background: linear-gradient(90deg, #e7eef6 0%, #f0f4f9 40%, #e7eef6 80%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
}

.skeleton-dash {
  color: var(--color-text-muted);
}

.skeleton-card__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.skeleton-line {
  height: 10px;
  border-radius: 5px;
}

.skeleton-line._wide {
  width: 100%;
}

.skeleton-line._short {
  width: 40%;
}
</style>
