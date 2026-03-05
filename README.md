# MERN Stack User Authentication System

A complete full-stack authentication application featuring user registration, secure login, and a protected welcome dashboard. Built with **MongoDB, Express, React, and Node.js**.

## 🚀 Features

* **User Registration**: Create a new account with unique username validation.
* **Secure Login**: Authenticate existing users with password hashing via **bcryptjs**.
* **Security**: Implementation of **express-rate-limit** to prevent brute-force attacks on the login route.
* **Session Persistence**: Utilizes **LocalStorage** to remember usernames for a smoother user experience.
* **Responsive UI**: Clean, modern interface styled with modular CSS.
* **Data Integrity**: Backend schema enforcement ensures usernames are trimmed and stored in lowercase.

## 🛠️ Tech Stack

**Frontend:**

* **React.js**: Functional components and Hooks (`useState`, `useEffect`).
* **React Router**: Client-side routing for seamless navigation.
* **Axios**: Promise-based HTTP client for API requests.

**Backend:**

* **Node.js & Express**: RESTful API construction.
* **MongoDB & Mongoose**: NoSQL database with schema-based indexing.
* **Bcrypt.js**: Industry-standard password encryption.

## 📁 Project Structure

```text
├── backend/
│   ├── .env                # MONGO_URI and PORT
│   └── server.js           # Express server and API routes
├── frontend/
│   ├── .env                # REACT_APP_API_URL
│   ├── src/
│   │   ├── components/     # Login, Register, and Welcome components
│   │   ├── App.js          # Routing logic
│   │   └── index.css       # Global styles
│   └── package.json
└── README.md

```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone (https://github.com/vamshiyadavbollaboina/Login-app-Authority-Entrprinuers.git)
cd LOGIN-APP

```

### 2. Backend Setup

1. Navigate to the root/backend folder.
2. Create a `.env` file:
```text
MONGO_URI=your_mongodb_connection_string
PORT=5000

```


3. Install dependencies and start:
```bash
npm install
node server.js

```



### 3. Frontend Setup

1. Navigate to the `frontend` folder.
2. Create a `.env` file:
```text
REACT_APP_API_URL=http://localhost:5000

```


3. Install dependencies and start:
```bash
npm install
npm start

```



## 🛡️ API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/register` | Creates a new user in MongoDB |
| POST | `/login` | Verifies user and allows access |
| GET | `/` | Server health check |

---
