import { kanbanApi } from '../services/kanban'

export function mapTask(task) {
  return {
    id: task._id,
    title: task.title,
    topic: task.topic,
    description: task.description,
    status: task.status,
    date: formatDate(task.date),
  }
}

export function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yy = String(d.getFullYear()).slice(-2)
  return `${dd}.${mm}.${yy}`
}

export function toTasks(data) {
  return (data.tasks || []).map(mapTask)
}

export function assertDate(value) {
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) {
    throw new Error('Дата некорректна — проверьте срок исполнения')
  }
  return parsed.toISOString()
}

export async function fetchTasks() {
  const data = await kanbanApi.list()
  return toTasks(data)
}

export async function addCard({ title, description, topic, date }) {
  const data = await kanbanApi.create({
    title,
    description,
    topic,
    status: 'Без статуса',
    date: assertDate(date),
  })
  return toTasks(data)
}

export async function updateCard(id, { title, description, topic, status, date }) {
  const data = await kanbanApi.update(id, {
    title,
    description,
    topic,
    status,
    date: assertDate(date),
  })
  return toTasks(data)
}

export async function removeCard(id) {
  const data = await kanbanApi.remove(id)
  return toTasks(data)
}
