<div align="center">

# 📐 Ask Umni

**Maths makes sense, one step at a time.**

Ask a question, draw a problem, keep your notes safe.

![Java](https://img.shields.io/badge/Java-17+-orange)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.5-6DB33F)
![Spring AI](https://img.shields.io/badge/Spring_AI-1.1-6DB33F)
![React](https://img.shields.io/badge/React-18-61DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248)
![MySQL](https://img.shields.io/badge/MySQL-4479A1)

</div>

## ✨ Features

| Feature | What it does |
|---|---|
| 🔐 Secure login | Signup and login with JWT and BCrypt password hashing |
| 💬 AI maths chat | Step-by-step answers with saved chat history |
| ✏️ Draw and solve | Draw a problem and get a written solution |
| 📂 Encrypted notes | Upload, download and delete files, stored with AES-GCM encryption |
| 🧮 Clean maths | Equations rendered with KaTeX |

## 🏗️ Architecture

```mermaid
flowchart LR
    UI[React app :5173] --> GW[API Gateway :8080]
    GW --> CORE[Core service :8082]
    GW --> NOTE[Note service :8083]
    CORE --> MDB[(MongoDB)]
    CORE --> AI[DeepSeek API]
    NOTE --> SQL[(MySQL)]
    NOTE --> FILES[Encrypted local files]
    EUREKA[Eureka registry :8761] -.- GW
    EUREKA -.- CORE
    EUREKA -.- NOTE
```

## 🛠️ Tech stack

- **Frontend:** React, Vite, Axios, React Markdown, KaTeX
- **Backend:** Spring Boot, Spring Security, Spring AI
- **Microservices:** Eureka, Spring Cloud Gateway
- **Data:** MongoDB, MySQL
- **AI:** DeepSeek

## 🚀 Run locally

You need JDK 17+, Node.js, MongoDB, MySQL and a DeepSeek API key. Commands below are for Windows.

**1. Create `umni-backend/src/main/resources/application-local.properties`**

```properties
MONGODB_URI=mongodb://localhost:27017/umni
JWT_SECRET=use-a-long-random-secret-of-32-plus-characters
DEEPSEEK_API_KEY=your-key
# not used by the app screens, but needed at startup
OPENAI_API_KEY=dummy
AWS_ACCESS_KEY=dummy
AWS_SECRET_KEY=dummy
AWS_S3_BUCKET=dummy
```

**2. Create `note-service/src/main/resources/application-local.properties`**

```properties
MYSQL_URL=jdbc:mysql://localhost:3306/umni_notes?createDatabaseIfNotExist=true
MYSQL_USERNAME=root
MYSQL_PASSWORD=your-password
JWT_SECRET=same-secret-as-above
notes.encryption.key=another-long-secret
```

**3. Start each service in its own terminal, in this order**

| Folder | Command |
|---|---|
| `service-registry` | `mvnw.cmd spring-boot:run` |
| `umni-backend` | `..\note-service\mvnw.cmd spring-boot:run` |
| `note-service` | `mvnw.cmd spring-boot:run` |
| `api-gateway` | `mvnw.cmd spring-boot:run` |
| `umni-frontend` | `npm install` then `npm run dev` |

Open **http://localhost:5173**.

## 🔒 Security notes

- Secrets stay in local property files that Git ignores.
- Users can access only their own notes.
- Notes are encrypted on disk. The server holds the key, so this is not end-to-end encryption.

## ⚠️ Limitations

- AI answers can be wrong, especially with unclear handwriting.
- Files are stored on one machine, with no backup.
- The Docker setup has not been updated for these changes.

## 🔮 Future scope

Cloud file storage, saved drawing history and online deployment.

## 👩‍💻 Author

**Your Name** · Student project
