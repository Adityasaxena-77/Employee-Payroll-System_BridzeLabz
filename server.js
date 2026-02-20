const express = require('express');
const path = require('path');
const { read, write } = require('./modules/fileHandler');

const app = express();
const PORT = 3000;

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Helper: format date
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
app.get('/', async (req, res) => {
  const employees = await read();

  const totalBasic = employees.reduce((sum, e) => sum + e.salary, 0);
  const totalTax = totalBasic * 0.12;
  const totalNet = totalBasic - totalTax;
  const avgSalary = employees.length ? totalBasic / employees.length : 0;
  const departments = new Set(employees.map(e => e.department)).size;

  res.render('index', {
    employees,
    totalEmployees: employees.length,
    departments,
    totalBasic,
    totalTax,
    totalNet,
    avgSalary,
    formatDate
  });
});

// ─── ADD EMPLOYEE ─────────────────────────────────────────────────────────────
app.get('/add', (req, res) => {
  res.render('add', { error: null });
});

app.post('/add', async (req, res) => {
  const { name, gender, department, salary, startDate } = req.body;

  if (!name || !name.trim()) {
    return res.render('add', { error: 'Name cannot be empty.' });
  }
  const salaryNum = Number(salary);
  if (isNaN(salaryNum) || salaryNum < 0) {
    return res.render('add', { error: 'Salary must be a non-negative number.' });
  }

  const employees = await read();
  employees.push({
    id: Date.now(),
    name: name.trim(),
    gender: gender || 'Other',
    department: department.trim(),
    salary: salaryNum,
    startDate: startDate || new Date().toISOString().split('T')[0]
  });
  await write(employees);
  res.redirect('/');
});

// ─── EDIT EMPLOYEE ────────────────────────────────────────────────────────────
app.get('/edit/:id', async (req, res) => {
  const employees = await read();
  const employee = employees.find(e => e.id == req.params.id);
  if (!employee) return res.redirect('/');
  res.render('edit', { employee, error: null });
});

app.post('/edit/:id', async (req, res) => {
  const { name, gender, department, salary, startDate } = req.body;

  if (!name || !name.trim()) {
    const employees = await read();
    const employee = employees.find(e => e.id == req.params.id);
    return res.render('edit', { employee, error: 'Name cannot be empty.' });
  }
  const salaryNum = Number(salary);
  if (isNaN(salaryNum) || salaryNum < 0) {
    const employees = await read();
    const employee = employees.find(e => e.id == req.params.id);
    return res.render('edit', { employee, error: 'Salary must be a non-negative number.' });
  }

  const employees = await read();
  const idx = employees.findIndex(e => e.id == req.params.id);
  if (idx !== -1) {
    employees[idx] = {
      ...employees[idx],
      name: name.trim(),
      gender,
      department: department.trim(),
      salary: salaryNum,
      startDate
    };
    await write(employees);
  }
  res.redirect('/');
});

// ─── DELETE EMPLOYEE ──────────────────────────────────────────────────────────
app.get('/delete/:id', async (req, res) => {
  const employees = await read();
  const updated = employees.filter(e => e.id != req.params.id);
  await write(updated);
  res.redirect('/');
});

// ─── START SERVER ─────────────────────────────────────────────────────────────
app.listen(PORT, async () => {
  const employees = await read();
  console.log(`✅ Employee Payroll System running at http://localhost:${PORT}`);
  console.log(`📋 Loaded ${employees.length} employee(s):`, employees.map(e => e.name).join(', '));
});
