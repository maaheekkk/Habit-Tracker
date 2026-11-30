# 🌱 Habit Bloom — Smart Habit Tracker

A simple, interactive and responsive web application designed to help users build positive habits, maintain consistency, track daily progress and visualize their personal growth.

## 📌 Project Overview

**Habit Bloom** is a web-based Smart Habit Tracker developed as an individual project for **CSB215 – Web Development Foundations**. The application allows users to create, manage and monitor their daily habits through an interactive dashboard, daily check-ins, streak tracking and a calendar-based progress view.

The application uses HTML5, CSS3 and JavaScript to provide a user-friendly experience with dynamic DOM manipulation, persistent storage and external API integration.

## 🎯 Objectives

- Encourage consistency and personal productivity through daily habit tracking.
- Provide an interactive platform to manage habits.
- Track consecutive-day streaks and completion history.
- Visualize daily activity through a calendar.
- Apply practical Web Development Foundations concepts.

## ✨ Features

### Habit Management (CRUD)
- **Create:** Add new habits.
- **Read:** Display habits dynamically.
- **Update:** Edit existing habit names.
- **Delete:** Remove habits with confirmation.

### Daily Tracking
- Mark habits as completed for the current day.
- Undo today's check-in.
- Prevent duplicate daily check-ins.
- Calculate consecutive-day streaks based on completion history.

### Search & Filtering
- Search habits by name.
- Filter all habits.
- View pending habits.
- View completed habits.

### Activity Calendar
- Monthly calendar view.
- Highlight days on which habits were completed.
- Navigate between months.
- Display monthly completion statistics.

### Dashboard
- Total habits.
- Habits completed today.
- Pending habits.
- Best current streak.

### Motivational Quotes
- Fetch random motivational quotes using an external REST API.
- Use Fetch API and async/await.
- Implement try-catch error handling.
- Display a fallback quote when the API request fails.

### Data Persistence
- Store habit data and completion history using LocalStorage.
- Retain saved data when the webpage is refreshed.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure and semantic elements |
| CSS3 | Styling, layout, responsiveness and animations |
| JavaScript | Application logic and interactivity |
| DOM Manipulation | Dynamic webpage updates |
| Arrays & Objects | Habit data management |
| ES6+ Methods | filter(), reduce() and other methods |
| LocalStorage | Persistent browser-side storage |
| Fetch API | External API integration |
| Async/Await | Asynchronous data fetching |
| Git & GitHub | Version control and source code hosting |

⚙️ How to Run the Project

Clone or download the repository.

Open the project folder in Visual Studio Code.

Open index.html in your browser or use the Live Server extension.

Add habits using the Add Habit button.

Track daily progress using check-in buttons.

View your streaks, search habits, apply filters and explore the calendar.

🌐 API Integration

The application integrates the DummyJSON Quotes API to retrieve random motivational quotes.

API Endpoint:

https://dummyjson.com/quotes/random

The application uses the Fetch API with async/await to retrieve quote data and try-catch blocks to handle errors gracefully.

💾 Data Storage

Habit data is stored locally in the browser using LocalStorage. Each habit is represented as a JavaScript object containing its unique identifier, name and completion-date history.

The stored data is retrieved when the application loads, allowing users to retain their habit records across browser refreshes.

📱 Responsive Design

The application is designed to adapt to different screen sizes using CSS Grid, Flexbox and media queries, providing an accessible interface across desktop, tablet and mobile devices.

🎓 Academic Details

Course: Web Development Foundations (CSB215)

Project: Smart Habit Tracker – Habit Bloom

Project Type: Individual Project

Academic Task: Task 3

👩‍💻 Author

Developed as an individual academic project for CSB215 – Web Development Foundations.

🚀 Future Enhancements

Habit categories and personalized icons.

Weekly progress charts.

Notifications and reminders.

Custom habit frequency.

Dark mode.

Export habit history.

Small steps every day add up to big change. 🌱
