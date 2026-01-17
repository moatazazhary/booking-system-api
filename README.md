
# 📅 Booking System API

A **production-ready Booking System API** built with **Node.js, Express, and TypeScript**, designed to handle bookings, availability, and conflict prevention using clean, scalable backend architecture.

The project follows **Modular Architecture** and **Repository Design Pattern**, with communication enforced strictly through **TypeScript interfaces**, ensuring high maintainability, testability, and scalability.

---

## 🚀 Tech Stack

- **Node.js**
- **Express.js**
- **TypeScript**
- **Prisma ORM**
- **PostgreSQL**
- **JWT Authentication**
- **Role-Based Authorization (RBAC)**

---

## 🧠 Core Features

- 🔐 JWT-based authentication
- 🛂 Role-based authorization (Admin / Staff / User)
- 📆 Booking management with **conflict prevention**
- ⏱️ Working hours & staff time-off logic
- 🧩 Modular, feature-based architecture
- 🗄️ Repository design pattern
- 🔁 Interface-based communication between layers
- ⚠️ Centralized validation & error handling
- 📈 Scalable and production-oriented design

---

## 🏗️ Project Architecture

The project is built using **Modular Architecture**, where each domain is isolated and self-contained.

```

src/
├── app.ts
├── index.ts
├── modules/
│   ├── auth/
│   ├── booking/
│   ├── service/
│   ├── stafftimeoff/
│   ├── user/
│   ├── workinghours/
│   └── core/
├── types/

```

### Each module contains:
- **Routes** – HTTP endpoints
- **Controllers** – Request/response handling
- **Services** – Business logic
- **Repositories** – Database access via Prisma
- **Interfaces** – Contracts between layers
- **Validations** – Input validation schemas

---

## 🧩 Repository Design Pattern

- Database access is abstracted into repositories
- Services depend on **interfaces**, not implementations
- Prisma is used only inside repository layer
- Enables loose coupling and easier testing

Example:
```

Service → Interface → Repository → Prisma

````

---

## 🔐 Authentication & Authorization

- JWT authentication
- Role-based access control
- Protected routes per role
- Clean separation between auth logic and business logic

---

## 📆 Booking Logic & Conflict Prevention

The system includes robust booking logic:
- Prevents overlapping bookings
- Validates availability against:
  - Working hours
  - Staff time-off
- Ensures consistent and reliable scheduling

This logic is handled at the **service layer**, keeping controllers thin and clean.

---

## 🗄️ Database & Prisma

- Prisma ORM for type-safe database access
- PostgreSQL as the main database
- Centralized Prisma client
- Schema defined in `prisma/schema.prisma`

---

## ⚙️ Environment Setup

Create a `.env` file based on `.env.example`:

```env
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/booking_db
ACCESS_TOKEN_SECRET=your_secret
REFRESH_TOKEN_SECRET=your_secret
````

---

## ▶️ Getting Started

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Generate Prisma client

```bash
npx prisma generate
```

### 3️⃣ Run database migrations

```bash
npx prisma migrate dev
```

### 4️⃣ Start development server

```bash
npm run dev
```

---

## 🧪 Code Quality & Best Practices

* Strict TypeScript usage
* Interface-based communication
* Clean separation of concerns
* Thin controllers, rich services
* Scalable structure suitable for SaaS systems

---

## 📈 Project Status

✅ Core features implemented
🛠️ Ready for extensions (tests, caching, CI/CD, Docker)

---

## 👨‍💻 Author

**Moataz Azhary**
Backend Developer – Node.js / TypeScript / Prisma

* GitHub: [https://github.com/moatazazhary](https://github.com/moatazazhary)

---

## ⭐ Notes

This project demonstrates **real-world backend engineering practices**, focusing on:

* system design
* clean architecture
* scalable booking logic
* enterprise-ready backend patterns

Suitable for:

* Portfolio showcase
* Production systems
* SaaS foundations

```
