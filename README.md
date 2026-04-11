# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.




# 🚀 Urban Reporting System - MERN Stack Project

## 📌 Project Description

Urban Reporting System is a MERN stack web application designed to allow citizens to report issues and enable admin/staff to manage and resolve them efficiently.

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB

---

## ✨ Features

### 👤 Citizen

* Register & Login
* Report issues
* View issue status
* Contact support

### 🛠️ Admin

* Dashboard
* Manage users
* Manage reports
* Assign issues to staff

### 👷 Staff

* View assigned issues
* Update issue status

---

## 📁 Project Structure

CleanQuest/
├── client/   # React frontend
├── server/   # Node.js backend

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

git clone https://github.com/your-username/urban-reporting-system.git

### 2️⃣ Install Dependencies

#### Client

cd client
npm install

#### Server

cd server
npm install

---

### 3️⃣ Run Project

#### Start Backend

cd server
npm start

#### Start Frontend

cd client
npm run dev

---

## 🔐 Environment Variables

Create a `.env` file in server folder:

PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key

---

## 📌 Future Improvements

* Real-time notifications
* Image upload for issues
* Deployment (Render / Vercel)

---

## 👨‍💻 Author

Meet Adesara

---
