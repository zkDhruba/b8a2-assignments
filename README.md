# Event Management API

A RESTful API for managing events and ticket bookings, built with Node.js, Express.js, TypeScript, and PostgreSQL.

## Live Links

- **Live Backend URL:** [https://b8a2-assignments.vercel.app/](https://b8a2-assignments.vercel.app/)
- **GitHub Repository:** [https://github.com/zkDhruba/b8a2-assignments](https://github.com/zkDhruba/b8a2-assignments)
- **Interview Video 01:** [Drive link 1](https://drive.google.com/file/d/11h0H6LT_slKP86gG8Pnp35rHuifKcTSh/view?usp=sharing)
- **Interview Video 02:** [Drive link 2](https://drive.google.com/file/d/1dUxW5Mg1VYl_etCXNwWMIj7ZVAaXw4Bj/view?usp=sharing)

## Technologies Used

- Express.js
- TypeScript
- PostgreSQL
- JWT Authentication
- Bcrypt

## Features

- User registration and login.
- JWT-based authentication.
- Role-based authorization (Organizer and Attendee).
- Create, update, delete, and view events.
- Search events by title or description.
- Book event tickets.
- Cancel bookings.
- Input validation and error handling.

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/zkDhruba/b8a2-assignments
```

**2. Navigate to the project directory**

```bash
cd <PROJECT_DIRECTORY>
```

**3. Install dependencies**

```bash
npm install
```

**4. Create a `.env` file**

Copy the `.env.example` file and configure your environment variables.

**5. Start the development server**

```bash
npm run dev
```

**6. Build for production**

```bash
npm run build
npm start
```

## Environment Variables

Create a `.env.example` file:

```env
PORT=

DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=
```

## API Endpoints

Base URL: `/api/v1`

### Authentication

| Method | Endpoint         | Description     | Access |
| ------ | ---------------- | --------------- | ------ |
| POST   | `/auth/register` | Register a user | Public |
| POST   | `/auth/login`    | Login           | Public |

### Events

| Method | Endpoint      | Description       | Access    |
| ------ | ------------- | ----------------- | --------- |
| GET    | `/events`     | Get all events    | Public    |
| GET    | `/events/:id` | Get event details | Public    |
| POST   | `/events`     | Create an event   | Organizer |
| PATCH  | `/events/:id` | Update an event   | Organizer |
| DELETE | `/events/:id` | Delete an event   | Organizer |

**Event Search:**

```http
GET /api/v1/events?search=TypeScript
```

Search supports case-insensitive partial matching on event title and description.

### Bookings

| Method | Endpoint               | Description      | Access                               |
| ------ | ---------------------- | ---------------- | ------------------------------------ |
| POST   | `/bookings`            | Book tickets     | Attendee + Organizer (Now Own Event) |
| GET    | `/bookings`            | Get bookings     | Attendee + Organizer (Now Own Event) |
| PATCH  | `/bookings/:id/cancel` | Cancel a booking | Attendee + Organizer (Now Own Event) |

## Authentication

Protected routes require a JWT token in the Authorization header.

```http
Authorization: Bearer <YOUR_TOKEN>
```

The application uses role-based authorization to restrict access to protected endpoints.

## Error Handling

The API provides consistent error responses with appropriate HTTP status codes.

| Status | Description           |
| ------ | --------------------- |
| 200    | Success               |
| 201    | Created               |
| 400    | Validation error      |
| 401    | Unauthorized          |
| 403    | Forbidden             |
| 404    | Not found             |
| 409    | Conflict              |
| 500    | Internal server error |

## Author

- **Name:** Reza MD Zakiul Karim Dhruba
- **Email:** zkdhruba@gmail.com
- **Phone:** 01770453756
