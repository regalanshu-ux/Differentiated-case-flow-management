/* ═══════════════════════════════════════════════
   DATA.JS — Storage, Auth, Seed Data
   Shared across all pages
═══════════════════════════════════════════════ */

const DB = {
  CASES_KEY:   'jf_cases_v3',
  SESSION_KEY: 'jf_session',

  /* ─ cases ─ */
  getCases() {
    try { return JSON.parse(localStorage.getItem(this.CASES_KEY)) || []; }
    catch { return []; }
  },
  saveCases(arr) {
    localStorage.setItem(this.CASES_KEY, JSON.stringify(arr));
  },
  getCase(id) { return this.getCases().find(c => c.id === id) || null; },
  upsertCase(data) {
    const arr = this.getCases();
    const i = arr.findIndex(c => c.id === data.id);
    if (i >= 0) arr[i] = { ...arr[i], ...data };
    else arr.push(data);
    this.saveCases(arr);
  },
  deleteCase(id) {
    this.saveCases(this.getCases().filter(c => c.id !== id));
  },

  /* ─ session ─ */
  getSession() {
    try { return JSON.parse(sessionStorage.getItem(this.SESSION_KEY)) || null; }
    catch { return null; }
  },
  setSession(user) {
    sessionStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
  },
  clearSession() {
    sessionStorage.removeItem(this.SESSION_KEY);
  },

  /* ─ seed ─ */
  seed() {
    if (this.getCases().length) return;
    this.saveCases([
      {
        id: 'c1', caseNo: 'CR-2024-001',
        title: 'State vs. Rajan Mehta', caseType: 'Criminal',
        defendant: 'Rajan Mehta', defId: '35201-1234567-1',
        judge: 'Justice Amna Khalid',
        court: 'District Court, Lahore',
        filingDate: '2024-01-10', nextHearing: '2026-05-20',
        status: 'Guilty',
        prosecution: 'Adv. Tariq Masood', defense: 'Adv. Sara Baig',
        summary: 'Armed robbery of a commercial bank resulting in bodily harm to security personnel. CCTV footage and three eyewitnesses corroborated the prosecution\'s case.',
        verdict: {
          verdict: 'Guilty', date: '2025-03-15',
          sentence: '7 years rigorous imprisonment and PKR 350,000 fine payable to victims within 60 days.',
          prison: 7, probation: 0,
          remarks: 'Severity of violence noted. No prior convictions considered as mitigating factor. Sentence pronounced after full review of evidence.'
        },
        charges: [
          { id: 'ch1', desc: 'Section 392 — Robbery', cat: 'Felony', fine: 250000, notes: 'Committed with dangerous weapon' },
          { id: 'ch2', desc: 'Section 324 — Attempt to Murder', cat: 'Felony', fine: 100000, notes: 'Security guard sustained injuries' }
        ],
        hearings: [
          { id: 'h1', date: '2024-02-05', type: 'Initial Hearing', notes: 'Charges framed. Bail denied on grounds of flight risk and severity of charges.', outcome: 'Adjourned', next: '2024-03-10' },
          { id: 'h2', date: '2024-03-10', type: 'Evidence Submission', notes: 'CCTV footage, weapon recovery reports, and witness statements submitted by prosecution.', outcome: 'Evidence Accepted', next: '2024-05-15' },
          { id: 'h3', date: '2024-05-15', type: 'Cross Examination', notes: 'Defense cross-examined three prosecution witnesses. No material contradictions found.', outcome: 'Completed', next: '2025-03-15' },
          { id: 'h4', date: '2025-03-15', type: 'Sentencing', notes: 'Final arguments heard. Sentence pronounced by Justice Khalid.', outcome: 'Completed', next: '' }
        ]
      },
      {
        id: 'c2', caseNo: 'CV-2024-047',
        title: 'Aisha Rehman vs. BioTech Corp', caseType: 'Civil',
        defendant: 'BioTech Corp (CEO: Khalid Farooq)', defId: 'CORP-2019-BC',
        judge: 'Justice Bilal Anwar',
        court: 'High Court, Karachi',
        filingDate: '2024-04-01', nextHearing: '2026-06-12',
        status: 'Pending',
        prosecution: 'Adv. Nadia Hussain', defense: 'Adv. Farhan Iqbal',
        summary: 'Wrongful termination claim with allegations of workplace harassment, hostile work environment, and non-payment of dues amounting to 12 months salary.',
        verdict: null,
        charges: [
          { id: 'ch3', desc: 'Wrongful Termination Damages', cat: 'Civil Penalty', fine: 1500000, notes: 'Includes 12 months salary, compensation, and legal costs' }
        ],
        hearings: [
          { id: 'h5', date: '2024-05-20', type: 'Initial Hearing', notes: 'Parties introduced. Discovery order issued. Defendant given 60 days to submit documentary evidence.', outcome: 'Adjourned', next: '2024-08-10' },
          { id: 'h6', date: '2024-08-10', type: 'Evidence Submission', notes: 'Employment records and termination letters submitted. Plaintiff\'s medical records admitted.', outcome: 'Evidence Accepted', next: '2026-06-12' }
        ]
      },
      {
        id: 'c3', caseNo: 'CR-2023-198',
        title: 'State vs. Farrukh Bashir', caseType: 'Criminal',
        defendant: 'Farrukh Bashir', defId: '42101-9876543-3',
        judge: 'Justice Omar Siddiqui',
        court: 'Sessions Court, Islamabad',
        filingDate: '2023-09-05', nextHearing: '',
        status: 'Acquitted',
        prosecution: 'Adv. Meera Javed', defense: 'Adv. Hamid Sheikh',
        summary: 'Accused of embezzlement from public development funds. Prosecution alleged diversion of PKR 4.2 million. Evidence deemed insufficient for conviction beyond reasonable doubt.',
        verdict: {
          verdict: 'Acquitted', date: '2024-11-30',
          sentence: 'Acquitted on all counts. Prosecution failed to establish guilt beyond reasonable doubt. Case records to be sealed per court order.',
          prison: 0, probation: 0,
          remarks: 'Benefit of doubt extended to defendant. Witness testimonies found contradictory. Forensic audit inconclusive.'
        },
        charges: [
          { id: 'ch4', desc: 'Section 420 — Cheating & Fraud', cat: 'Felony', fine: 0, notes: 'All charges dropped upon acquittal' },
          { id: 'ch5', desc: 'Section 409 — Criminal Breach of Trust', cat: 'Felony', fine: 0, notes: 'Dropped' }
        ],
        hearings: [
          { id: 'h7', date: '2023-10-10', type: 'Initial Hearing', notes: 'Case registered. Bail granted on personal surety.', outcome: 'Adjourned', next: '2024-01-15' },
          { id: 'h8', date: '2024-01-15', type: 'Evidence Submission', notes: 'Forensic audit report submitted. Audit found inconclusive anomalies but not direct embezzlement.', outcome: 'Evidence Accepted', next: '2024-06-20' },
          { id: 'h9', date: '2024-06-20', type: 'Arguments', notes: 'Final arguments from both sides. Defense argued insufficiency of evidence.', outcome: 'Completed', next: '2024-11-30' },
          { id: 'h10', date: '2024-11-30', type: 'Final Hearing', notes: 'Acquittal pronounced.', outcome: 'Completed', next: '' }
        ]
      },
      {
        id: 'c4', caseNo: 'FAM-2025-012',
        title: 'In re: Custody of Minor Children (Khan)',
        caseType: 'Family',
        defendant: 'Adnan Khan', defId: '35302-5551234-5',
        judge: 'Justice Sadia Mirza',
        court: 'Family Court, Faisalabad',
        filingDate: '2025-01-20', nextHearing: '2026-07-10',
        status: 'Hearing',
        prosecution: 'Adv. Laila Qureshi', defense: 'Adv. Rashid Anwar',
        summary: 'Child custody dispute following divorce decree. Petitioner seeks primary custody of two minor children aged 7 and 9. Respondent contesting visitation terms.',
        verdict: null,
        charges: [],
        hearings: [
          { id: 'h11', date: '2025-02-14', type: 'Initial Hearing', notes: 'Case filed. Both parties present. Temporary joint custody granted pending proceedings.', outcome: 'Adjourned', next: '2025-05-10' },
          { id: 'h12', date: '2025-05-10', type: 'Evidence Submission', notes: 'Welfare reports and school records submitted. Child psychologist report ordered.', outcome: 'Adjourned', next: '2026-07-10' }
        ]
      }
    ]);
  }
};

/* ─── CREDENTIALS ───────────────────────────────
   Stored for demo. In production these would be
   server-side validated.
──────────────────────────────────────────────── */
const CREDENTIALS = {
  admin: [
    { username: 'admin',  password: 'admin123',  name: 'Chief Registrar', role: 'admin' },
    { username: 'judge1', password: 'judge123',  name: 'Justice Amna Khalid', role: 'admin' }
  ],
  client: [
    { username: 'client',      password: 'client123', name: 'Portal User', role: 'client' },
    { username: 'rajan.mehta', password: 'case001',   name: 'Rajan Mehta', role: 'client', caseId: 'c1' },
    { username: 'aisha.r',     password: 'case047',   name: 'Aisha Rehman', role: 'client', caseId: 'c2' }
  ]
};

function authLogin(portal, username, password) {
  const list = CREDENTIALS[portal] || [];
  return list.find(u => u.username === username && u.password === password) || null;
}

/* ─── HELPERS ───────────────────────────────── */
function fmtDate(d) {
  if (!d) return '—';
  const dt = new Date(d);
  if (isNaN(dt)) return d;
  return dt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
function fmtMoney(n) { return Number(n || 0).toLocaleString('en-PK'); }
function uid() { return 'x' + Date.now() + Math.random().toString(36).slice(2, 6); }

function badge(s) {
  const m = { Guilty:'guilty', Acquitted:'acquitted', Pending:'pending', Dismissed:'dismissed', Hearing:'hearing', Appeal:'appeal' };
  return `<span class="badge badge-${m[s] || 'pending'}">${s}</span>`;
}

function toast(msg, type = '') {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.className = 'toast ' + type;
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => el.classList.remove('show'), 3200);
}

function openModal(id)  { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }

/* Close modals on overlay click */
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});

/* Auth guard — call at top of protected pages */
function requireAuth(requiredRole) {
  const session = DB.getSession();
  if (!session || session.role !== requiredRole) {
    const page = requiredRole === 'admin' ? '../pages/admin-login.html' : '../pages/client-login.html';
    window.location.href = page;
    return null;
  }
  return session;
}

/* Logout */
function logout() {
  const session = DB.getSession();
  DB.clearSession();
  if (session && session.role === 'admin') {
    window.location.href = 'admin-login.html';
  } else {
    window.location.href = 'client-login.html';
  }
}

/* Init seed on every page load */
DB.seed();
