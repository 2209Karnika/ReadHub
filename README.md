# ReadHub

> Search it. Borrow it. Review it. And if you can't decide, ask the AI librarian.

ReadHub is a full-stack online library built with **React**, **Spring Boot**, **MySQL**, **Keycloak** and the **DeepSeek API**.

It started from the project in Chad Darby's (luv2code) course *Full Stack: React and Spring Boot*. Course material terms are in [LICENSE](LICENSE).

---

## What you can do

**As a reader**
- Search books, check them out, return them and write reviews
- Chat with the AI Librarian for recommendations from the catalog *(added)*
- Get an AI summary of a book or of its reviews *(added)*
- Save books to a wishlist *(added)*
- See a warning when a loan is due soon or overdue *(added)*

**As an admin**
- Manage books and answer reader messages
- View issued books and the most popular titles on a dashboard *(added)*

---

## Project layout

```
ReadHub/
├── react-library/        frontend (React, TypeScript, Vite)
├── spring-boot-library/  REST API (Spring Security, JPA)
└── sql-scripts/          tables and sample books
```

---

## Setup

Requirements: JDK 21+, Node 22.12+, Docker.

<details>
<summary><b>1. Database and login server</b></summary>

```bash
docker run -d -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=reactlibrarydatabase --name librarydb -p 3307:3306 mysql:8.0
docker run -d --name keycloak -p 127.0.0.1:8081:8080 -e KC_BOOTSTRAP_ADMIN_USERNAME=admin -e KC_BOOTSTRAP_ADMIN_PASSWORD=admin quay.io/keycloak/keycloak:26.3.2 start-dev
```

Run `sql-scripts/` in this order: tables script 1, book scripts 2 to 5, then `ReadHub-Wishlist.sql`.

In Keycloak create realm `LibraryKeycloak`, public client `public-client` (redirect URI `http://localhost:5173/*`, web origin `http://localhost:5173`) and realm role `admin`.

These passwords are for local development only.
</details>

<details>
<summary><b>2. Backend</b></summary>

Set the `DEEPSEEK_API_KEY` environment variable, then:

```bash
cd spring-boot-library
./mvnw spring-boot:run -Djava.version=21
```
</details>

<details>
<summary><b>3. Frontend</b></summary>

Create `react-library/.env` containing `VITE_API_BASE_URL=http://localhost:8080/api`, then:

```bash
cd react-library
npm install
npm run dev
```

Open http://localhost:5173
</details>
