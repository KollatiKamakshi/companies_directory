# 📁 Companies Directory – React Frontend Application

A responsive **Companies Directory** built using **React + Vite** with filtering, searching, pagination, and mock API integration.  
This project was created as part of the **Frontend Developer Assessment for Frontlines Media**.

---

## 🚀 Features

### 🔹 Core Features

- Display list of companies (Card View + Table View)
- Filter by:
  - **Industry**
  - **Location**
  - **Company Name** (Search)
- Pagination (Custom-built)
- Global State Management using **React Context API**
- API consumption from **mock JSON (companies.json)** in `/public`
- Responsive UI with **TailwindCSS**

### 🔹 Bonus Features Implemented

- Sorting companies (A–Z / Z–A)
- Clean UI with TailwindCSS
- Loading & error states
- Reusable components and modular folder structure

---

## 🏗️ Project Structure

COMPANIES-DIRECTORY/
│
├── .vscode/
│ └── settings.json
│
├── node_modules/
│
├── public/
│ └── companies.json
│
├── src/
│ ├── api/
│ │ └── api.js
│ │
│ ├── assets/
│ │ └── react.svg
│ │
│ ├── components/
│ │ ├── CompanyCard.jsx
│ │ ├── CompanyTable.jsx
│ │ ├── Filters.jsx
│ │ ├── Header.jsx
│ │ └── Pagination.jsx
│ │
│ ├── context/
│ │ ├── CompaniesContext.jsx
│ │ ├── CompaniesProvider.jsx
│ │ └── useCompanies.jsx
│ │
│ ├── pages/
│ │ └── Directory.jsx
│ │
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── vite.config.js

## 📦 Installation & Setup

### 1️⃣ Clone the Repository

git clone https://github.com/KollatiKamakshi/companies_directory.git

cd COMPANIES-DIRECTORY

2️⃣ Install Dependencies
npm install

3️⃣ Run the Development Server
npm run dev

4️⃣ Build for Production
npm run build

🛠️ Technologies Used

| Technology          | Purpose            |
| ------------------- | ------------------ |
| **React.js (Vite)** | Frontend framework |
| **Context API**     | State management   |
| **TailwindCSS**     | Styling            |
| **Mock JSON API**   | Data source        |
| **Vercel/Netlify**  | Deployment         |

🌐 Deployment
The project is deployed on Netlify.
🔗 Live Demo: https://company-directories-frontend.netlify.app/

📁 API Source
The project uses a mock JSON file:

public/companies.json
Fetched using:

fetch("/companies.json")
