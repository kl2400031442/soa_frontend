import { api } from './client'

export async function getEvaluation(id) {
  const { data } = await api.get(`/evaluations/${id}`)
  return data
}

export async function getAllEvaluations() {
  const { data } = await api.get('/evaluations')
  return data
}
