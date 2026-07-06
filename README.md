# Employee Management System (EMS)

## Overview
Employee Management System (EMS) is a role-based web application built with React.js. It allows administrators to assign and manage tasks while employees can view and update the status of their assigned tasks. The application provides a simple and responsive interface for efficient task management.

## Features
- Admin and Employee Login
- Role-Based Authentication
- Create and Assign Tasks
- View Assigned Tasks
- Update Task Status (New, Active, Completed, Failed)
- Task Statistics Dashboard
- Persistent Data using Local Storage
- Responsive User Interface

## Technologies Used
- React.js
- JavaScript (ES6+)
- HTML5
- Tailwind CSS
- Context API
- Local Storage

## Project Structure
```
src/
├── components/
│   ├── Auth/
│   ├── Dashboard/
│   ├── TaskList/
│   └── Other/
├── context/
├── utils/
└── App.jsx

## How It Works
- Admin logs in and assigns tasks to employees.
- Employees can log in to view their assigned tasks.
- Employees update task status as Active, Completed, or Failed.
- Task counts are updated dynamically.
- Data is stored in Local Storage to maintain state after page refresh.

## Learning Outcomes
This project helped me understand:
- React Components
- Props and State
- Context API
- Conditional Rendering
- Event Handling
- Local Storage Integration
- Component Communication

## Future Improvements
- Backend Integration
- Database Support
- JWT Authentication
- Search and Filter Tasks
- Task Due Dates and Notifications

## Author
**Tushar Sharma**
