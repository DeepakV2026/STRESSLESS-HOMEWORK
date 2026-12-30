import { useMemo, useState } from 'react'
import { BookOpen, CalendarDays, Users, Plus, LogIn, AlertTriangle, CheckCircle2 } from 'lucide-react'

const KEY = 'stressless-homework-demo-v1'
const today = () => new Date().toISOString().slice(0, 10)
const initial = { groups: [], homework: [], exams: [] }
function load() {
  try { return { ...initial, ...JSON.parse(localStorage.getItem(KEY) || '{}') } }
  catch { return initial }
}
function save(data) { localStorage.setItem(KEY, JSON.stringify(data)) }
function makeCode() { return Math.random().toString(36).slice(2, 8).toUpperCase() }

export default function App() {
  const [data, setData] = useState(load)
  const [role, setRole] = useState('teacher')
  const [name, setName] = useState('')
  const [groupName, setGroupName] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [selectedGroup, setSelectedGroup] = useState('')
  const [subject, setSubject] = useState('')
  const [task, setTask] = useState('')
  const [due, setDue] = useState(today())
  const [heavy, setHeavy] = useState(false)
  const [duration, setDuration] = useState(1)
  const [examDate, setExamDate] = useState(today())
  const [examTitle, setExamTitle] = useState('')
  const [notice, setNotice] = useState('')

  const update = (next) => { setData(next); save(next) }
  const group = data.groups.find(g => g.id === selectedGroup) || data.groups[0]
  const groupHomework = data.homework.filter(h => h.groupId === group?.id)
  const activeToday = groupHomework.filter(h => h.createdOn === today())
  const hasHeavy = groupHomework.some(h => h.heavy && h.createdOn <= today() && h.endDate >= today())
  const examWeek = data.exams.some(e => e.groupId === group?.id && Math.abs((new Date(e.date)-new Date(today()))/86400000) <= 7)
  const limit = (hasHeavy || examWeek) ? 2 : 3
  const stress = activeToday.length + (hasHeavy ? 1 : 0)
  const critical = stress >= 4
  const level = critical ? 'High' : stress >= 2 ? 'Moderate' : 'Low'

  function createGroup(e) {
    e.preventDefault()
    if (!groupName.trim()) return
    const g = { id: crypto.randomUUID(), name: groupName.trim(), code: makeCode(), createdBy: name.trim() || 'Teacher', members: [] }
    update({ ...data, groups: [...data.groups, g] }); setSelectedGroup(g.id); setGroupName(''); setNotice(`Group created. Join code: ${g.code}`)
  }
  function joinGroup(e) {
    e.preventDefault()
    const g = data.groups.find(x => x.code === joinCode.trim().toUpperCase())
    if (!g) return setNotice('No group found with that code.')
    setSelectedGroup(g.id); setJoinCode(''); setNotice(`Joined ${g.name}.`)
  }
  function addHomework(e) {
    e.preventDefault()
    if (!group || !subject.trim() || !task.trim()) return
    if (critical) return setNotice('High stress alert: new homework is temporarily blocked.')
    if (activeToday.length >= limit) return setNotice(`Daily limit reached: ${limit} teacher submissions for this class today.`)
    const h = { id: crypto.randomUUID(), groupId: group.id, subject: subject.trim(), task: task.trim(), due, heavy, createdOn: today(), endDate: new Date(Date.now() + (Math.max(1, Number(duration))-1)*86400000).toISOString().slice(0,10), done: false }
    update({ ...data, homework: [...data.homework, h] }); setSubject(''); setTask(''); setHeavy(false); setDuration(1); setNotice('Homework added.')
  }
  function toggleDone(id) {
    update({ ...data, homework: data.homework.map(h => h.id === id ? { ...h, done: !h.done } : h) })
  }
  function addExam(e) {
    e.preventDefault()
    if (!group || !examTitle.trim()) return
    update({ ...data, exams: [...data.exams, { id: crypto.randomUUID(), groupId: group.id, title: examTitle.trim(), date: examDate }] })
    setExamTitle(''); setNotice('Exam added to calendar.')
  }

  const exams = useMemo(() => data.exams.filter(e => e.groupId === group?.id).sort((a,b)=>a.date.localeCompare(b.date)), [data.exams, group?.id])
  return <div className="app-shell">
    <header className="topbar"><div className="brand"><div className="brand-mark"><BookOpen size={22}/></div><div><b>STRESSLESS</b><span>HOMEWORK</span></div></div><div className="role-switch"><button className={role==='teacher'?'active':''} onClick={()=>setRole('teacher')}>Teacher</button><button className={role==='student'?'active':''} onClick={()=>setRole('student')}>Student</button></div></header>
    <main>
      <section className="hero"><div><p className="eyebrow">A calmer way to coordinate learning</p><h1>Homework, without<br/><em>the overload.</em></h1><p className="sub">Bring class assignments into one coordinated space and keep an eye on workload.</p></div><div className="hero-art"><BookOpen size={78}/><span>Less chaos.<br/>More clarity.</span></div></section>
      {notice && <div className="notice" role="status">{notice}<button onClick={()=>setNotice('')}>×</button></div>}
      <section className="panel identity"><div className="section-title"><Users/><div><h2>Class space</h2><p>Teachers create private groups. Students join with a group code.</p></div></div><label>Your display name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name"/></label>
        <div className="two-col">{role==='teacher' && <form onSubmit={createGroup}><h3>Create a class group</h3><input value={groupName} onChange={e=>setGroupName(e.target.value)} placeholder="e.g. Grade 10 - A" required/><button className="primary"><Plus size={16}/> Create group</button></form>}
        <form onSubmit={joinGroup}><h3>Join with a code</h3><input value={joinCode} onChange={e=>setJoinCode(e.target.value)} placeholder="Enter class code" required/><button className="secondary"><LogIn size={16}/> Join group</button></form></div>
        {data.groups.length>0 && <label>Selected class<select value={group?.id || ''} onChange={e=>setSelectedGroup(e.target.value)}>{data.groups.map(g=><option key={g.id} value={g.id}>{g.name} ({g.code})</option>)}</select></label>}
        {group && <p className="code-note">Class code: <strong>{group.code}</strong> · Share this code with class members.</p>}
      </section>
      {group && <>
        <section className="dashboard-grid">
          <div className="panel stress-panel"><div className="section-title"><AlertTriangle/><div><h2>Class workload</h2><p>Combined subject workload indicator</p></div></div><div className={`stress-meter ${critical?'danger':stress>=2?'medium':'safe'}`}><div><strong>{level}</strong><span>Stress indicator</span></div><div className="meter-track"><div style={{width:`${Math.min(100,stress*25)}%`}}/></div></div><p className="small">{critical?'High stress: new homework is blocked.':`${activeToday.length} of ${limit} daily teacher submissions used today.`}</p></div>
          <div className="panel"><div className="section-title"><CalendarDays/><div><h2>Exam calendar</h2><p>Upcoming assessments for this class</p></div></div><form className="compact-form" onSubmit={addExam}><input value={examTitle} onChange={e=>setExamTitle(e.target.value)} placeholder="Exam / test name" required/><input type="date" value={examDate} onChange={e=>setExamDate(e.target.value)}/><button className="secondary">Add exam</button></form>{exams.map(e=><div className="exam-row" key={e.id}><b>{e.title}</b><span>{e.date}</span></div>)}</div>
        </section>
        <section className="panel"><div className="section-title"><BookOpen/><div><h2>Homework board</h2><p>{role==='teacher'?'Add assignments for your class.':'View assignments and mark your work complete in this demo.'}</p></div></div>
          {role==='teacher' && <form className="homework-form" onSubmit={addHomework}><div className="form-grid"><label>Subject<input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="Mathematics" required/></label><label>Due date<input type="date" value={due} onChange={e=>setDue(e.target.value)} required/></label></div><label>Homework details<textarea value={task} onChange={e=>setTask(e.target.value)} placeholder="Describe the assignment..." required/></label><div className="form-grid"><label className="check"><input type="checkbox" checked={heavy} onChange={e=>setHeavy(e.target.checked)}/> Heavy / multi-day work</label><label>Duration (days)<input type="number" min="1" max="30" value={duration} onChange={e=>setDuration(e.target.value)} disabled={!heavy}/></label></div><button className="primary" disabled={critical || activeToday.length>=limit}><Plus size={16}/> Publish homework</button></form>}
          <div className="homework-list">{groupHomework.length===0?<p className="empty">No homework posted yet.</p>:groupHomework.map(h=><article className={`homework-item ${h.done?'completed':''}`} key={h.id}><button className="done-button" onClick={()=>toggleDone(h.id)} aria-label="Toggle completed"><CheckCircle2/></button><div className="homework-content"><div className="item-meta"><b>{h.subject}</b>{h.heavy&&<span className="tag">Heavy work</span>}</div><p>{h.task}</p><small>Due {h.due} · Posted {h.createdOn}{h.heavy?` · Reserves workload through ${h.endDate}`:''}</small></div></article>)}</div>
        </section>
      </>}
      <footer>STRESSLESS HOMEWORK <span>· Demo starter project · Data stays in this browser</span></footer>
    </main>
  </div>
}
