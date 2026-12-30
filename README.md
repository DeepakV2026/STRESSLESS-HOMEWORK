# 🎓 STRESSLESS HOMEWORK

### Less Stress. Better Learning. Smarter Homework Management.

<p align="center">
  A student-focused homework management platform designed to balance academic workload, reduce unnecessary stress, and improve communication between teachers and students.
</p>

<p align="center">
  ![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)
  ![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite&logoColor=white)
  ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
  ![Status](https://img.shields.io/badge/Status-Starter%20Project-orange)
  ![License](https://img.shields.io/badge/License-To%20Be%20Determined-lightgrey)
</p>

---

## 📌 About the Project

**STRESSLESS HOMEWORK** is a homework management platform built to address one of the common problems in education: excessive academic workload.

The platform helps teachers manage homework distribution while allowing students to monitor their assignments and daily workload.

Its primary goal is simple:

> Make homework manageable, prevent academic overload, and create a healthier learning environment.

## ✨ Key Features

| Feature | Description |
|---|---|
| 👨‍🏫 Teacher Dashboard | Teachers can create and manage class groups. |
| 👨‍🎓 Student Dashboard | Students can view their groups and homework. |
| 🔑 Join Codes | Students join classes using teacher-generated codes. |
| 📝 Homework Management | Teachers can create and distribute assignments. |
| 📊 Stress Indicator | Displays daily workload using green and red indicators. |
| 📅 Exam Calendar | Placeholder for upcoming examinations and schedules. |
| ⚖️ Workload Control | Automatically applies daily homework submission limits. |
| 🔄 Persistent Demo Data | Uses browser localStorage to retain demonstration data. |

## 🧑‍💻 User Roles

### 👨‍🏫 Teacher
- Create class groups.
- Generate unique joining codes.
- Add homework assignments.
- Monitor daily submission limits.
- Manage class workload.

### 👨‍🎓 Student
- Join existing classes using a joining code.
- View assigned homework.
- Monitor daily workload.
- Track unfinished assignments.
- View the exam calendar placeholder.

**Important:** Students cannot create class groups.

## ⚖️ Smart Workload Management

The platform includes basic workload control rules to help prevent excessive homework distribution.

| Academic Condition | Maximum Submissions |
|---|---:|
| 🟢 Normal Day | 3 per class |
| 🟠 Heavy Work / Exam Period | 2 per class |
| 🔴 Critical Stress | New homework blocked |

### Additional Rules

- Daily submission limits reset automatically by date.
- Unfinished assignments remain visible.
- Multi-day heavy work is represented as a reserved workload item throughout its active period.
- Critical/high-stress conditions prevent new homework submissions.
- Stress indicators use green for low workload and red for high workload.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS | Styling and layout |
| Browser localStorage | Demo data persistence |
| Base44 | Planned backend integration |

## 📂 Project Structure

```text
STRESSLESS-HOMEWORK/
│
├── src/
│   └── React frontend application
│
├── backend/
│   └── Backend function specifications
│       and Base44 integration notes
│
├── database/
│   └── Suggested database schema
│
├── .env.example
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (LTS version)
- npm
- Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/DeepakV2026/STRESSLESS-HOMEWORK.git
```

### 2️⃣ Navigate to the Project

```bash
cd STRESSLESS-HOMEWORK
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Start Development Server

```bash
npm run dev
```

### 5️⃣ Open in Browser

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🔌 Backend Integration

The current project is a recreated starter scaffold.

It does not include the original private Base44 project or its:

- Backend implementation.
- Original database records.
- Authentication configuration.
- Deployed API credentials or secrets.

The current frontend uses browser `localStorage` for demonstration purposes.

**Before production deployment:**

1. Connect the actual Base44 SDK or API.
2. Implement secure authentication.
3. Configure teacher and student permissions.
4. Replace localStorage with persistent backend storage.
5. Implement server-side workload validation.
6. Test the workload rules with real academic schedules.

## 🔮 Future Improvements

- [ ] Real-time homework notifications.
- [ ] Complete examination calendar.
- [ ] Student performance tracking.
- [ ] Teacher analytics dashboard.
- [ ] Parent access and monitoring.
- [ ] Automatic workload balancing.
- [ ] Assignment deadlines and reminders.
- [ ] Secure Base44 authentication.
- [ ] Mobile-friendly responsive interface.

## ⚠️ Important Notes

This repository is currently a **starter demonstration project**, not a production-ready educational platform.

The workload limits and stress calculations are initial demonstration rules. They must be validated against actual school policies before deployment.

## 👥 Project Information

**Project:** STRESSLESS HOMEWORK  
**Category:** Educational Technology (EdTech)  
**Architecture:** React + Vite  
**Backend:** Base44 integration planned  
**Current Version:** Starter Scaffold

---

<p align="center">
  🎓 <b>STRESSLESS HOMEWORK</b>
  <br/>
  <i>Because learning should challenge students, not overwhelm them.</i>
</p>
