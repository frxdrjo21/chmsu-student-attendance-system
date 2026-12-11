const STORAGE_KEY = 'chmsu_ams_data_v3';
const THEME_KEY = 'chmsu_ams_theme';

const DEFAULT_STUDENTS = [
  { id: '20251510', name: 'Alcuizar, Goldwyn Josh Gayo', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251650', name: 'Baguio, Leo Jay Bais', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251680', name: 'Bañas, Rhoman Pescador', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251698', name: 'Bautista, Marissa Angelino', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251546', name: 'Biadog, Mary Elena Laine Arevalo', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251728', name: 'Bolar, Ahron', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251499', name: 'Busilacan, Anna Liza Sitchon', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251412', name: 'Carampatana, Ciara', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251576', name: 'Corpuz, Ernie Jr. Capillano', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251633', name: 'Demegillo, Jarkia Bediopacio', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251627', name: 'Dence, Kherbymhar Fernandez', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251439', name: 'Donesa, Den Marie Deriada', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251699', name: 'Duca, David Rupert Cabrera', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251744', name: 'Erasmo, Dhanice Marinduque', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251769', name: 'Ferrer, Janfrel Aplaon', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251765', name: 'Galono, Danica Miasis', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251648', name: 'Labto, Kenneth Jhey Majan', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251677', name: 'Legarde, Julienne Kaye Dusaran', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251532', name: 'Mario, Ven Joseph Burdeos', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251637', name: 'Nombrado, Carl Edril Bais', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251730', name: 'Obregon, Julia Hanna Barzo', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251754', name: 'Panilan, Sherlyn Sardañas', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251522', name: 'Penetrante, Frederick Jr. Rojo', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251760', name: 'Quingco, Daine Melca', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251853', name: 'Robide, Jazper Zyre Pionora', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251747', name: 'San Juan, Jewel Treyes', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251808', name: 'Sedeño, Patrick Samson', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251751', name: 'Severo, Benedict Hernandez', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251570', name: 'Silva, Ma. Katrina Malayas', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251558', name: 'Sotela, Michael Tumilos', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251720', name: 'Tolentino, Chloe Jereza', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' },
  { id: '20251624', name: 'Uy, Chrislyn Jae Perez', section: 'BSIS 2D', status: 'Present', timeIn: '--', remarks: '' }
];

let state = loadState();
let resetArmed = false;
let activePassStudentId = null;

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
    session: 'GECCON - The Contemporary World (BSIS 2D)',
    notes: '',
    logs: [
      { text: 'Loaded BSIS 2D Official Roster (32 Students)', time: getCurrentTimeStr() }
    ],
    students: JSON.parse(JSON.stringify(DEFAULT_STUDENTS))
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getCurrentTimeStr() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/* Dark Mode System */
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  const btn = document.getElementById('darkModeBtn');
  if (btn) {
    btn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  }
}

applyTheme(localStorage.getItem(THEME_KEY) || 'light');

document.getElementById('darkModeBtn').addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, nextTheme);
  applyTheme(nextTheme);
});

/* Live Real-Time Date & Clock System */
function updateClock() {
  const now = new Date();
  const datePart = now.toLocaleDateString('en-PH', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  });
  const timePart = now.toLocaleTimeString('en-PH', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  document.getElementById('liveClock').textContent = `${datePart} • ${timePart}`;
}
setInterval(updateClock, 1000);
updateClock();

/* Subtle Terminal Beep on Successful Check-in */
function playSuccessBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch (e) {
    // Ignore audio restriction if browser blocks autoplay
  }
}

/* Render All Views */
function renderAll() {
  const campusEl = document.getElementById('campusSelect');
  const sessionEl = document.getElementById('sessionSelect');

  if ([...campusEl.options].some(o => o.value === state.campus)) {
    campusEl.value = state.campus;
  }
  if ([...sessionEl.options].some(o => o.value === state.session)) {
    sessionEl.value = state.session;
  }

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
        <small>${student.id} • ${student.timeIn || '--'}</small>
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
  const countBadge = document.getElementById('logCountBadge');
  list.innerHTML = '';
  countBadge.textContent = `${state.logs.length} logs`;

  state.logs.slice(0, 15).forEach(item => {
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

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="muted" style="text-align:center;padding:1.5rem;">No matching students found.</td></tr>`;
    return;
  }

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
      <td class="mono">${student.timeIn || '--'}</td>
      <td>
        <input type="text" class="table-input remarks-input" data-id="${student.id}" value="${student.remarks || ''}" placeholder="Add remark..." />
      </td>
      <td>
        <div class="action-cell">
          <button type="button" class="qr-mini-btn view-pass-btn" data-id="${student.id}">QR Pass</button>
          <button type="button" class="btn-del-mini delete-student-btn" data-id="${student.id}" title="Remove student">✕</button>
        </div>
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

  document.querySelectorAll('.delete-student-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetId = e.target.dataset.id;
      const st = state.students.find(s => s.id === targetId);
      if (st && confirm(`Remove ${st.name} (${st.id}) from roster?`)) {
        state.students = state.students.filter(s => s.id !== targetId);
        state.logs.unshift({
          text: `Removed ${st.id} (${st.name}) from roster`,
          time: getCurrentTimeStr()
        });
        saveState();
        renderAll();
      }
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

/* Check-in Form (Supports both 8-digit Student ID and CHMSU QR Payload) */
function processTerminalInput(rawValue, statusVal) {
  const feedback = document.getElementById('checkinFeedback');
  const idMatch = rawValue.match(/\d{8}/);
  const cleanId = idMatch ? idMatch[0] : rawValue.trim();

  const updated = updateStudentStatus(cleanId, statusVal);
  if (updated) {
    playSuccessBeep();
    feedback.className = 'feedback-box success-banner';
    feedback.innerHTML = `
      <span class="success-title">✓ Attendance Recorded Successfully!</span>
      <span><strong>${updated.name}</strong> (<code>${updated.id}</code>) marked <strong>${updated.status}</strong> at <strong>${updated.timeIn}</strong>.</span>
    `;
    return true;
  } else {
    feedback.className = 'feedback-box error-banner';
    feedback.innerHTML = `<strong>Student Not Found:</strong> ID <code>${cleanId}</code> is not registered in this session.`;
    return false;
  }
}

document.getElementById('checkinForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const idInput = document.getElementById('studentIdInput');
  const statusVal = document.getElementById('checkinStatusSelect').value;

  if (processTerminalInput(idInput.value, statusVal)) {
    idInput.value = '';
  }
  idInput.focus();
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

/* Bulk Mark All Present */
document.getElementById('markAllPresentBtn').addEventListener('click', () => {
  const nowStr = getCurrentTimeStr();
  state.students.forEach(s => {
    s.status = 'Present';
    if (!s.timeIn || s.timeIn === '--') {
      s.timeIn = nowStr;
    }
  });
  state.logs.unshift({
    text: `Bulk action: All ${state.students.length} students marked Present`,
    time: nowStr
  });
  saveState();
  renderAll();
});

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

  if (!/^\d{8}$/.test(id)) {
    alert('Please enter a valid 8-digit Student ID.');
    return;
  }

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
    text: `Registered ${id} (${name}) as ${status}`,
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
  activePassStudentId = student.id;
  document.getElementById('passName').textContent = student.name;
  document.getElementById('passId').textContent = student.id;
  document.getElementById('passSection').textContent = `${student.section} • ${state.session}`;
  document.getElementById('passCampus').textContent = state.campus;
  document.getElementById('passStatus').textContent = student.status;
  document.getElementById('passTime').textContent = student.timeIn || '--';

  const qrBox = document.getElementById('qrVisual');
  qrBox.innerHTML = '';

  if (typeof QRCode !== 'undefined') {
    new QRCode(qrBox, {
      text: student.id,
      width: 152,
      height: 152,
      colorDark: '#0b5d3b',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  } else {
    qrBox.textContent = student.id;
  }

  qrModal.classList.remove('hidden');
}

document.getElementById('simulateQrScanBtn').addEventListener('click', () => {
  if (!activePassStudentId) return;
  const statusVal = document.getElementById('checkinStatusSelect').value;
  processTerminalInput(activePassStudentId, statusVal);
  qrModal.classList.add('hidden');
});

document.getElementById('downloadQrBtn').addEventListener('click', () => {
  if (!activePassStudentId) return;
  const qrBox = document.getElementById('qrVisual');
  const img = qrBox.querySelector('img');
  const canvas = qrBox.querySelector('canvas');
  const dataUrl = img && img.src ? img.src : canvas ? canvas.toDataURL('image/png') : null;

  if (dataUrl) {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `CHMSU_QR_${activePassStudentId}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
});

/* CSV Export & Print */
document.getElementById('exportCsvBtn').addEventListener('click', () => {
  const headers = ['Student ID', 'Full Name', 'Section', 'Status', 'Time In', 'Remarks', 'Campus', 'Session'];
  const rows = state.students.map(s => [
    s.id,
    `"${s.name.replace(/"/g, '""')}"`,
    `"${s.section.replace(/"/g, '""')}"`,
    s.status,
    s.timeIn || '--',
    `"${(s.remarks || '').replace(/"/g, '""')}"`,
    `"${state.campus.replace(/"/g, '""')}"`,
    `"${state.session.replace(/"/g, '""')}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `CHMSU_Attendance_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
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

/* ==========================================================================
   INTERACTIVE MOUSE-REACTIVE CONSTELLATION & CURSOR SPOTLIGHT ENGINE
   ========================================================================== */
(function initInteractiveBackground() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: -9999, y: -9999, radius: 170 };
  const ripples = [];
  const particles = [];
  const PARTICLE_COUNT = Math.min(75, Math.floor((width * height) / 16000));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;

    const chip = e.target.closest('.student-chip');
    if (chip) {
      const rect = chip.getBoundingClientRect();
      chip.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      chip.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    }
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener('click', (e) => {
    ripples.push({
      x: e.clientX,
      y: e.clientY,
      radius: 4,
      maxRadius: 130,
      alpha: 0.45
    });
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.65;
      this.vy = (Math.random() - 0.5) * 0.65;
      this.size = Math.random() * 2.2 + 1.2;
      this.isGold = Math.random() > 0.78;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.hypot(dx, dy);
      if (dist < mouse.radius && dist > 28) {
        this.x += (dx / dist) * 0.55;
        this.y += (dy / dist) * 0.55;
      }
    }

    draw(isDark) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      if (this.isGold) {
        ctx.fillStyle = isDark ? 'rgba(250, 204, 21, 0.75)' : 'rgba(202, 138, 4, 0.55)';
      } else {
        ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.7)' : 'rgba(11, 93, 59, 0.42)';
      }
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.body.classList.contains('dark-mode');

    if (mouse.x > 0 && mouse.y > 0) {
      const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240);
      if (isDark) {
        grad.addColorStop(0, 'rgba(16, 185, 129, 0.14)');
        grad.addColorStop(0.5, 'rgba(234, 179, 8, 0.05)');
        grad.addColorStop(1, 'transparent');
      } else {
        grad.addColorStop(0, 'rgba(11, 93, 59, 0.09)');
        grad.addColorStop(0.5, 'rgba(234, 179, 8, 0.04)');
        grad.addColorStop(1, 'transparent');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      p1.update();
      p1.draw(isDark);

      const distMouse = Math.hypot(mouse.x - p1.x, mouse.y - p1.y);
      if (distMouse < mouse.radius) {
        const opacity = (1 - distMouse / mouse.radius) * (isDark ? 0.55 : 0.35);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = isDark
          ? `rgba(250, 204, 21, ${opacity})`
          : `rgba(11, 93, 59, ${opacity})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        if (dist < 115) {
          const opacity = (1 - dist / 115) * (isDark ? 0.24 : 0.14);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = isDark
            ? `rgba(16, 185, 129, ${opacity})`
            : `rgba(11, 93, 59, ${opacity})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += 3.5;
      r.alpha -= 0.014;
      if (r.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = isDark
        ? `rgba(250, 204, 21, ${r.alpha})`
        : `rgba(11, 93, 59, ${r.alpha})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    requestAnimationFrame(animate);
  }

  animate();
})();

/* ==========================================================================
   CIRCULAR FAVICON GENERATOR (Pabilog na CHMSU Logo sa Browser Tab)
   ========================================================================== */
(function makeCircularFavicon() {
  const img = new Image();
  img.src = './chmsu-logo.jpg';

  img.onload = () => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Gumawa ng pabilog na mask
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // Puting background sa loob ng bilog para malinis ang gilid
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    // I-draw ang CHMSU logo sa loob ng bilog
    ctx.drawImage(img, 0, 0, size, size);

    // I-update o gumawa ng <link rel="icon"> sa <head>
    let link = document.querySelector("link[rel*='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.type = 'image/png';
    link.href = canvas.toDataURL('image/png');
  };
})();
