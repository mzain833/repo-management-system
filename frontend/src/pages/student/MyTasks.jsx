import React,{useEffect,useState}from"react";
import{applications,tasks}from"../../services/all";

export default function MyTasks(){
  const[ts,setTs]=useState([]);

  useEffect(()=>{
    applications.mine().then(async r=>{
      const arr=[];
      for(const x of r.data.filter(v=>v.status==='approved')){
        try{
          const t=await tasks.list(x.project._id);
          arr.push(...t.data);
        }catch{}
      }
      setTs(arr);
    }).catch(()=>setTs([]));
  },[]);

  const change=async(t,status)=>{
    await tasks.update(t._id,{status});
    setTs(x=>x.map(v=>v._id===t._id?{...v,status}:v));
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">MY TASKS</span>
          <h1>Assignments</h1>
        </div>
      </div>
      <div className="row g-3">
        {ts.map(t=>(
          <div className="col-md-6 col-xl-4" key={t._id}>
            <div className="task-tile">
              <div className="d-flex justify-content-between">
                <span className={`priority p-${t.priority?.toLowerCase()}`}>{t.priority}</span>
                <span className={`status-badge status-${String(t.status).toLowerCase()}`}>{t.status}</span>
              </div>
              <h5>{t.title}</h5>
              <p className="muted">{t.description||'No description'}</p>
              <div className="small text-muted">Due {t.deadline?new Date(t.deadline).toLocaleDateString():'—'}</div>
              <select className="form-select mt-3" value={t.status} onChange={e=>change(t,e.target.value)}>
                <option value="TODO">TODO</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
            </div>
          </div>
        ))}
        {!ts.length&&(
          <div className="empty-card">No assigned tasks yet. Approved project memberships will show tasks here.</div>
        )}
      </div>
    </div>
  );
}
