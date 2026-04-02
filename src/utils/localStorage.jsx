
const employees = [

  {
    id: 1,
    firstname: "Amit",
    email: "employee1@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Design UI",
        description: "Create login page UI",
        date: "2026-03-30",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Bug",
        description: "Resolve navbar issue",
        date: "2026-03-28",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Write Docs",
        description: "Prepare API documentation",
        date: "2026-03-29",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    firstname: "Priya",
    email: "employee2@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Database Setup",
        description: "Setup MongoDB",
        date: "2026-03-27",
        category: "Backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "API Integration",
        description: "Connect frontend to API",
        date: "2026-03-28",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Testing",
        description: "Perform unit testing",
        date: "2026-03-29",
        category: "QA",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    firstname: "Rahul",
    email: "employee3@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Create Dashboard",
        description: "Admin dashboard UI",
        date: "2026-03-30",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Optimize Code",
        description: "Improve performance",
        date: "2026-03-28",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix Errors",
        description: "Resolve console errors",
        date: "2026-03-29",
        category: "Debugging",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    firstname: "Sneha",
    email: "employee4@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Deploy App",
        description: "Deploy on server",
        date: "2026-03-30",
        category: "DevOps",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Code Review",
        description: "Review teammate code",
        date: "2026-03-28",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix Crash",
        description: "App crashing issue",
        date: "2026-03-29",
        category: "Debugging",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    firstname: "Karan",
    email: "employee5@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "UI Testing",
        description: "Check responsiveness",
        date: "2026-03-30",
        category: "QA",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Update CSS",
        description: "Improve styling",
        date: "2026-03-28",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix Layout",
        description: "Resolve alignment issues",
        date: "2026-03-29",
        category: "Design",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const admin = [
  {
    id: 6,
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage= () => {
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))

}
export const getLocalStorage= () => {
    const employee = JSON.parse(localStorage.getItem('employees'))
    const Admin = JSON.parse(localStorage.getItem('admin'))
    return { employee, Admin }
}