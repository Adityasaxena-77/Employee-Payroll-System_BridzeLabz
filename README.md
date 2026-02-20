# 🧾 Employee Payroll System (EPS)

A full-stack Node.js/Express/EJS web application to manage employee records and calculate monthly payroll.

## Features
- 📊 **Dashboard** — Stats cards (total employees, departments, basic/tax/net salary, average salary) + employee table
- ➕ **Add Employee** — Form with live tax/net salary preview
- ✏️ **Edit Employee** — Pre-filled form with live preview
- 🗑️ **Delete Employee** — One-click with confirmation
- 💾 **JSON persistence** — All data saved in `employees.json`
- ✅ **Validation** — No empty names, no negative salaries
- 🔢 **Payroll calculation** — Tax = 12%, Net = Basic - Tax

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the server
node server.js

# 3. Open in browser
http://localhost:3000
```

## Directory Structure

```
payroll-app/
├── modules/
│   └── fileHandler.js    # Custom fs.promises module (read/write)
├── public/
│   └── style.css         # All styling
├── views/
│   ├── index.ejs         # Dashboard
│   ├── add.ejs           # Add employee form
│   └── edit.ejs          # Edit employee form
├── employees.json        # JSON database (3 sample employees)
├── server.js             # Express server + all routes
├── package.json
└── README.md
```

## Routes

| Method | Path          | Description             |
|--------|---------------|-------------------------|
| GET    | `/`           | Dashboard               |
| GET    | `/add`        | Show add form           |
| POST   | `/add`        | Create new employee     |
| GET    | `/edit/:id`   | Show edit form          |
| POST   | `/edit/:id`   | Update employee         |
| GET    | `/delete/:id` | Delete employee         |
