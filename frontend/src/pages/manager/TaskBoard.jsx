import React,{useEffect,useState}from"react";
import{projects,tasks}from"../../services/all";
import{useAuth}from"../../context/AuthContext";

export default function TaskBoard(){
  const{user}=useAuth();
  const[ps,setPs]=useState([]);
  const[pid,setPid]=useState('');
  const[ts,setTs]=useState([]);
  const[form,setForm]=useState({title:'',description:'',assignedTo:'',priority:'MEDIUM',deadline:''});

  useEffect(()=>{
    if(!user?._id)return;
    projects.mine().then(r=>{
      setPs(r.data.filter(p=>String(p.manager?._id||p.manager)===String(user._id)));
    }).catch(()=>setPs([]));
  },[user?._id]);

  useEffect(()=>{
    if(pid)tasks.list(pid).then(r=>setTs(r.data)).catch(()=>setTs([]));
  },[pid]);

  const current=ps.find(p=>p._id===pid);

  const create=async e=>{
    e.preventDefault();
    if(!form.assignedTo)return;
    const r=await tasks.create({...form,project:pid});
    setTs(x=>[...x,r.data]);
    setForm({title:'',description:'',assignedTo:'',priority:'MEDIUM',deadline:''});
  };

  const move=async(t,status)=>{
    await tasks.update(t._id,{status});
    setTs(x=>x.map(v=>v._id===t._id?{...v,status}:v));
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">TASK MANAGEMENT</span>
          <h1>Kanban command center</h1>
        </div>
      </div>
      <div className="content-card mb-4">
        <select className="form-select" value={pid} onChange={e=>setPid(e.target.value)}>
          <option value="">Select project</option>
          {ps.map(p=><option key={p._id} value={p._id}>{p.title}</option>)}
        </select>
      </div>
      {pid&&(
        <>
          <div className="content-card mb-4">
            <form className="row g-2" onSubmit={create}>
              <div className="col-lg-3">
                <input className="form-control" placeholder="Task title" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
              </div>
              <div className="col-lg-2">
                <select className="form-select" required value={form.assignedTo} onChange={e=>setForm({...form,assignedTo:e.target.value})}>
                  <option value="">Assign to…</option>
                  {(current?.members||[]).map(m=>(
                    <option value={m._id||m} key={m._id||m}>{m.name||m}</option>
                  ))}
                </select>
              </div>
              <div className="col-lg-2">
                <select className="form-select" value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>
                  <option>LOW</option><option>MEDIUM</option><option>HIGH</option>
                </select>
              </div>
              <div className="col-lg-2">
                <input className="form-control" type="date" value={form.deadline} onChange={e=>setForm({...form,deadline:e.target.value})}/>
              </div>
              <div className="col-lg-3">
                <button className="btn btn-primary w-100">Assign task</button>
              </div>
            </form>
          </div>
          <div className="kanban-grid">
            {['TODO','IN_PROGRESS','COMPLETED'].map(col=>(
              <div className="kanban-col" key={col}>
                <div className="kanban-head">
                  <span>{col.replace('_',' ')}</span>
                  <b>{ts.filter(t=>t.status===col).length}</b>
                </div>
                {ts.filter(t=>t.status===col).map(t=>(
                  <div className="kanban-card" key={t._id}>
                    <span className={`priority p-${t.priority?.toLowerCase()}`}>{t.priority}</span>
                    <h6>{t.title}</h6>
                    <small>{t.assignedTo?.name||'Unassigned'}</small>
                    <div className="small text-muted">{t.deadline?new Date(t.deadline).toLocaleDateString():'No deadline'}</div>
                    {col!=='COMPLETED'&&(
                      <button className="btn btn-sm btn-outline-primary mt-2" onClick={()=>move(t,col==='TODO'?'IN_PROGRESS':'COMPLETED')}>
                        {col==='TODO'?'Start task':'Mark complete'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
