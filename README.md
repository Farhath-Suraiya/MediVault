# 🏥 MediVault – Healthcare Dashboard

## 📌 Project Description

MediVault is a secure, web-based healthcare dashboard designed to manage and organize patient medical records efficiently.  
It provides a centralized platform for storing, retrieving, and deleting patient information while supporting FHIR-compliant medical data formats.

The application is built to help healthcare providers reduce manual paperwork, improve data accessibility, and maintain secure patient records with modern authentication methods.


## ✨ Features

- Secure user authentication (Normal login & Google OAuth)
- Automatic User ID generation for first-time users
- Add, view, and delete patient records
- Centralized patient data management
- Patient details include:
  - Name
  - Age
  - Gender
  - Diagnosis
  - Treatment
  - Visit Date
- View patient data in:
  - JSON format
  - FHIR-compliant format
  Download as pdf
- Clean and consistent dashboard UI
- In-app delete confirmation popup
- Responsive design for different screen sizes


## 🛠 Tech Stack

### Frontend
- React.js (Vite)
- React Router
- Google OAuth
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas


## 📁 Project Structure

MediVault/
│── frontend/
│ ├── src/pages
│ ├── index.html
│ ├── vite.config.js
│ └── package.json
│
│── backend/
│ ├── server.js
│ ├── package.json
│ └── .env
│
└── README.md
00

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/medivault.git
2️⃣ Navigate to Project Folder
bash
Copy code
cd medivault
3️⃣ Backend Setup
bash
Copy code
cd backend
npm install
npm start
Backend will run on: http://localhost:5000

4️⃣ Frontend Setup
bash
Copy code
cd ../frontend
npm install
npm run dev
Frontend will run on: http://localhost:5173

▶️ Usage
Login using Username & Password or Google OAuth

First-time users receive a unique User ID

Use the User ID for future logins

Add new patient details through the dashboard

View patient records in table format

Download or view patient data as JSON or FHIR

Delete patient records with confirmation popup

🖼 Project Output
Screenshots of the following pages can be added:

Login Page

Cloud Selection Page

Dashboard

Add Patient Page

View JSON & FHIR Pages

🚀 Future Enhancements
Role-based access control (Doctor / Admin)

Data analytics and reports

Export patient records as PDF

Cloud-based backup options

Enhanced FHIR resource support

👤 Contributors
Farhath Suraiya

📜 License
This project is created for educational purposes.


