# Event Management API

A RESTful API for managing events and ticket bookings, built with Node.js, Express.js, TypeScript, and PostgreSQL.

## Live Links

- **Live Backend URL:**
- **GitHub Repository:**
- **Interview Video:**

## Technologies Used

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT Authentication
- Bcrypt
- Zod

## Features

- User registration and login.
- JWT-based authentication.
- Role-based authorization (Organizer and Attendee).
- Create, update, delete, and view events.
- Search events by title or description.
- Book event tickets.
- Cancel bookings.
- Input validation and error handling.

## User Roles

| Organizer     | Attendee        |
| ------------- | --------------- |
| Create events | Browse events   |
| Update events | Search events   |
| Delete events | Book tickets    |
| Manage events | Cancel bookings |

## Installation and Setup

**1. Clone the repository**

```bash
git clone <REPOSITORY_URL>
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

DB_HOST=
DB_PORT=
DB_NAME=
DB_USER=
DB_PASSWORD=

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

| Method | Endpoint               | Description      | Access   |
| ------ | ---------------------- | ---------------- | -------- |
| POST   | `/bookings`            | Book tickets     | Attendee |
| GET    | `/bookings`            | Get bookings     |          |
| PATCH  | `/bookings/:id/cancel` | Cancel a booking | Attendee |

_Update endpoint paths and access permissions according to your actual implementation._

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

- **Name:**
- **GitHub:**
- **Email:**
- **LinkedIn:**

## License

This project was developed as part of an assignment.
