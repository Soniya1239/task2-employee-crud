const ENDPOINT = '/api/staff';
let staffList = [];
let targetDeleteId = null;

const gridBody = document.getElementById('staffGridBody');
const spinner = document.getElementById('spinner');
const toast = document.getElementById('toastMessage');
const filterBox = document.getElementById('filterBox');
const orderDropdown = document.getElementById('orderDropdown');
const countBadge = document.getElementById('staffCountBadge');

function notify(msg, isError = false) {
  toast.textContent = msg;
  toast.className = `toast ${isError ? 'toast-err' : 'toast-ok'}`;
  setTimeout(() => toast.classList.add('hidden'), 3500);
}

async function loadStaff() {
  spinner.classList.remove('hidden');
  try {
    const response = await fetch(ENDPOINT);
    if (!response.ok) throw new Error('Could not fetch staff directory');
    staffList = await response.json();
    countBadge.textContent = `Total Staff: ${staffList.length}`;
    drawTable();
  } catch (error) {
    notify(error.message, true);
  } finally {
    spinner.classList.add('hidden');
  }
}

function drawTable() {
  const term = filterBox.value.toLowerCase();
  const sortType = orderDropdown.value;

  let visible = staffList.filter(item =>
    item.full_name.toLowerCase().includes(term) ||
    item.dept_name.toLowerCase().includes(term) ||
    item.job_title.toLowerCase().includes(term)
  );

  if (sortType === 'alpha') {
    visible.sort((a, b) => a.full_name.localeCompare(b.full_name));
  } else if (sortType === 'pay-desc') {
    visible.sort((a, b) => Number(b.annual_salary) - Number(a.annual_salary));
  } else if (sortType === 'pay-asc') {
    visible.sort((a, b) => Number(a.annual_salary) - Number(b.annual_salary));
  }

  gridBody.innerHTML = '';
  if (visible.length === 0) {
    gridBody.innerHTML = '<tr><td colspan="7" style="text-align:center;">No records match your search.</td></tr>';
    return;
  }

  visible.forEach(person => {
    const cleanDate = person.hired_date.split('T');
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${person.staff_id}</td>
      <td><strong>${person.full_name}</strong></td>
      <td>${person.dept_name}</td>
      <td>${person.job_title}</td>
      <td>₹${Number(person.annual_salary).toLocaleString()}</td>
      <td>${cleanDate}</td>
      <td>
        <button class="action-btn edit-btn" onclick="showUpdateDialog(${person.staff_id})">Edit</button>
        <button class="action-btn del-btn" onclick="showRemoveDialog(${person.staff_id}, '${person.full_name}')">Delete</button>
      </td>
    `;
    gridBody.appendChild(tr);
  });
}

// Create Record
document.getElementById('createStaffForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const bodyData = {
    full_name: document.getElementById('fullName').value,
    dept_name: document.getElementById('deptName').value,
    job_title: document.getElementById('jobTitle').value,
    annual_salary: document.getElementById('annualSalary').value,
    hired_date: document.getElementById('hiredDate').value
  };

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyData)
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Failed to add record');

    e.target.reset();
    notify('New staff record created!');
    loadStaff();
  } catch (err) {
    notify(err.message, true);
  }
});

// Edit Record
function showUpdateDialog(id) {
  const member = staffList.find(s => s.staff_id === id);
  if (!member) return;

  document.getElementById('updId').value = member.staff_id;
  document.getElementById('updName').value = member.full_name;
  document.getElementById('updDept').value = member.dept_name;
  document.getElementById('updTitle').value = member.job_title;
  document.getElementById('updSalary').value = member.annual_salary;
  document.getElementById('updDate').value = member.hired_date.split('T');

  document.getElementById('updateDialog').classList.remove('hidden');
}

function hideUpdateDialog() {
  document.getElementById('updateDialog').classList.add('hidden');
}

document.getElementById('updateStaffForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('updId').value;
  const bodyData = {
    full_name: document.getElementById('updName').value,
    dept_name: document.getElementById('updDept').value,
    job_title: document.getElementById('updTitle').value,
    annual_salary: document.getElementById('updSalary').value,
    hired_date: document.getElementById('updDate').value
  };

  try {
    const res = await fetch(`${ENDPOINT}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyData)
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Update failed');

    hideUpdateDialog();
    notify('Staff details updated!');
    loadStaff();
  } catch (err) {
    notify(err.message, true);
  }
});

// Delete Record
function showRemoveDialog(id, name) {
  targetDeleteId = id;
  document.getElementById('removePrompt').textContent = `Permanently remove ${name} from the directory?`;
  document.getElementById('removeDialog').classList.remove('hidden');
}

function hideRemoveDialog() {
  targetDeleteId = null;
  document.getElementById('removeDialog').classList.add('hidden');
}

document.getElementById('confirmRemoveBtn').addEventListener('click', async () => {
  if (!targetDeleteId) return;
  try {
    const res = await fetch(`${ENDPOINT}/${targetDeleteId}`, { method: 'DELETE' });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Deletion failed');

    hideRemoveDialog();
    notify('Staff record removed.');
    loadStaff();
  } catch (err) {
    notify(err.message, true);
  }
});

filterBox.addEventListener('input', drawTable);
orderDropdown.addEventListener('change', drawTable);

loadStaff();