import { api } from './client'

export async function submitAnswers(examId, answers, studentId) {
  const { data } = await api.post('/submissions', {
    studentId: Number(studentId),
    examId: Number(examId),
    answers: Object.fromEntries(Object.entries(answers).map(([id, answer]) => [Number(id), answer])),
  })
  return data
}

export async function getSubmission(id) {
  const { data } = await api.get(`/submissions/${id}`)
  return data
}

export async function getAllSubmissions() {
  const { data } = await api.get('/submissions')
  return data
}
