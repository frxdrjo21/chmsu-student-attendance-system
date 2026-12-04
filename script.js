const STORAGE_KEY = 'chmsu_ams_data_v1';

const DEFAULT_STUDENTS = [
  { id: '2025-00101', name: 'Penetrante, Fred Rojo', section: 'BSIS 2D', status: 'Present', timeIn: '07:54 AM', remarks: 'Class Beadle' },
  { id: '2025-00102', name: 'Villanueva, Camille Joy', section: 'BSIS 2D', status: 'Present', timeIn: '07:56 AM', remarks: '' },
  { id: '2025-00103', name: 'Magbanua, Jericho Luis', section: 'BSIS 2D', status: 'Late', timeIn: '08:14 AM', remarks: 'Traffic from Bacolod' },
  { id: '2025-00104', name: 'Gamboa, Alyssa Mae', section: 'BSIS 2D', status: 'Present', timeIn: '07:58 AM', remarks: '' },
  { id: '2025-00105', name: 'Sison, Rafael Benedict', section: 'BSIS 2D', status: 'Absent', timeIn: '--', remarks: 'No notice yet' },
  { id: '2025-00106', name: 'Tupas, Trisha Nicole', section: 'BSIS 2D', status: 'Present', timeIn: '07:59 AM', remarks: '' },
  { id: '2025-00107', name: 'Alvarez, Christian Paul', section: 'BSIS 2D', status: 'Present', timeIn: '08:00 AM', remarks: '' },
  { id: '2025-00108', name: 'Diaz, Bea Katrina', section: 'BSIS 2D', status: 'Absent', timeIn: '--', remarks: 'Medical excuse submitted' }
];

let state = loadState();
let resetArmed = false;

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Corrupted storage, resetting.', e);
    }
  }
  return {
    campus: 'Talisay Main Campus',
    session: 'IS 214 - Systems Analysis & Design (BSIS 2D)',
    notes: '',
    logs: [
      { text: '2025-00101 (Penetrante, Fred Rojo) marked Present', time: '07:54 AM' },
      { text: '2025-00103 (Magbanua, Jericho Luis) marked Late', time: '08:14 AM' }
    ],
    students: structuredClone(DEFAULT_STUDENTS)
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getCurrentTimeStr() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/* Live Clock */
function updateClock() {
  const now = new Date();
  document.getElementById('liveClock').textContent = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}
setInterval(updateClock, 1000);
updateClock();

/* Render All Views */
function renderAll() {
  document.getElementById('campusSelect').value = state.campus;
  document.getElementById('sessionSelect').value = state.session;
  document.getElementById('sessionNotes').value = state.notes || '';
  document.getElementById('reportMeta').textContent = `${state.campus} • ${state.session}`;

  renderStats();
  renderQuickCards();
  renderActivityLogs();
  renderRosterTable();
}

function renderStats() {
  const total = state.students.length;
  const present = state.students.filter(s => s.status === 'Present').length;
  const late = state.students.filter(s => s.status === 'Late').length;
  const absent = state.students.filter(s => s.status === 'Absent').length;
  const attended = present + late;
  const rate = total ? Math.round((attended / total) * 100) : 0;

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statPresent').textContent = present;
  document.getElementById('statLate').textContent = late;
  document.getElementById('statAbsent').textContent = absent;
  document.getElementById('statRate').textContent = `${rate}%`;
  document.getElementById('rateBar').style.width = `${rate}%`;

  const pPct = total ? Math.round((present / total) * 100) : 0;
  const lPct = total ? Math.round((late / total) * 100) : 0;
  const aPct = total ? Math.round((absent / total) * 100) : 0;

  document.getElementById('barPresent').style.width = `${pPct}%`;
  document.getElementById('barLate').style.width = `${lPct}%`;
  document.getElementById('barAbsent').style.width = `${aPct}%`;
  document.getElementById('pctPresent').textContent = `${pPct}%`;
  document.getElementById('pctLate').textContent = `${lPct}%`;
  document.getElementById('pctAbsent').textContent = `${aPct}%`;
}

function renderQuickCards() {
  const grid = document.getElementById('quickCardsGrid');
  grid.innerHTML = '';

  state.students.forEach(student => {
    const card = document.createElement('div');
    card.className = 'student-chip';
    card.innerHTML = `
      <div>
        <strong>${student.name}</strong>
        <small>${student.id} • ${student.timeIn}</small>
      </div>
      <div class="chip-actions">
        <span class="pill pill-${student.status}">${student.status}</span>
        <button type="button" class="qr-mini-btn" title="Show QR Attendance Pass">QR</button>
      </div>
    `;

    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('qr-mini-btn')) {
        openQrModal(student);
        return;
      }
      cycleStudentStatus(student.id);
    });

    grid.appendChild(card);
  });
}

function renderActivityLogs() {
  const list = document.getElementById('activityLogList');
  list.innerHTML = '';
  state.logs.slice(0, 12).forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.text}</span><strong class="mono">${item.time}</strong>`;
    list.appendChild(li);
  });
}

function renderRosterTable() {
  const tbody = document.getElementById('rosterTableBody');
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  const statusFilter = document.getElementById('statusFilter').value;

  tbody.innerHTML = '';

  const filtered = state.students.filter(s => {
    const matchesSearch =
      s.id.toLowerCase().includes(query) ||
      s.name.toLowerCase().includes(query) ||
      s.section.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  filtered.forEach(student => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="mono">${student.id}</td>
      <td><strong>${student.name}</strong></td>
      <td>${student.section}</td>
      <td>
        <select class="table-input status-dropdown" data-id="${student.id}">
          <option value="Present" ${student.status === 'Present' ? 'selected' : ''}>Present</option>
          <option value="Late" ${student.status === 'Late' ? 'selected' : ''}>Late</option>
          <option value="Absent" ${student.status === 'Absent' ? 'selected' : ''}>Absent</option>
        </select>
      </td>
      <td class="mono">${student.timeIn}</td>
      <td>
        <input type="text" class="table-input remarks-input" data-id="${student.id}" value="${student.remarks}" placeholder="Add remark..." />
      </td>
      <td>
        <button type="button" class="qr-mini-btn view-pass-btn" data-id="${student.id}">Pass</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelectorAll('.status-dropdown').forEach(sel => {
    sel.addEventListener('change', (e) => {
      updateStudentStatus(e.target.dataset.id, e.target.value);
    });
  });

  document.querySelectorAll('.remarks-input').forEach(inp => {
    inp.addEventListener('change', (e) => {
      const st = state.students.find(s => s.id === e.target.dataset.id);
      if (st) {
        st.remarks = e.target.value;
        saveState();
      }
    });
  });

  document.querySelectorAll('.view-pass-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const st = state.students.find(s => s.id === e.target.dataset.id);
      if (st) openQrModal(st);
    });
  });
}

/* Attendance Actions */
function updateStudentStatus(id, newStatus) {
  const student = state.students.find(s => s.id === id);
  if (!student) return false;

  student.status = newStatus;
  student.timeIn = newStatus === 'Absent' ? '--' : getCurrentTimeStr();

  state.logs.unshift({
    text: `${student.id} (${student.name}) marked ${newStatus}`,
    time: getCurrentTimeStr()
  });

  saveState();
  renderAll();
  return student;
}

function cycleStudentStatus(id) {
  const student = state.students.find(s => s.id === id);
  if (!student) return;
  const order = ['Present', 'Late', 'Absent'];
  const next = order[(order.indexOf(student.status) + 1) % order.length];
  updateStudentStatus(id, next);
}

/* Check-in Form */
document.getElementById('checkinForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const idInput = document.getElementById('studentIdInput');
  const statusVal = document.getElementById('checkinStatusSelect').value;
  const feedback = document.getElementById('checkinFeedback');
  const rawId = idInput.value.trim();

  const updated = updateStudentStatus(rawId, statusVal);
  if (updated) {
    feedback.innerHTML = `Logged <strong>${updated.name}</strong> (${updated.id}) as <strong>${updated.status}</strong> at ${updated.timeIn}.`;
    idInput.value = '';
  } else {
    feedback.innerHTML = `Student ID <code>${rawId}</code> not found in current roster.`;
  }
});

/* Tabs */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

/* Campus, Session & Notes Listeners */
document.getElementById('campusSelect').addEventListener('change', (e) => {
  state.campus = e.target.value;
  saveState();
  renderAll();
});

document.getElementById('sessionSelect').addEventListener('change', (e) => {
  state.session = e.target.value;
  saveState();
  renderAll();
});

document.getElementById('sessionNotes').addEventListener('input', (e) => {
  state.notes = e.target.value;
  saveState();
});

document.getElementById('searchInput').addEventListener('input', renderRosterTable);
document.getElementById('statusFilter').addEventListener('change', renderRosterTable);

/* Add Student Modal */
const addModal = document.getElementById('addStudentModal');
document.getElementById('openAddModalBtn').addEventListener('click', () => addModal.classList.remove('hidden'));
document.getElementById('closeAddModalBtn').addEventListener('click', () => addModal.classList.add('hidden'));
document.getElementById('cancelAddModalBtn').addEventListener('click', () => addModal.classList.add('hidden'));

document.getElementById('addStudentForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('newStudentId').value.trim();
  const name = document.getElementById('newStudentName').value.trim();
  const section = document.getElementById('newStudentSection').value.trim();
  const status = document.getElementById('newStudentStatus').value;

  if (state.students.some(s => s.id === id)) {
    alert('Student ID already exists in this roster.');
    return;
  }

  state.students.push({
    id,
    name,
    section,
    status,
    timeIn: status === 'Absent' ? '--' : getCurrentTimeStr(),
    remarks: ''
  });

  state.logs.unshift({
    text: `Added ${id} (${name}) as ${status}`,
    time: getCurrentTimeStr()
  });

  saveState();
  renderAll();
  e.target.reset();
  document.getElementById('newStudentSection').value = 'BSIS 2D';
  addModal.classList.add('hidden');
});

/* QR Attendance Pass Modal */
const qrModal = document.getElementById('qrPassModal');
document.getElementById('closeQrModalBtn').addEventListener('click', () => qrModal.classList.add('hidden'));

function openQrModal(student) {
  document.getElementById('passName').textContent = student.name;
  document.getElementById('passId').textContent = student.id;
  document.getElementById('passSection').textContent = `${student.section} • ${state.session}`;
  document.getElementById('passCampus').textContent = state.campus;
  document.getElementById('passStatus').textContent = student.status;
  document.getElementById('passTime').textContent = student.timeIn;

  // Deterministic pseudo-QR matrix based on student ID
  const qrBox = document.getElementById('qrVisual');
  qrBox.innerHTML = '';
  const seed = student.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  for (let i = 0; i < 49; i++) {
    const cell = document.createElement('div');
    const isCorner = (i < 3 || (i >= 4 && i < 7)) && (i % 7 < 3 || i % 7 > 3);
    const filled = isCorner || ((seed * (i + 3)) % 5 !== 0);
    cell.className = filled ? 'qr-cell' : 'qr-cell empty';
    qrBox.appendChild(cell);
  }

  qrModal.classList.remove('hidden');
}

/* CSV Export & Print */
document.getElementById('exportCsvBtn').addEventListener('click', () => {
  const headers = ['Student ID', 'Full Name', 'Section', 'Status', 'Time In', 'Remarks', 'Campus', 'Session'];
  const rows = state.students.map(s => [
    s.id,
    `"${s.name}"`,
    `"${s.section}"`,
    s.status,
    s.timeIn,
    `"${s.remarks}"`,
    `"${state.campus}"`,
    `"${state.session}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `CHMSU_Attendance_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('printReportBtn').addEventListener('click', () => window.print());

/* Two-Step Reset Demo Button */
const resetBtn = document.getElementById('resetDemoBtn');
resetBtn.addEventListener('click', () => {
  if (!resetArmed) {
    resetArmed = true;
    resetBtn.textContent = 'Confirm Reset?';
    setTimeout(() => {
      resetArmed = false;
      resetBtn.textContent = 'Reset Demo';
    }, 3000);
    return;
  }
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  resetArmed = false;
  resetBtn.textContent = 'Reset Demo';
  renderAll();
});

renderAll();
