/* ═══════════════════════════════════════════════
   UI.JS — Shared UI components & renderers
   Modals HTML injector, sidebar, topbar
═══════════════════════════════════════════════ */

/* ─── SIDEBAR ───────────────────────────────── */
const ADMIN_NAV = [
  { section: 'Overview' },
  { id: 'dashboard',  label: 'Dashboard',       icon: '📊', href: 'admin-dashboard.html' },
  { section: 'Cases' },
  { id: 'cases',      label: 'All Cases',        icon: '📁', href: 'admin-cases.html' },
  { id: 'hearings',   label: 'Hearings',         icon: '🏛️', href: 'admin-hearings.html' },
  { section: 'Records' },
  { id: 'verdicts',   label: 'Verdicts',         icon: '⚖️', href: 'admin-verdicts.html' },
  { id: 'penalties',  label: 'Fines & Charges',  icon: '💰', href: 'admin-penalties.html' },
  { section: 'Reports' },
  { id: 'reports',    label: 'Statistics',       icon: '📈', href: 'admin-reports.html' },
];

function buildSidebar(activeId) {
  const session = DB.getSession();
  const sb = document.getElementById('sidebar');
  if (!sb) return;
  sb.innerHTML = ADMIN_NAV.map(item => {
    if (item.section) return `<div class="sidebar-section">${item.section}</div>`;
    return `<a class="nav-item ${item.id === activeId ? 'active' : ''}" href="${item.href}">
      <span class="nav-icon">${item.icon}</span>${item.label}
    </a>`;
  }).join('') + `
    <div class="nav-logout">
      <div class="nav-item" onclick="logout()" style="color:rgba(255,100,100,0.6)">
        <span class="nav-icon">🚪</span>Logout
      </div>
    </div>`;

  /* topbar user info */
  const userEl = document.getElementById('topbarUser');
  if (userEl && session) {
    userEl.innerHTML = `<span>${session.name}</span>`;
  }
}

/* ─── MODALS HTML ───────────────────────────── */
function injectModals() {
  document.body.insertAdjacentHTML('beforeend', `

  <!-- CASE MODAL -->
  <div class="modal-overlay" id="caseModal">
    <div class="modal">
      <div class="modal-header">
        <h3 id="caseModalTitle">Add New Case</h3>
        <button class="modal-close" onclick="closeModal('caseModal')">✕</button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">Case Number *</label>
            <input class="form-input" type="text" id="f_caseNo" placeholder="e.g. CR-2024-001">
          </div>
          <div class="form-group">
            <label class="form-label">Case Type</label>
            <select class="form-select" id="f_caseType">
              <option>Criminal</option><option>Civil</option><option>Family</option>
              <option>Corporate</option><option>Constitutional</option><option>Appellate</option>
            </select>
          </div>
          <div class="form-group full">
            <label class="form-label">Case Title *</label>
            <input class="form-input" type="text" id="f_title" placeholder="State vs. Defendant Name">
          </div>
          <div class="form-group">
            <label class="form-label">Defendant Name *</label>
            <input class="form-input" type="text" id="f_defendant">
          </div>
          <div class="form-group">
            <label class="form-label">Defendant ID / NIC</label>
            <input class="form-input" type="text" id="f_defId">
          </div>
          <div class="form-group">
            <label class="form-label">Presiding Judge</label>
            <input class="form-input" type="text" id="f_judge">
          </div>
          <div class="form-group">
            <label class="form-label">Court</label>
            <input class="form-input" type="text" id="f_court" placeholder="e.g. District Court, Lahore">
          </div>
          <div class="form-group">
            <label class="form-label">Filing Date</label>
            <input class="form-input" type="date" id="f_filingDate">
          </div>
          <div class="form-group">
            <label class="form-label">Next Hearing Date</label>
            <input class="form-input" type="date" id="f_nextHearing">
          </div>
          <div class="form-group">
            <label class="form-label">Status</label>
            <select class="form-select" id="f_status">
              <option>Pending</option><option>Hearing</option><option>Guilty</option>
              <option>Acquitted</option><option>Dismissed</option><option>Appeal</option>
            </select>
          </div>
          <div class="form-group full">
            <label class="form-label">Case Summary</label>
            <textarea class="form-textarea" id="f_summary" rows="3" placeholder="Brief description of the case…"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Prosecution Counsel</label>
            <input class="form-input" type="text" id="f_prosecution">
          </div>
          <div class="form-group">
            <label class="form-label">Defense Counsel</label>
            <input class="form-input" type="text" id="f_defense">
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal('caseModal')">Cancel</button>
        <button class="btn btn-primary" onclick="saveCase()">Save Case</button>
      </div>
    </div>
  </div>

  <!-- VERDICT MODAL -->
  <div class="modal-overlay" id="verdictModal">
    <div class="modal">
      <div class="modal-header">
        <h3>Record Verdict &amp; Sentence</h3>
        <button class="modal-close" onclick="closeModal('verdictModal')">✕</button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">Verdict *</label>
            <select class="form-select" id="v_verdict">
              <option>Guilty</option><option>Acquitted</option><option>Dismissed</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Verdict Date *</label>
            <input class="form-input" type="date" id="v_date">
          </div>
          <div class="form-group full">
            <label class="form-label">Sentence / Judgment *</label>
            <textarea class="form-textarea" id="v_sentence" rows="4" placeholder="Describe the sentence, imprisonment term, probation, community service…"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Imprisonment (years)</label>
            <input class="form-input" type="number" id="v_prison" min="0" placeholder="0">
          </div>
          <div class="form-group">
            <label class="form-label">Probation (months)</label>
            <input class="form-input" type="number" id="v_probation" min="0" placeholder="0">
          </div>
          <div class="form-group full">
            <label class="form-label">Judge's Remarks</label>
            <textarea class="form-textarea" id="v_remarks" rows="3" placeholder="Additional remarks by the presiding judge…"></textarea>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal('verdictModal')">Cancel</button>
        <button class="btn btn-primary" onclick="saveVerdict()">Record Verdict</button>
      </div>
    </div>
  </div>

  <!-- CHARGE MODAL -->
  <div class="modal-overlay" id="chargeModal">
    <div class="modal">
      <div class="modal-header">
        <h3>Add Charge / Fine</h3>
        <button class="modal-close" onclick="closeModal('chargeModal')">✕</button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="form-group full">
            <label class="form-label">Charge Description *</label>
            <input class="form-input" type="text" id="c_desc" placeholder="e.g. Section 302 — Murder">
          </div>
          <div class="form-group">
            <label class="form-label">Category</label>
            <select class="form-select" id="c_cat">
              <option>Felony</option><option>Misdemeanor</option><option>Civil Penalty</option>
              <option>Fine</option><option>Contempt</option><option>Other</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Fine Amount (PKR)</label>
            <input class="form-input" type="number" id="c_fine" min="0" placeholder="0">
          </div>
          <div class="form-group full">
            <label class="form-label">Notes</label>
            <textarea class="form-textarea" id="c_notes" rows="2" placeholder="Additional notes about this charge…"></textarea>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal('chargeModal')">Cancel</button>
        <button class="btn btn-primary" onclick="saveCharge()">Add Charge</button>
      </div>
    </div>
  </div>

  <!-- HEARING MODAL -->
  <div class="modal-overlay" id="hearingModal">
    <div class="modal">
      <div class="modal-header">
        <h3>Add Hearing Record</h3>
        <button class="modal-close" onclick="closeModal('hearingModal')">✕</button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">Hearing Date *</label>
            <input class="form-input" type="date" id="h_date">
          </div>
          <div class="form-group">
            <label class="form-label">Hearing Type</label>
            <select class="form-select" id="h_type">
              <option>Initial Hearing</option><option>Evidence Submission</option>
              <option>Cross Examination</option><option>Arguments</option>
              <option>Final Hearing</option><option>Sentencing</option>
            </select>
          </div>
          <div class="form-group full">
            <label class="form-label">Proceedings / Notes</label>
            <textarea class="form-textarea" id="h_notes" rows="4" placeholder="Summary of what occurred during this hearing…"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Outcome</label>
            <select class="form-select" id="h_outcome">
              <option>Adjourned</option><option>Evidence Accepted</option>
              <option>Objection Sustained</option><option>Objection Overruled</option><option>Completed</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Next Hearing Date</label>
            <input class="form-input" type="date" id="h_next">
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeModal('hearingModal')">Cancel</button>
        <button class="btn btn-primary" onclick="saveHearing()">Add Hearing</button>
      </div>
    </div>
  </div>

  <!-- TOAST -->
  <div class="toast" id="toast"></div>
  `);
}

/* ─── CASE ROWS for tables ───────────────────── */
function casesTableRows(arr, opts = {}) {
  if (!arr.length) {
    return `<tr><td colspan="8"><div class="empty-state"><div class="empty-icon">📁</div>No cases found</div></td></tr>`;
  }
  return arr.map(c => `<tr>
    <td class="td-mono td-link" onclick="window.location='admin-case-detail.html?id=${c.id}'">${c.caseNo}</td>
    <td class="td-link" onclick="window.location='admin-case-detail.html?id=${c.id}'">${c.title}</td>
    <td><span class="tag">${c.caseType}</span></td>
    <td>${c.defendant}</td>
    <td style="font-size:0.63rem;color:var(--steel)">${c.judge || '—'}</td>
    <td class="td-mono">${fmtDate(c.filingDate)}</td>
    <td>${badge(c.status)}</td>
    <td>
      <div class="td-actions">
        <a href="admin-case-detail.html?id=${c.id}" class="btn btn-outline btn-sm">View</a>
        <button class="btn btn-outline btn-sm" onclick="openEditCase('${c.id}')">Edit</button>
        <button class="btn btn-danger btn-sm"  onclick="deleteCaseRow('${c.id}')">Del</button>
      </div>
    </td>
  </tr>`).join('');
}

/* ─── CRUD helpers (used across multiple pages) ─ */
let _editingCaseId = null;
let _verdictTargetId = null;
let _chargeTargetId = null;
let _hearingTargetId = null;

function openAddCase() {
  _editingCaseId = null;
  const t = document.getElementById('caseModalTitle');
  if (t) t.textContent = 'Add New Case';
  ['f_caseNo','f_title','f_defendant','f_defId','f_judge','f_court','f_filingDate','f_nextHearing','f_summary','f_prosecution','f_defense']
    .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  const ct = document.getElementById('f_caseType'); if (ct) ct.value = 'Criminal';
  const st = document.getElementById('f_status');   if (st) st.value = 'Pending';
  openModal('caseModal');
}

function openEditCase(id) {
  const c = DB.getCase(id); if (!c) return;
  _editingCaseId = id;
  const t = document.getElementById('caseModalTitle');
  if (t) t.textContent = 'Edit Case';
  const set = (eid, val) => { const el = document.getElementById(eid); if (el) el.value = val || ''; };
  set('f_caseNo', c.caseNo);  set('f_title', c.title);      set('f_defendant', c.defendant);
  set('f_defId', c.defId);    set('f_judge', c.judge);       set('f_court', c.court);
  set('f_filingDate', c.filingDate); set('f_nextHearing', c.nextHearing);
  set('f_summary', c.summary); set('f_prosecution', c.prosecution); set('f_defense', c.defense);
  const ct = document.getElementById('f_caseType'); if (ct) ct.value = c.caseType;
  const st = document.getElementById('f_status');   if (st) st.value = c.status;
  openModal('caseModal');
}

function saveCase() {
  const g = id => document.getElementById(id)?.value?.trim() || '';
  const caseNo = g('f_caseNo'), title = g('f_title'), defendant = g('f_defendant');
  if (!caseNo || !title || !defendant) { toast('Fill all required fields.', 'error'); return; }
  const data = {
    caseNo, title, defendant,
    caseType: g('f_caseType') || 'Criminal',
    defId: g('f_defId'), judge: g('f_judge'), court: g('f_court'),
    filingDate: g('f_filingDate'), nextHearing: g('f_nextHearing'),
    status: g('f_status') || 'Pending',
    summary: g('f_summary'), prosecution: g('f_prosecution'), defense: g('f_defense')
  };
  if (_editingCaseId) {
    DB.upsertCase({ ...DB.getCase(_editingCaseId), ...data });
    toast('Case updated.', 'success');
  } else {
    DB.upsertCase({ id: uid(), charges: [], hearings: [], verdict: null, ...data });
    toast('Case added.', 'success');
  }
  closeModal('caseModal');
  if (typeof refreshPage === 'function') refreshPage();
}

function deleteCaseRow(id) {
  if (!confirm('Delete this case and all its records permanently?')) return;
  DB.deleteCase(id);
  toast('Case deleted.', 'success');
  if (typeof refreshPage === 'function') refreshPage();
}

function openVerdictModal(id) {
  _verdictTargetId = id;
  const v = DB.getCase(id)?.verdict;
  const set = (eid, val) => { const el = document.getElementById(eid); if (el) el.value = val || ''; };
  set('v_verdict', v?.verdict || 'Guilty');
  set('v_date', v?.date || new Date().toISOString().split('T')[0]);
  set('v_sentence', v?.sentence || '');
  set('v_prison', v?.prison || 0);
  set('v_probation', v?.probation || 0);
  set('v_remarks', v?.remarks || '');
  openModal('verdictModal');
}

function saveVerdict() {
  const g = id => document.getElementById(id)?.value?.trim() || '';
  const verdict = g('v_verdict'), date = g('v_date'), sentence = g('v_sentence');
  if (!date || !sentence) { toast('Fill verdict date and sentence.', 'error'); return; }
  const c = DB.getCase(_verdictTargetId);
  if (!c) return;
  c.verdict = { verdict, date, sentence,
    prison:    Number(document.getElementById('v_prison')?.value) || 0,
    probation: Number(document.getElementById('v_probation')?.value) || 0,
    remarks:   g('v_remarks') };
  c.status = verdict;
  DB.upsertCase(c);
  toast('Verdict recorded.', 'success');
  closeModal('verdictModal');
  if (typeof refreshPage === 'function') refreshPage();
}

function openAddCharge(id) {
  _chargeTargetId = id;
  ['c_desc','c_notes'].forEach(i => { const el = document.getElementById(i); if (el) el.value = ''; });
  const fn = document.getElementById('c_fine'); if (fn) fn.value = 0;
  const ct = document.getElementById('c_cat');  if (ct) ct.value = 'Felony';
  openModal('chargeModal');
}

function saveCharge() {
  const desc = document.getElementById('c_desc')?.value?.trim();
  if (!desc) { toast('Enter charge description.', 'error'); return; }
  const c = DB.getCase(_chargeTargetId);
  if (!c) return;
  c.charges = c.charges || [];
  c.charges.push({
    id: uid(), desc,
    cat:   document.getElementById('c_cat')?.value || 'Felony',
    fine:  Number(document.getElementById('c_fine')?.value) || 0,
    notes: document.getElementById('c_notes')?.value?.trim() || ''
  });
  DB.upsertCase(c);
  toast('Charge added.', 'success');
  closeModal('chargeModal');
  if (typeof refreshPage === 'function') refreshPage();
}

function delCharge(caseId, chargeId) {
  const c = DB.getCase(caseId); if (!c) return;
  c.charges = (c.charges || []).filter(x => x.id !== chargeId);
  DB.upsertCase(c);
  toast('Charge removed.', 'success');
  if (typeof refreshPage === 'function') refreshPage();
}

function openAddHearing(id) {
  _hearingTargetId = id;
  ['h_notes'].forEach(i => { const el = document.getElementById(i); if (el) el.value = ''; });
  const hd = document.getElementById('h_date'); if (hd) hd.value = new Date().toISOString().split('T')[0];
  const hn = document.getElementById('h_next'); if (hn) hn.value = '';
  const ht = document.getElementById('h_type');    if (ht) ht.value = 'Initial Hearing';
  const ho = document.getElementById('h_outcome'); if (ho) ho.value = 'Adjourned';
  openModal('hearingModal');
}

function saveHearing() {
  const date = document.getElementById('h_date')?.value;
  if (!date) { toast('Select a hearing date.', 'error'); return; }
  const c = DB.getCase(_hearingTargetId); if (!c) return;
  c.hearings = c.hearings || [];
  const next = document.getElementById('h_next')?.value || '';
  c.hearings.push({
    id: uid(), date,
    type:    document.getElementById('h_type')?.value || 'Initial Hearing',
    notes:   document.getElementById('h_notes')?.value?.trim() || '',
    outcome: document.getElementById('h_outcome')?.value || 'Adjourned',
    next
  });
  if (next) c.nextHearing = next;
  DB.upsertCase(c);
  toast('Hearing recorded.', 'success');
  closeModal('hearingModal');
  if (typeof refreshPage === 'function') refreshPage();
}
