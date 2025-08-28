# Job Tracker Dashboard

**Job Tracker Dashboard** is a responsive React web application that helps users track and manage their job applications efficiently.  

## Features
- Login with **Email, Username, and Password**  
- Personalized dashboard showing **“Welcome, <username>”**  
- Track job applications, interview schedules, offers, and rejections  
- **Search and filter** jobs by role, company, or source  
- Visual **Doughnut chart** showing application status distribution  
- View upcoming interviews at a glance  
- Clean and responsive UI

## Technologies Used
- **Frontend:** React.js, HTML, CSS  
- **Charts:** Chart.js  
- **State Management:** React Hooks (`useState`, `useEffect`)  
- **Persistent Data:** `localStorage` for username and email  

## Folder Structure
src/
├─ components/
│ └─ LoginForm.jsx
├─ pages/
│ ├─ AuthGate.jsx
│ └─ Dashboard.jsx
├─ styles/
│ ├─ login.css
│ └─ dashboard.css
└─ App.jsx

## How It Works
1. User enters **Email, Username, and Password** on the login page.  
2. After login, the **Dashboard** loads, showing personalized greetings and job stats.  
3. Users can **search**, **filter**, and view all applications and upcoming interviews.  
4. The **Doughnut chart** provides a visual overview of job application statuses.

## Future Enhancements
- Backend integration for persistent data storage (Node.js/Express + MongoDB)  
- User authentication and session management  
- Add functionality to **add new job applications dynamically**  
- Notifications for upcoming interviews  

## License
This project is open-source and free to use.
