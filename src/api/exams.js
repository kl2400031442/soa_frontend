import { api } from './client'

export async function getExams() {
  const { data } = await api.get('/exams')
  return data
}
export async function getExam(id) {
  const [{ data: exam }, { data: questions }] = await Promise.all([
    api.get(`/exams/${id}`),
    api.get(`/exams/${id}/questions`),
  ])
  return { ...exam, questions }
}
export async function createExam(payload) {
  const { data } = await api.post('/exams', payload)
  return data
}
export async function updateExam(id, payload) {
  const { data } = await api.put(`/exams/${id}`, payload)
  return data
}
export async function deleteExam(id) {
  const { data } = await api.delete(`/exams/${id}`)
  return data
}
export async function getQuestions(examId) {
  const { data } = await api.get(`/exams/${examId}/questions`)
  return data
}
export async function createQuestion(examId, payload) {
  const { data } = await api.post(`/exams/${examId}/questions`, payload)
  return data
}
export async function updateQuestion(examId, questionId, payload) {
  const { data } = await api.put(`/exams/${examId}/questions/${questionId}`, payload)
  return data
}
export async function deleteQuestion(examId, questionId) {
  const { data } = await api.delete(`/exams/${examId}/questions/${questionId}`)
  return data
}
