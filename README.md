# CarePortal

CarePortal is a web-based platform designed to streamline healthcare management and improve patient care.

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Frontend Architecture](#frontend-architecture)
- [REST API](#rest-api)
- [Contributing](#contributing)
- [License](#license)

## About

CarePortal aims to provide healthcare professionals and patients with a seamless platform for managing appointments, patient data, and communication.

## Features

- User authentication
- Patient and doctor management
- Appointment scheduling
- Responsive design

## Tech Stack

- **Frontend:** Next.js, React, TypeScript
- **Backend:** Firebase
- **Styling:** Tailwind CSS
- **Database:** Firebase / Firestore
- **Version Control:** Git & GitHub

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/HishamAbualhaj/CarePortal.git
   ```

2. Navigate to the project directory:
   ```bash
   cd CarePortal
   ```
3. Install dependencies:
   ```bash
   npm install
   or
   yarn
    ```
4. Run the development server:
    ```bash 
    npm run dev
    or
    yarn dev
    ```    
5. Open http://localhost:3000 in your browser.

## Frontend architecture

Screens use a container and presentation pattern:

- `src/app/**/page.tsx` exposes the route's container.
- `src/features/<feature>/containers` connects a screen hook or server service to its view and composes layout slots.
- `src/features/<feature>/components` renders typed props and calls supplied actions. Views do not fetch data or import Firebase.
- `src/hooks` owns form state, validation, notifications, mutations, and navigation. Examples include `useDoctors`, `useProfile`, and `useLogin`.
- `src/hooks/queries` contains reusable resource queries. Query keys in `src/lib/query-keys.ts` include filters and user IDs where needed.
- `src/services` owns HTTP and Firebase operations; `src/services/server` supplies server-rendered data.

For example, the doctors route renders `DoctorsContainer`, which calls `useDoctors` and passes its model to `DoctorsView`. The hook composes `useDoctorSearch`, which calls `doctorsService`. Profile details, appointments, and messages are separate presentation components composed by `ProfileView`.

Shared hooks such as `useValidatedForm`, `useFormDraft`, `useResourceList`, and `useAction` keep repeated form and mutation behavior in one place. Mutations invalidate resource query keys so views do not need to refetch records themselves.

Run `npm run typecheck`, `npm test`, and `npm run build` to validate changes. Architecture tests enforce the layer boundaries, and presentation tests render views without application providers.

## REST API

Application HTTP endpoints live in `src/app/api/v1`. Route files expose HTTP methods and delegate to handlers in `src/lib/server/handlers`. Frontend services share endpoint paths from `src/lib/api-paths.ts` and use `src/lib/api-client.ts` for cookies, JSON, query parameters, timeouts, and errors.

All paths below start with `/api/v1`:

| Path | Methods | Access |
| --- | --- | --- |
| `/contact` | GET, POST | Public submission; admin listing |
| `/contact/{id}` | GET, PUT, DELETE | Admin |
| `/doctors` | GET, POST | Public directory; admin creation |
| `/doctors/{id}` | GET | Public doctor profile |
| `/users` | GET, POST | Admin |
| `/users/{id}` | GET, PUT, DELETE | Admin; administrator accounts excluded from reads and deletion |
| `/news` | GET, POST | Public reading; admin/doctor creation |
| `/news/recent` | GET | Public latest articles and search |
| `/news/{id}` | GET, PUT, DELETE | Public reading; admin or owning doctor mutation |
| `/appointments` | GET, POST | Signed-in reading; admin/doctor creation |
| `/appointments/{id}` | GET, PUT, DELETE | Reads scoped by role and booking ownership; admin or owning doctor mutation |
| `/appointments/{id}/booking` | POST, DELETE | Book using the session identity; cancel own booking (or admin) |
| `/messages` | GET, POST | Admin/doctor listing; signed-in sending |
| `/messages/{id}` | GET, PUT, DELETE | Owner/admin reads and deletes; owning doctor/admin replies |
| `/profile` | GET, PUT | Current signed-in profile |
| `/profile/appointments` | GET | Current user's booked appointments |
| `/profile/messages` | GET | Current user's sent consultations |
| `/session` | GET, POST, DELETE | Inspect, start, or end the browser session |
| `/auth/register` | POST | Register a patient profile using a verified Firebase ID token |

GET requests take filters in the query string and have no JSON body. Examples:

```text
GET /api/v1/doctors?speciality=Cardiology&search=Ada&limit=4
GET /api/v1/contact?patient=Patient
GET /api/v1/news?title=Health
GET /api/v1/news/recent?search=Health
GET /api/v1/appointments?status=available&date=2026-12-06
```

Doctor filters include `name`, `country`, `speciality`, `gender`, `search`, and `limit` (1–100). User filters are `name` and `gender`; contact filters are `patient` and `date`; message listings accept `patient`. Access restrictions always apply independently of browser filters. Public doctor responses exclude private account fields.

Create and update requests accept JSON. IDs belong in the URL; the server ignores any conflicting body ID. DELETE requests require no body. For example, a public contact submission:

```ts
await fetch("/api/v1/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "Patient",
    email: "patient@example.com",
    subject: "Appointment question",
    message: "Please contact me about an appointment.",
  }),
});
```

Successful responses retain the application's `{ status: true, msg }` envelope. List/detail reads put their data in `msg`. Contact, message, article, appointment, and staff-created account creation return HTTP 201 with an `id` and `Location` header. Updates and deletes return HTTP 200 with a confirmation. Errors use `{ status: false, msg, errors? }` and appropriate HTTP codes: 400 for invalid JSON, 401 for missing sessions, 403 for denied access, 404 for missing records, 409 for conflicts, and 422 for validation errors. Unsupported methods receive HTTP 405 from Next.js.

Session cookies are HTTP-only, and mutations enforce same-origin requests. Firebase identity operations (sign-in, verification, password reset) and image storage continue to use the Firebase SDK through their existing services. Server-rendered pages use server services directly rather than making HTTP requests to their own API.

The old action URLs such as `/api/getContact`, `/api/sendContact`, and `/api/deleteContact` have been replaced. Their frontend service methods now call GET/POST `/api/v1/contact` and DELETE `/api/v1/contact/{id}`. The same migration applies to the other resources; external callers must use the versioned paths above.

## Contributing
We welcome contributions! Please open an issue or submit a pull request for improvements or new features.

## License
This project is licensed under the MIT License. See the LICENSE
