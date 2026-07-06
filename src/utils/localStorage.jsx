const employees= [
    {
      "id": 1,
      "firstName": "Rahul",
      "email": "rahul1@ex.com",
      "password": "123",
      "taskNumbers": {
        "active": 2,
        "newTask": 4,
        "completed": 1,
        "failed": 0,
    },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Design Login Page",
          "taskDescription": "Create a responsive login page UI.",
          "taskDate": "2026-06-15",
          "category": "Design"
        },
        {
          "active": true,
          "newTask": false,
          "completed": false,
          "failed": false,
          "taskTitle": "Fix Navbar Bug",
          "taskDescription": "Resolve alignment issue in navbar.",
          "taskDate": "2026-06-16",
          "category": "Bug Fix"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Set Up Git Repository",
          "taskDescription": "Initialize and push project to GitHub.",
          "taskDate": "2026-06-10",
          "category": "Setup"
        }
      ]
    },
    {
      "id": 2,
      "firstName": "sneha",
      "email": "sneha1@ex.com",
      "password": "123",
      "taskNumbers": {
      "active": 2,
      "newTask": 2,
      "completed": 8,
      "failed": 0
    },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Create Dashboard",
          "taskDescription": "Develop employee dashboard layout.",
          "taskDate": "2026-06-17",
          "category": "Frontend"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Add Footer",
          "taskDescription": "Implement footer component.",
          "taskDate": "2026-06-11",
          "category": "Frontend"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "taskTitle": "Optimize Images",
          "taskDescription": "Compress website images.",
          "taskDate": "2026-06-09",
          "category": "Performance"
        },
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Update Profile Page",
          "taskDescription": "Add profile editing feature.",
          "taskDate": "2026-06-18",
          "category": "Frontend"
        }
      ]
    },
    { 
    "id": 3,
    "firstName": "Priya",
    "email": "priya3@ex.com",
    "password": "123",
    "taskNumbers": {
    "active": 3,
    "newTask": 2,
    "completed": 1,
    "failed": 1,
    },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Build API",
          "taskDescription": "Create REST API endpoints.",
          "taskDate": "2026-06-19",
          "category": "Backend"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Database Schema",
          "taskDescription": "Design MongoDB collections.",
          "taskDate": "2026-06-12",
          "category": "Database"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "taskTitle": "Deploy Server",
          "taskDescription": "Deploy backend on VPS.",
          "taskDate": "2026-06-08",
          "category": "DevOps"
        },
        {
          "active": true,
          "newTask": false,
          "completed": false,
          "failed": false,
          "taskTitle": "JWT Authentication",
          "taskDescription": "Implement JWT-based auth.",
          "taskDate": "2026-06-20",
          "category": "Security"
        },
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Add Logging",
          "taskDescription": "Integrate Winston logger.",
          "taskDate": "2026-06-21",
          "category": "Backend"
        }
      ]
    },
    {
    "id": 4,
    "firstName": "Neha",
    "email": "Neha4@ex.com",
    "password": "123",
    "taskNumbers": {
    "active": 1,
    "newTask": 1,
    "completed": 1,
    "failed": 1,
    },
      "tasks": [
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Write Test Cases",
          "taskDescription": "Create unit tests for components.",
          "taskDate": "2026-06-13",
          "category": "Testing"
        },
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "API Integration",
          "taskDescription": "Connect frontend with backend APIs.",
          "taskDate": "2026-06-18",
          "category": "Integration"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "taskTitle": "Fix Payment Bug",
          "taskDescription": "Resolve payment gateway issue.",
          "taskDate": "2026-06-07",
          "category": "Bug Fix"
        }
      ]
    },
    {
    "id": 5,
    "firstName": "Arjun",
    "email": "Arjun5@ex.com",
    "password": "123",
    "taskNumbers": {
    "active": 4,
    "newTask": 2,
    "completed": 1,
    "failed": 1,
    },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Prepare Documentation",
          "taskDescription": "Write project documentation.",
          "taskDate": "2026-06-22",
          "category": "Documentation"
        },
        {
          "active": true,
          "newTask": false,
          "completed": false,
          "failed": false,
          "taskTitle": "Code Review",
          "taskDescription": "Review pull requests.",
          "taskDate": "2026-06-20",
          "category": "Review"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Create README",
          "taskDescription": "Add setup instructions.",
          "taskDate": "2026-06-14",
          "category": "Documentation"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "taskTitle": "Fix CSS Issues",
          "taskDescription": "Correct responsive layout bugs.",
          "taskDate": "2026-06-06",
          "category": "CSS"
        },
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Dark Mode Feature",
          "taskDescription": "Implement dark mode support.",
          "taskDate": "2026-06-23",
          "category": "Feature"
        }
      ]
    }
  ]
  const admin= [{
    "id": 6,
    "email": "admin@example.com",
    "password": "123"
  }];


export const setLocalStorage=()=>{
  localStorage.setItem('employees', JSON.stringify(employees))
  localStorage.setItem('admin', JSON.stringify(admin))
  
}


export const getLocalStorage=()=>{
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  return {employees,admin}

}
