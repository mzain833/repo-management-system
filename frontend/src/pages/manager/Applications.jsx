import React,{useEffect,useState}from"react";
import{projects,applications}from"../../services/all";
import{useAuth}from"../../context/AuthContext";

export default function Applications(){
  const{user}=useAuth();
  const[ps,setPs]=useState([]);
  const[selected,setSelected]=useState(null);
  const[apps,setApps]=useState([]);

  useEffect(()=>{
    if(!user?._id)return;
    projects.mine().then(r=>{
      setPs(r.data.filter(p=>String(p.manager?._id||p.manager)===String(user._id)));
    }).catch(()=>setPs([]));
  },[user?._id]);

  const open=id=>{
    setSelected(id);
    applications.forProject(id).then(r=>setApps(r.data)).catch(()=>setApps([]));
  };

  const decide=async(id,s)=>{
    await applications.decide(id,s);
    setApps(x=>x.map(a=>a._id===id?{...a,status:s}:a));
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">VOLUNTEER PIPELINE</span>
          <h1>Applications</h1>
        </div>
      </div>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="side-list">
            {ps.map(p=>(
              <button key={p._id} className={selected===p._id?'selected':''} onClick={()=>open(p._id)}>
                <strong>{p.title}</strong>
                <span>{p.location}</span>
              </button>
            ))}
            {!ps.length&&<div className="empty-card p-3">No projects yet.</div>}
          </div>
        </div>
        <div className="col-md-8">
          <div className="content-card">
            {selected?(
              <div>
                {apps.map(a=>(
                  <div className="application-row" key={a._id}>
                    <div className="avatar">{a.student?.name?.[0]}</div>
                    <div className="flex-grow-1">
                      <strong>{a.student?.name}</strong>
                      <small>{a.student?.city} · {(a.student?.skills||[]).join(', ')}</small>
                    </div>
                    <span className={`status-badge status-${a.status}`}>{a.status}</span>
                    {a.status==='pending'&&(
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-success" onClick={()=>decide(a._id,'approved')}>Approve</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={()=>decide(a._id,'rejected')}>Reject</button>
                      </div>
                    )}
                  </div>
                ))}
                {!apps.length&&<div className="empty-card">No applications for this project.</div>}
              </div>
            ):(
              <div className="empty-card">Select a project to review volunteer applications.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
