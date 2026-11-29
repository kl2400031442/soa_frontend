# ExamFlow frontend

ExamFlow is the React 19 and Vite frontend for the Distributed Online Examination and Automated Evaluation Engine. This workspace contains only the frontend. No Spring Boot services, Maven projects, SQL scripts, or Postman collection were present, so backend configuration and end-to-end behavior cannot be verified here.

## Requirements

- Node.js with npm
- API Gateway running on `http://localhost:8080` for live API operations
- The API Gateway must expose the routes used below and allow requests from the Vite origin

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`. The frontend expects Vite development proxy rules in `vite.config.js` to forward API paths to the gateway. For a deployed frontend, set `VITE_API_BASE_URL` to the gateway origin at build time.

To produce a production build:

```powershell
npm run build
npm run preview
```

## Frontend routes

- `/login` — login and student registration
- `/admin/dashboard` — administrator landing page
- `/admin/exams` — exam create, list, edit, delete
- `/admin/exams/:examId/questions` — question create, list, edit, delete
- `/admin/submissions` — submission list
- `/admin/results` — evaluation list
- `/student/dashboard` — available exams
- `/student/exam/:examId` — exam attempt and submission
- `/student/result/:examId` and `/student/results` — evaluation results

The frontend stores the bearer token and user session in `sessionStorage`. Do not treat browser-side role checks as authorization: protected APIs must validate the JWT and enforce roles on the server.

## API paths used by the frontend

The browser calls these paths relative to the gateway:

- `POST /auth/login`, `POST /auth/register`
- `GET /exams`, `GET /exams/{id}`, `POST /exams`, `PUT /exams/{id}`, `DELETE /exams/{id}`
- `GET /exams/{id}/questions`, `POST /exams/{id}/questions`, `PUT /exams/{id}/questions/{questionId}`, `DELETE /exams/{id}/questions/{questionId}`
- `GET /submissions`, `GET /submissions/{id}`, `POST /submissions`
- `GET /evaluations`, `GET /evaluations/{id}`

These REST paths and verbs are frontend expectations. Confirm them against the actual controller mappings before the review demonstration. The frontend does not implement submission or evaluation mutation endpoints because the supplied project included only read and submission calls for those services.

## Architecture

```mermaid
flowchart LR
  Browser[React + Vite :5173] -->|API paths and JWT| Gateway[Spring Cloud Gateway :8080]
  Gateway --> Auth[Auth Service :8081]
  Gateway --> Exam[Exam Service :8082 / :8086]
  Gateway --> Submission[Submission Service :8083]
  Gateway --> Evaluation[Evaluation Service :8084]
  Auth --> AuthDB[(auth_db)]
  Exam --> ExamDB[(exam_db)]
  Submission --> SubmissionDB[(submission_db)]
  Evaluation --> EvaluationDB[(evaluation_db)]
  Services --> Eureka[Eureka :8761]
```

The backend nodes in the diagram describe the requested system topology, not files verified in this workspace.

## Verification performed in this workspace

- `npm run build` — passed.
- `npx oxlint src` — passed.
- `npm run lint` — currently scans `node_modules` as well as project source and emits extensive third-party warnings; use `npx oxlint src` for the frontend source check.

No live API, database, JWT, Postman, Eureka registration, microservice workflow, CRUD persistence, or two-instance load-balancing tests were possible because the backend project and running services were not included. Before claiming those rubric items, run the frontend against the actual gateway and verify every controller path and response shape above.
