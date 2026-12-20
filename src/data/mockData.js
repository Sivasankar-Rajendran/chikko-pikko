/* ─────────────────────────────────────────────
   SCHOOL
───────────────────────────────────────────── */
export const SCHOOL = {
  code:     'TN-KLK-001',
  name:     'GHSS Nedumanur',
  block:    'Sankarapuram',
  district: 'Kallakurichi',
  state:    'Tamil Nadu',
  hmId:     'HM001',
}

/* ─────────────────────────────────────────────
   CLASS LIST
   Class 1–8: single section
   Class 9–12: two sections (A and B)
───────────────────────────────────────────── */
export const CLASS_LIST = [
  '1', '2', '3', '4', '5', '6', '7', '8',
  '9A', '9B', '10A', '10B', '11A', '11B', '12A', '12B',
]

/* ─────────────────────────────────────────────
   ALL STUDENTS  — 5 per class, 80 total
   EMIS: 1101000001–1101000080
   DOB format: DD-Mon-YYYY
───────────────────────────────────────────── */
export const ALL_STUDENTS = [
  /* Class 1 */
  { id:'S001', emis:'1101000001', name:'Arjun M',      dob:'15-Jun-2019', class:'1',   coins:320, points:1200, streak:4, level:1, badges:3, avatar:'🐿️' },
  { id:'S002', emis:'1101000002', name:'Priya K',      dob:'22-Mar-2019', class:'1',   coins:210, points:850,  streak:2, level:1, badges:2, avatar:'🐿️' },
  { id:'S003', emis:'1101000003', name:'Karthik R',    dob:'10-Aug-2019', class:'1',   coins:180, points:720,  streak:1, level:1, badges:1, avatar:'🐿️' },
  { id:'S004', emis:'1101000004', name:'Meena S',      dob:'05-Dec-2019', class:'1',   coins:410, points:1540, streak:6, level:1, badges:4, avatar:'🐿️' },
  { id:'S005', emis:'1101000005', name:'Rajan P',      dob:'18-Sep-2019', class:'1',   coins:95,  points:380,  streak:0, level:1, badges:0, avatar:'🐿️' },
  /* Class 2 */
  { id:'S006', emis:'1101000006', name:'Selvam K',     dob:'12-Feb-2018', class:'2',   coins:260, points:1040, streak:3, level:1, badges:2, avatar:'🐿️' },
  { id:'S007', emis:'1101000007', name:'Kavitha R',    dob:'28-Jul-2018', class:'2',   coins:340, points:1360, streak:5, level:1, badges:3, avatar:'🐿️' },
  { id:'S008', emis:'1101000008', name:'Kumar M',      dob:'03-Apr-2018', class:'2',   coins:150, points:600,  streak:1, level:1, badges:1, avatar:'🐿️' },
  { id:'S009', emis:'1101000009', name:'Latha P',      dob:'19-Oct-2018', class:'2',   coins:490, points:1960, streak:7, level:2, badges:5, avatar:'🐿️' },
  { id:'S010', emis:'1101000010', name:'Prabhu S',     dob:'07-Jan-2018', class:'2',   coins:120, points:480,  streak:0, level:1, badges:0, avatar:'🐿️' },
  /* Class 3 */
  { id:'S011', emis:'1101000011', name:'Dinesh R',     dob:'25-May-2017', class:'3',   coins:300, points:1200, streak:4, level:1, badges:3, avatar:'🐿️' },
  { id:'S012', emis:'1101000012', name:'Selvi M',      dob:'14-Sep-2017', class:'3',   coins:220, points:880,  streak:2, level:1, badges:2, avatar:'🐿️' },
  { id:'S013', emis:'1101000013', name:'Suresh K',     dob:'01-Mar-2017', class:'3',   coins:380, points:1520, streak:5, level:2, badges:4, avatar:'🐿️' },
  { id:'S014', emis:'1101000014', name:'Devi P',       dob:'30-Nov-2017', class:'3',   coins:160, points:640,  streak:1, level:1, badges:1, avatar:'🐿️' },
  { id:'S015', emis:'1101000015', name:'Mani S',       dob:'17-Jun-2017', class:'3',   coins:430, points:1720, streak:6, level:2, badges:5, avatar:'🐿️' },
  /* Class 4 */
  { id:'S016', emis:'1101000016', name:'Balu R',       dob:'08-Feb-2016', class:'4',   coins:270, points:1080, streak:3, level:1, badges:2, avatar:'🐿️' },
  { id:'S017', emis:'1101000017', name:'Revathi K',    dob:'21-Aug-2016', class:'4',   coins:360, points:1440, streak:5, level:2, badges:4, avatar:'🐿️' },
  { id:'S018', emis:'1101000018', name:'Raja M',       dob:'14-Apr-2016', class:'4',   coins:140, points:560,  streak:1, level:1, badges:1, avatar:'🐿️' },
  { id:'S019', emis:'1101000019', name:'Padma S',      dob:'05-Dec-2016', class:'4',   coins:460, points:1840, streak:7, level:2, badges:5, avatar:'🐿️' },
  { id:'S020', emis:'1101000020', name:'Vimal P',      dob:'23-Oct-2016', class:'4',   coins:200, points:800,  streak:2, level:1, badges:2, avatar:'🐿️' },
  /* Class 5 */
  { id:'S021', emis:'1101000021', name:'Ajith K',      dob:'11-Jan-2015', class:'5',   coins:310, points:1240, streak:4, level:2, badges:3, avatar:'🐿️' },
  { id:'S022', emis:'1101000022', name:'Hema R',       dob:'29-Jun-2015', class:'5',   coins:240, points:960,  streak:3, level:1, badges:2, avatar:'🐿️' },
  { id:'S023', emis:'1101000023', name:'Surya M',      dob:'15-Sep-2015', class:'5',   coins:400, points:1600, streak:6, level:2, badges:4, avatar:'🐿️' },
  { id:'S024', emis:'1101000024', name:'Geetha P',     dob:'03-Mar-2015', class:'5',   coins:170, points:680,  streak:1, level:1, badges:1, avatar:'🐿️' },
  { id:'S025', emis:'1101000025', name:'Vijay S',      dob:'19-Nov-2015', class:'5',   coins:500, points:2000, streak:8, level:3, badges:6, avatar:'🐿️' },
  /* Class 6 */
  { id:'S026', emis:'1101000026', name:'Arun R',       dob:'07-Apr-2014', class:'6',   coins:280, points:1120, streak:4, level:2, badges:3, avatar:'🐿️' },
  { id:'S027', emis:'1101000027', name:'Nithya K',     dob:'22-Aug-2014', class:'6',   coins:350, points:1400, streak:5, level:2, badges:4, avatar:'🐿️' },
  { id:'S028', emis:'1101000028', name:'Deepak M',     dob:'10-Jan-2014', class:'6',   coins:130, points:520,  streak:0, level:1, badges:0, avatar:'🐿️' },
  { id:'S029', emis:'1101000029', name:'Bharathi S',   dob:'28-May-2014', class:'6',   coins:450, points:1800, streak:7, level:3, badges:5, avatar:'🐿️' },
  { id:'S030', emis:'1101000030', name:'Senthil P',    dob:'14-Oct-2014', class:'6',   coins:190, points:760,  streak:2, level:1, badges:2, avatar:'🐿️' },
  /* Class 7 */
  { id:'S031', emis:'1101000031', name:'Ramesh K',     dob:'02-Feb-2013', class:'7',   coins:320, points:1280, streak:5, level:2, badges:3, avatar:'🐿️' },
  { id:'S032', emis:'1101000032', name:'Rani M',       dob:'17-Jul-2013', class:'7',   coins:260, points:1040, streak:3, level:2, badges:3, avatar:'🐿️' },
  { id:'S033', emis:'1101000033', name:'Vinoth R',     dob:'25-Apr-2013', class:'7',   coins:420, points:1680, streak:6, level:3, badges:5, avatar:'🐿️' },
  { id:'S034', emis:'1101000034', name:'Saravathi P',  dob:'09-Dec-2013', class:'7',   coins:155, points:620,  streak:1, level:1, badges:1, avatar:'🐿️' },
  { id:'S035', emis:'1101000035', name:'Prakash S',    dob:'31-Aug-2013', class:'7',   coins:480, points:1920, streak:8, level:3, badges:6, avatar:'🐿️' },
  /* Class 8 */
  { id:'S036', emis:'1101000036', name:'Anbu M',       dob:'13-Mar-2012', class:'8',   coins:300, points:1200, streak:4, level:2, badges:3, avatar:'🐿️' },
  { id:'S037', emis:'1101000037', name:'Valli K',      dob:'26-Oct-2012', class:'8',   coins:230, points:920,  streak:2, level:2, badges:2, avatar:'🐿️' },
  { id:'S038', emis:'1101000038', name:'Durai R',      dob:'05-Jun-2012', class:'8',   coins:390, points:1560, streak:6, level:3, badges:4, avatar:'🐿️' },
  { id:'S039', emis:'1101000039', name:'Kamala S',     dob:'20-Jan-2012', class:'8',   coins:145, points:580,  streak:1, level:1, badges:1, avatar:'🐿️' },
  { id:'S040', emis:'1101000040', name:'Murugan P',    dob:'08-Sep-2012', class:'8',   coins:470, points:1880, streak:7, level:3, badges:5, avatar:'🐿️' },
  /* Class 9A */
  { id:'S041', emis:'1101000041', name:'Siva K',       dob:'16-Apr-2011', class:'9',  section:'A', coins:340, points:1360, streak:5, level:3, badges:4, avatar:'🐿️' },
  { id:'S042', emis:'1101000042', name:'Mala R',       dob:'03-Nov-2011', class:'9',  section:'A', coins:255, points:1020, streak:3, level:2, badges:3, avatar:'🐿️' },
  { id:'S043', emis:'1101000043', name:'Raji M',       dob:'22-Jul-2011', class:'9',  section:'A', coins:410, points:1640, streak:6, level:3, badges:5, avatar:'🐿️' },
  { id:'S044', emis:'1101000044', name:'Sudha P',      dob:'11-Feb-2011', class:'9',  section:'A', coins:175, points:700,  streak:1, level:2, badges:2, avatar:'🐿️' },
  { id:'S045', emis:'1101000045', name:'Anand S',      dob:'28-Sep-2011', class:'9',  section:'A', coins:500, points:2000, streak:9, level:4, badges:6, avatar:'🐿️' },
  /* Class 9B */
  { id:'S046', emis:'1101000046', name:'Charan R',     dob:'07-Jan-2011', class:'9',  section:'B', coins:285, points:1140, streak:4, level:2, badges:3, avatar:'🐿️' },
  { id:'S047', emis:'1101000047', name:'Anitha K',     dob:'19-Jun-2011', class:'9',  section:'B', coins:365, points:1460, streak:5, level:3, badges:4, avatar:'🐿️' },
  { id:'S048', emis:'1101000048', name:'Pradeep M',    dob:'14-Oct-2011', class:'9',  section:'B', coins:135, points:540,  streak:0, level:1, badges:0, avatar:'🐿️' },
  { id:'S049', emis:'1101000049', name:'Sindhu S',     dob:'25-Mar-2011', class:'9',  section:'B', coins:445, points:1780, streak:7, level:3, badges:5, avatar:'🐿️' },
  { id:'S050', emis:'1101000050', name:'Balaji P',     dob:'30-Aug-2011', class:'9',  section:'B', coins:200, points:800,  streak:2, level:2, badges:2, avatar:'🐿️' },
  /* Class 10A */
  { id:'S051', emis:'1101000051', name:'Vasanth K',    dob:'09-May-2010', class:'10', section:'A', coins:360, points:1440, streak:5, level:3, badges:4, avatar:'🐿️' },
  { id:'S052', emis:'1101000052', name:'Vasantha R',   dob:'21-Dec-2010', class:'10', section:'A', coins:275, points:1100, streak:3, level:3, badges:3, avatar:'🐿️' },
  { id:'S053', emis:'1101000053', name:'Harish M',     dob:'04-Aug-2010', class:'10', section:'A', coins:430, points:1720, streak:7, level:4, badges:5, avatar:'🐿️' },
  { id:'S054', emis:'1101000054', name:'Indira P',     dob:'17-Feb-2010', class:'10', section:'A', coins:165, points:660,  streak:1, level:2, badges:2, avatar:'🐿️' },
  { id:'S055', emis:'1101000055', name:'Lokesh S',     dob:'12-Oct-2010', class:'10', section:'A', coins:490, points:1960, streak:8, level:4, badges:6, avatar:'🐿️' },
  /* Class 10B */
  { id:'S056', emis:'1101000056', name:'Mahesh R',     dob:'01-Apr-2010', class:'10', section:'B', coins:310, points:1240, streak:4, level:3, badges:4, avatar:'🐿️' },
  { id:'S057', emis:'1101000057', name:'Saranya K',    dob:'28-Jul-2010', class:'10', section:'B', coins:395, points:1580, streak:6, level:3, badges:5, avatar:'🐿️' },
  { id:'S058', emis:'1101000058', name:'Naveen M',     dob:'15-Jan-2010', class:'10', section:'B', coins:145, points:580,  streak:1, level:2, badges:1, avatar:'🐿️' },
  { id:'S059', emis:'1101000059', name:'Ambika P',     dob:'22-Sep-2010', class:'10', section:'B', coins:460, points:1840, streak:8, level:4, badges:6, avatar:'🐿️' },
  { id:'S060', emis:'1101000060', name:'Pandian S',    dob:'06-Jun-2010', class:'10', section:'B', coins:220, points:880,  streak:2, level:2, badges:2, avatar:'🐿️' },
  /* Class 11A */
  { id:'S061', emis:'1101000061', name:'Raghu K',      dob:'13-Mar-2009', class:'11', section:'A', coins:375, points:1500, streak:6, level:3, badges:4, avatar:'🐿️' },
  { id:'S062', emis:'1101000062', name:'Nivetha R',    dob:'24-Oct-2009', class:'11', section:'A', coins:295, points:1180, streak:4, level:3, badges:3, avatar:'🐿️' },
  { id:'S063', emis:'1101000063', name:'Sathish M',    dob:'08-Jun-2009', class:'11', section:'A', coins:445, points:1780, streak:7, level:4, badges:5, avatar:'🐿️' },
  { id:'S064', emis:'1101000064', name:'Kalai P',      dob:'19-Jan-2009', class:'11', section:'A', coins:160, points:640,  streak:1, level:2, badges:1, avatar:'🐿️' },
  { id:'S065', emis:'1101000065', name:'Bharath S',    dob:'05-Sep-2009', class:'11', section:'A', coins:500, points:2000, streak:10,level:5, badges:6, avatar:'🐿️' },
  /* Class 11B */
  { id:'S066', emis:'1101000066', name:'Ashok R',      dob:'27-Apr-2009', class:'11', section:'B', coins:330, points:1320, streak:5, level:3, badges:4, avatar:'🐿️' },
  { id:'S067', emis:'1101000067', name:'Renuka K',     dob:'12-Nov-2009', class:'11', section:'B', coins:245, points:980,  streak:3, level:2, badges:3, avatar:'🐿️' },
  { id:'S068', emis:'1101000068', name:'Ganesh M',     dob:'03-Jul-2009', class:'11', section:'B', coins:415, points:1660, streak:6, level:4, badges:5, avatar:'🐿️' },
  { id:'S069', emis:'1101000069', name:'Pooja S',      dob:'20-Feb-2009', class:'11', section:'B', coins:175, points:700,  streak:1, level:2, badges:2, avatar:'🐿️' },
  { id:'S070', emis:'1101000070', name:'Madhan P',     dob:'16-Aug-2009', class:'11', section:'B', coins:480, points:1920, streak:8, level:4, badges:6, avatar:'🐿️' },
  /* Class 12A */
  { id:'S071', emis:'1101000071', name:'Vignesh K',    dob:'10-May-2008', class:'12', section:'A', coins:390, points:1560, streak:6, level:4, badges:5, avatar:'🐿️' },
  { id:'S072', emis:'1101000072', name:'Nandhini R',   dob:'23-Dec-2008', class:'12', section:'A', coins:305, points:1220, streak:4, level:3, badges:4, avatar:'🐿️' },
  { id:'S073', emis:'1101000073', name:'Ravi M',       dob:'07-Aug-2008', class:'12', section:'A', coins:460, points:1840, streak:8, level:4, badges:5, avatar:'🐿️' },
  { id:'S074', emis:'1101000074', name:'Divya P',      dob:'18-Mar-2008', class:'12', section:'A', coins:185, points:740,  streak:2, level:2, badges:2, avatar:'🐿️' },
  { id:'S075', emis:'1101000075', name:'Suresh K',     dob:'29-Oct-2008', class:'12', section:'A', coins:500, points:2000, streak:10,level:5, badges:6, avatar:'🐿️' },
  /* Class 12B */
  { id:'S076', emis:'1101000076', name:'Praveen R',    dob:'04-Jan-2008', class:'12', section:'B', coins:345, points:1380, streak:5, level:4, badges:4, avatar:'🐿️' },
  { id:'S077', emis:'1101000077', name:'Mythili K',    dob:'15-Jun-2008', class:'12', section:'B', coins:265, points:1060, streak:3, level:3, badges:3, avatar:'🐿️' },
  { id:'S078', emis:'1101000078', name:'Senthil M',    dob:'26-Sep-2008', class:'12', section:'B', coins:435, points:1740, streak:7, level:4, badges:5, avatar:'🐿️' },
  { id:'S079', emis:'1101000079', name:'Asha P',       dob:'11-Apr-2008', class:'12', section:'B', coins:155, points:620,  streak:1, level:2, badges:1, avatar:'🐿️' },
  { id:'S080', emis:'1101000080', name:'Krishnan S',   dob:'30-Nov-2008', class:'12', section:'B', coins:490, points:1960, streak:9, level:5, badges:6, avatar:'🐿️' },
]

/* ─────────────────────────────────────────────
   ALL STAFF  — 25 teachers, GHSS Nedumanur
   EMIS: 2101000001–2101000025
   DOB format: DD-Mon-YYYY
───────────────────────────────────────────── */
export const ALL_STAFF = [
  { id:'T001', emis:'2101000001', name:'Mr. Murugan K',         dob:'15-Jun-1980', subject:'Maths'            },
  { id:'T002', emis:'2101000002', name:'Ms. Revathi S',         dob:'22-Mar-1982', subject:'Tamil'            },
  { id:'T003', emis:'2101000003', name:'Mr. Selvam R',          dob:'10-Aug-1979', subject:'Science'          },
  { id:'T004', emis:'2101000004', name:'Ms. Kavitha P',         dob:'05-Dec-1984', subject:'English'          },
  { id:'T005', emis:'2101000005', name:'Mr. Rajan M',           dob:'18-Sep-1981', subject:'Maths'            },
  { id:'T006', emis:'2101000006', name:'Ms. Meenakshi K',       dob:'30-Jan-1983', subject:'English'          },
  { id:'T007', emis:'2101000007', name:'Mr. Suresh N',          dob:'14-Apr-1977', subject:'Maths'            },
  { id:'T008', emis:'2101000008', name:'Ms. Padmavathi R',      dob:'08-Jul-1985', subject:'Tamil'            },
  { id:'T009', emis:'2101000009', name:'Mr. Arumugam S',        dob:'25-Feb-1976', subject:'Science'          },
  { id:'T010', emis:'2101000010', name:'Ms. Vasantha K',        dob:'12-Oct-1980', subject:'Maths'            },
  { id:'T011', emis:'2101000011', name:'Mr. Krishnamurthy P',   dob:'03-May-1975', subject:'Physics'          },
  { id:'T012', emis:'2101000012', name:'Ms. Indrani M',         dob:'20-Nov-1982', subject:'Chemistry'        },
  { id:'T013', emis:'2101000013', name:'Mr. Senthilkumar R',    dob:'07-Aug-1978', subject:'Maths'            },
  { id:'T014', emis:'2101000014', name:'Ms. Lakshmi V',         dob:'16-Jan-1984', subject:'Biology'          },
  { id:'T015', emis:'2101000015', name:'Mr. Balasubramanian T', dob:'29-Jun-1973', subject:'Physics'          },
  { id:'T016', emis:'2101000016', name:'Ms. Saranya D',         dob:'11-Mar-1986', subject:'Chemistry'        },
  { id:'T017', emis:'2101000017', name:'Mr. Pandian S',         dob:'04-Sep-1979', subject:'Tamil'            },
  { id:'T018', emis:'2101000018', name:'Ms. Bharathi K',        dob:'17-Dec-1983', subject:'English'          },
  { id:'T019', emis:'2101000019', name:'Mr. Ramesh V',          dob:'23-Apr-1977', subject:'Social Science'   },
  { id:'T020', emis:'2101000020', name:'Ms. Nithya R',          dob:'09-Jul-1988', subject:'Tamil'            },
  { id:'T021', emis:'2101000021', name:'Mr. Durai M',           dob:'01-Feb-1981', subject:'Maths'            },
  { id:'T022', emis:'2101000022', name:'Ms. Anitha P',          dob:'26-Oct-1985', subject:'English'          },
  { id:'T023', emis:'2101000023', name:'Mr. Vignesh K',         dob:'13-May-1990', subject:'Computer Science' },
  { id:'T024', emis:'2101000024', name:'Ms. Hema S',            dob:'05-Aug-1987', subject:'Science'          },
  { id:'T025', emis:'2101000025', name:'Mr. Prabhu R',          dob:'18-Jan-1983', subject:'Physical Education'},
]

/* ─────────────────────────────────────────────
   CLASS–TEACHER ASSIGNMENTS
   Managed by HM. Not all staff need to be assigned.
   HM can change these anytime.
   Stored in localStorage under key 'hm_class_assignments'
   so HM changes persist across sessions.
───────────────────────────────────────────── */
export const DEFAULT_CLASS_ASSIGNMENTS = {
  '1':   'T001',  // Mr. Murugan K
  '2':   'T002',  // Ms. Revathi S
  '3':   'T003',  // Mr. Selvam R
  '4':   'T004',  // Ms. Kavitha P
  '5':   'T005',  // Mr. Rajan M
  '6':   'T006',  // Ms. Meenakshi K
  '7':   'T007',  // Mr. Suresh N
  '8':   'T008',  // Ms. Padmavathi R
  '9A':  'T009',  // Mr. Arumugam S
  '9B':  'T010',  // Ms. Vasantha K
  '10A': 'T011',  // Mr. Krishnamurthy P
  '10B': 'T012',  // Ms. Indrani M
  '11A': 'T013',  // Mr. Senthilkumar R
  '11B': 'T014',  // Ms. Lakshmi V
  '12A': 'T015',  // Mr. Balasubramanian T
  '12B': 'T016',  // Ms. Saranya D
  // T017–T025 are currently unassigned
}

const ASSIGNMENTS_VERSION = 'v2'

export function getClassAssignments() {
  try {
    const saved    = localStorage.getItem('hm_class_assignments')
    const version  = localStorage.getItem('hm_class_assignments_ver')
    if (!saved || version !== ASSIGNMENTS_VERSION) return DEFAULT_CLASS_ASSIGNMENTS
    return JSON.parse(saved)
  } catch {
    return DEFAULT_CLASS_ASSIGNMENTS
  }
}

export function saveClassAssignments(assignments) {
  localStorage.setItem('hm_class_assignments', JSON.stringify(assignments))
  localStorage.setItem('hm_class_assignments_ver', ASSIGNMENTS_VERSION)
}

/* ─────────────────────────────────────────────
   AUTH USERS  (mock login — one per role)
   Student  → Arjun M  (Class 1)
   Teacher  → Mr. Rajan M  (Class 1 teacher)
   HM       → Mr. Suresh Kumar
───────────────────────────────────────────── */
export const USERS = {
  student: {
    id: 'S001',
    name: 'Arjun M',
    role: 'student',
    class: '1',
    school: SCHOOL.name,
    schoolCode: SCHOOL.code,
    block: SCHOOL.block,
    district: SCHOOL.district,
    state: SCHOOL.state,
    avatar: '🐿️',
    streak: 4,
    coins: 320,
    points: 1200,
    badges: 6,
    level: 1,
    assignedSubjects: ['Maths', 'English'],
    password: 'student123',
  },
  teacher: {
    id: 'T001',
    name: 'Mr. Murugan K',
    role: 'teacher',
    class: '1',
    school: SCHOOL.name,
    schoolCode: SCHOOL.code,
    block: SCHOOL.block,
    district: SCHOOL.district,
    state: SCHOOL.state,
    avatar: '👨‍🏫',
    subject: 'Maths',
    password: 'teacher123',
  },
  headmaster: {
    id: 'HM001',
    name: 'Mr. Suresh Kumar',
    role: 'headmaster',
    school: SCHOOL.name,
    schoolCode: SCHOOL.code,
    block: SCHOOL.block,
    district: SCHOOL.district,
    state: SCHOOL.state,
    avatar: '🏫',
    password: 'hm123',
  },
  block: {
    id: 'B001',
    name: 'Mr. Karthik Raja (BEO)',
    role: 'block',
    block: SCHOOL.block,
    district: SCHOOL.district,
    state: SCHOOL.state,
    avatar: '🏢',
    password: 'block123',
  },
  district: {
    id: 'D001',
    name: 'Dr. Anand Kumar',
    role: 'district',
    district: SCHOOL.district,
    state: SCHOOL.state,
    avatar: '🏛️',
    password: 'district123',
  },
  state: {
    id: 'ST001',
    name: 'Sec. Priya Mohan',
    role: 'state',
    state: SCHOOL.state,
    avatar: '🏛️',
    password: 'state123',
  },
}

/* ─────────────────────────────────────────────
   ISLANDS  (student dashboard)
───────────────────────────────────────────── */
export const ISLANDS = [
  { id: 1,  name: 'Numbers Island',    subject: 'Maths',   icon: '🔢', color: '#1E88E5', completed: true,  progress: 100, level: 1 },
  { id: 2,  name: 'Fractions Island',  subject: 'Maths',   icon: '½',  color: '#28B463', completed: true,  progress: 100, level: 2 },
  { id: 3,  name: 'Decimals Island',   subject: 'Maths',   icon: '📊', color: '#FF8A00', completed: false, progress: 72,  level: 3, current: true },
  { id: 4,  name: 'Algebra Island',    subject: 'Maths',   icon: '➕', color: '#8E44AD', completed: false, progress: 0,   level: 4, locked: true },
  { id: 5,  name: 'Geometry Island',   subject: 'Maths',   icon: '📐', color: '#E53935', completed: false, progress: 0,   level: 5, locked: true },
  { id: 6,  name: 'ABCs Island',       subject: 'English', icon: '🔤', color: '#FFC107', completed: true,  progress: 100, level: 1 },
  { id: 7,  name: 'Story Island',      subject: 'English', icon: '📖', color: '#1E88E5', completed: true,  progress: 100, level: 2 },
  { id: 8,  name: 'Grammar Island',    subject: 'English', icon: '📝', color: '#28B463', completed: false, progress: 58,  level: 3, current: true },
  { id: 9,  name: 'Vocabulary Island', subject: 'English', icon: '💬', color: '#8E44AD', completed: false, progress: 0,   level: 4, locked: true },
  { id: 10, name: 'Essay Island',      subject: 'English', icon: '✍️', color: '#FF8A00', completed: false, progress: 0,   level: 5, locked: true },
]

/* ─────────────────────────────────────────────
   GAMES
───────────────────────────────────────────── */
export const GAMES = [
  { id: 1, name: 'Number Ninja',   subject: 'Maths',   icon: '⚔️', coins: 50,  description: 'Slice the correct answer!', color: '#1E88E5' },
  { id: 2, name: 'Word Wizard',    subject: 'English', icon: '🔮', coins: 50,  description: 'Spell your way to victory!', color: '#8E44AD' },
  { id: 3, name: 'Fraction Flyer', subject: 'Maths',   icon: '✈️', coins: 75,  description: 'Fly through fractions!',     color: '#FF8A00' },
  { id: 4, name: 'Story Scramble', subject: 'English', icon: '🧩', coins: 75,  description: 'Unscramble the story!',      color: '#28B463' },
  { id: 5, name: 'Math Marathon',  subject: 'Maths',   icon: '🏃', coins: 100, description: 'Race against the clock!',    color: '#E53935' },
  { id: 6, name: 'Vocab Valley',   subject: 'English', icon: '🌺', coins: 100, description: 'Explore new words!',         color: '#FFC107' },
]

/* ─────────────────────────────────────────────
   STORE ITEMS
───────────────────────────────────────────── */
export const STORE_ITEMS = [
  { id: 1,  name: 'Cool Cap',       icon: '🧢', price: 200,  category: 'accessories', owned: false },
  { id: 2,  name: 'Gold Watch',     icon: '⌚', price: 500,  category: 'accessories', owned: true  },
  { id: 3,  name: 'Sunglasses',     icon: '🕶️', price: 300,  category: 'accessories', owned: false },
  { id: 4,  name: 'Superhero Cape', icon: '🦸', price: 800,  category: 'outfits',     owned: false },
  { id: 5,  name: 'Party Dress',    icon: '👗', price: 600,  category: 'outfits',     owned: true  },
  { id: 6,  name: 'Sports Jersey',  icon: '👕', price: 400,  category: 'outfits',     owned: false },
  { id: 7,  name: 'Magic Wand',     icon: '🪄', price: 350,  category: 'accessories', owned: false },
  { id: 8,  name: 'Star Backpack',  icon: '🎒', price: 450,  category: 'accessories', owned: false },
  { id: 9,  name: 'Rocket Shoes',   icon: '🚀', price: 700,  category: 'outfits',     owned: false },
  { id: 10, name: 'Crown',          icon: '👑', price: 1000, category: 'accessories', owned: false },
  { id: 11, name: 'Rainbow Wings',  icon: '🦋', price: 900,  category: 'outfits',     owned: false },
  { id: 12, name: 'Cool Headset',   icon: '🎧', price: 550,  category: 'accessories', owned: false },
]

/* ─────────────────────────────────────────────
   ASSIGNMENTS  (teacher-issued to students)
───────────────────────────────────────────── */
export const ASSIGNMENTS = [
  { id: 1, subject: 'Maths',   title: 'Fractions Practice',    type: 'daily',  dueDate: '2026-06-25', status: 'pending',   questions: 10, estimatedMin: 20 },
  { id: 2, subject: 'English', title: 'Reading Comprehension', type: 'daily',  dueDate: '2026-06-25', status: 'pending',   questions: 5,  estimatedMin: 15 },
  { id: 3, subject: 'Maths',   title: 'Decimals Worksheet',    type: 'weekly', dueDate: '2026-06-28', status: 'pending',   questions: 20, estimatedMin: 40 },
  { id: 4, subject: 'English', title: 'Vocabulary Quiz',       type: 'weekly', dueDate: '2026-06-28', status: 'completed', questions: 15, estimatedMin: 25 },
  { id: 5, subject: 'Maths',   title: 'Number Patterns',       type: 'daily',  dueDate: '2026-06-24', status: 'completed', questions: 8,  estimatedMin: 15 },
]

/* ─────────────────────────────────────────────
   BADGES
───────────────────────────────────────────── */
export const BADGES = [
  { id: 1, name: 'Streak Star',  icon: '⭐', description: '7-day streak',       earned: true  },
  { id: 2, name: 'Math Wizard',  icon: '🧙', description: 'Top Maths score',    earned: true  },
  { id: 3, name: 'Story Teller', icon: '📚', description: 'Read 10 stories',    earned: true  },
  { id: 4, name: 'Speed Runner', icon: '⚡', description: 'Fastest completion', earned: true  },
  { id: 5, name: 'Explorer',     icon: '🗺️', description: 'Visited 5 islands',  earned: true  },
  { id: 6, name: 'Coin Master',  icon: '🏆', description: 'Earned 1000 coins',  earned: false },
]


export const WEEKLY_ACTIVITY = [
  { day: 'Mon', students: 38 },
  { day: 'Tue', students: 35 },
  { day: 'Wed', students: 40 },
  { day: 'Thu', students: 42 },
  { day: 'Fri', students: 36 },
  { day: 'Sat', students: 20 },
  { day: 'Sun', students: 12 },
]

export const WEAKEST_TOPICS = [
  { topic: 'Fractions',             subject: 'Maths',   percent: 42 },
  { topic: 'Reading Comprehension', subject: 'English', percent: 38 },
  { topic: 'Grammar',               subject: 'English', percent: 31 },
  { topic: 'Decimals',              subject: 'Maths',   percent: 28 },
]

/* ─────────────────────────────────────────────
   BLOCK DATA
   Hierarchy: village school → block → district → state
   e.g. Nedumanur → Sankarapuram → Kallakurichi → Tamil Nadu
   Real-world scale (Tamil Nadu): ~100 schools/block, ~10 blocks/district,
   38 districts statewide. This is one demo block (Sankarapuram) with a
   representative sample of its schools, not the full ~100.
───────────────────────────────────────────── */
export const BLOCK_INFO = {
  name:         SCHOOL.block,
  district:     SCHOOL.district,
  state:        SCHOOL.state,
  totalSchools: 100,
}

export const BLOCK_SCHOOLS = [
  { id: 1, name: 'GHSS Nedumanur',      code: 'TN-KLK-001', students: 600, teachers: 20, mathAvg: 74, engAvg: 70, attendance: 89, trend: '+7%', status: 'good'      },
  { id: 2, name: 'GHS Elavanasoor',     code: 'TN-KLK-011', students: 380, teachers: 14, mathAvg: 62, engAvg: 58, attendance: 80, trend: '+3%', status: 'average'   },
  { id: 3, name: 'GHS Melacheri',       code: 'TN-KLK-012', students: 310, teachers: 11, mathAvg: 58, engAvg: 55, attendance: 76, trend: '+2%', status: 'average'   },
  { id: 4, name: 'GPS Perumbakkam',     code: 'TN-KLK-013', students: 210, teachers: 8,  mathAvg: 49, engAvg: 46, attendance: 71, trend: '-1%', status: 'attention' },
  { id: 5, name: 'GHS Thallavaram',     code: 'TN-KLK-014', students: 260, teachers: 9,  mathAvg: 66, engAvg: 63, attendance: 84, trend: '+5%', status: 'good'      },
  { id: 6, name: 'GPS Vadakku Aathur',  code: 'TN-KLK-015', students: 180, teachers: 7,  mathAvg: 53, engAvg: 50, attendance: 73, trend: '+1%', status: 'attention' },
  { id: 7, name: 'GHS Mathalampattu',   code: 'TN-KLK-016', students: 295, teachers: 10, mathAvg: 70, engAvg: 67, attendance: 86, trend: '+6%', status: 'good'      },
  { id: 8, name: 'GPS Sengarai',        code: 'TN-KLK-017', students: 150, teachers: 6,  mathAvg: 79, engAvg: 75, attendance: 91, trend: '+8%', status: 'excellent' },
]

/* ─────────────────────────────────────────────
   DISTRICT DATA
───────────────────────────────────────────── */
export const DISTRICT_SCHOOLS = [
  { id: 1, name: 'GHSS Nedumanur',        code: 'TN-KLK-001', students: 600,  teachers: 20, mathAvg: 74, engAvg: 70, attendance: 89, trend: '+7%', status: 'good'      },
  { id: 2, name: 'GHSS Sankarapuram',     code: 'TN-KLK-002', students: 540,  teachers: 18, mathAvg: 68, engAvg: 65, attendance: 82, trend: '+4%', status: 'average'   },
  { id: 3, name: 'GHSS Kallakurichi',     code: 'TN-KLK-003', students: 720,  teachers: 24, mathAvg: 81, engAvg: 79, attendance: 93, trend: '+9%', status: 'excellent' },
  { id: 4, name: 'GHSS Chinnasalem',      code: 'TN-KLK-004', students: 480,  teachers: 16, mathAvg: 55, engAvg: 52, attendance: 74, trend: '-2%', status: 'attention' },
  { id: 5, name: 'GHSS Tirukoilur',       code: 'TN-KLK-005', students: 660,  teachers: 22, mathAvg: 77, engAvg: 72, attendance: 88, trend: '+5%', status: 'good'      },
  { id: 6, name: 'GHSS Rishivandiyam',    code: 'TN-KLK-006', students: 390,  teachers: 13, mathAvg: 48, engAvg: 44, attendance: 68, trend: '-5%', status: 'attention' },
]

export const GRADE_HEATMAP = [
  { grade: 'Grade 3',  maths: 'good',    english: 'good'    },
  { grade: 'Grade 4',  maths: 'good',    english: 'average' },
  { grade: 'Grade 5',  maths: 'average', english: 'good'    },
  { grade: 'Grade 6',  maths: 'average', english: 'average' },
  { grade: 'Grade 7',  maths: 'poor',    english: 'average' },
  { grade: 'Grade 8',  maths: 'poor',    english: 'poor'    },
]

/* ─────────────────────────────────────────────
   STATE DATA
───────────────────────────────────────────── */
export const STATE_DISTRICTS = [
  { id: 1, name: 'Kallakurichi',    schools: 320, students: 160000, teachers: 5400, mathAvg: 74, engAvg: 70, attendance: 85, status: 'good'      },
  { id: 2, name: 'Chennai',         schools: 500, students: 250000, teachers: 8500, mathAvg: 72, engAvg: 68, attendance: 85, status: 'good'      },
  { id: 3, name: 'Coimbatore',      schools: 420, students: 210000, teachers: 7200, mathAvg: 73, engAvg: 69, attendance: 83, status: 'good'      },
  { id: 4, name: 'Tiruchirappalli', schools: 380, students: 190000, teachers: 6500, mathAvg: 71, engAvg: 67, attendance: 81, status: 'good'      },
  { id: 5, name: 'Salem',           schools: 310, students: 155000, teachers: 5300, mathAvg: 42, engAvg: 40, attendance: 72, status: 'attention' },
  { id: 6, name: 'Dharmapuri',      schools: 280, students: 140000, teachers: 4800, mathAvg: 45, engAvg: 43, attendance: 70, status: 'attention' },
  { id: 7, name: 'Madurai',         schools: 450, students: 225000, teachers: 7700, mathAvg: 68, engAvg: 65, attendance: 79, status: 'average'   },
  { id: 8, name: 'Ramanathapuram',  schools: 240, students: 120000, teachers: 4100, mathAvg: 36, engAvg: 34, attendance: 65, status: 'attention' },
]

export const GOVT_ALERTS = [
  { id: 1, type: 'warning', message: 'Grade 5 Maths below target in 23 schools',        time: '2h ago' },
  { id: 2, type: 'warning', message: 'Attendance below 60% in 12 schools',              time: '5h ago' },
  { id: 3, type: 'info',    message: '8 schools inactive for more than 7 days',         time: '1d ago' },
  { id: 4, type: 'success', message: 'Reading Improvement Drive: 150 schools met target', time: '2d ago' },
]

export const INITIATIVES = [
  { id: 1, name: 'Reading Improvement Drive', progress: 68, schools: 320, color: '#1E88E5' },
  { id: 2, name: 'Maths Mastery Program',     progress: 45, schools: 210, color: '#28B463' },
  { id: 3, name: 'Teacher Training Phase 2',  progress: 82, schools: 450, color: '#FF8A00' },
]
