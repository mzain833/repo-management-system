import React,{useEffect,useState}from"react";
import{projects}from"../../services/all";
import{Link}from"react-router-dom";
import{FaPlus,FaEdit,FaTrash,FaEye}from"react-icons/fa";
import{useAuth}from"../../context/AuthContext";
import Toast from"../../components/Toast";

export default function Projects(){
  const{user}=useAuth();
  const[d,setD]=useState([]);
  const[msg,setMsg]=useState('');

  const load=()=>projects.mine().then(r=>{
    const list=r.data.filter(p=>String(p.manager?._id||p.manager)===String(user._id));
    setD(list);
  }).catch(()=>setD([]));

  useEffect(()=>{if(user?._id)load()},[user?._id]);

  const del=async id=>{
    if(!confirm('Delete this project?'))return;
    await projects.remove(id);
    setMsg('Project removed');
    load();
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">MANAGE PROJECTS</span>
          <h1>Your community portfolio</h1>
        </div>
        <Link to="/manager/projects/new" className="btn btn-primary"><FaPlus/> Create project</Link>
      </div>
      <div className="row g-4">
        {d.map(p=>(
          <div className="col-lg-6" key={p._id}>
            <div className="manager-project">
              <div>
                <span className={`status-badge status-${p.status}`}>{p.status}</span>
                <h5>{p.title}</h5>
                <p className="muted">{p.location} · {p.requiredVolunteers} volunteers</p>
              </div>
              <div className="manager-actions">
                <Link to={`/projects/${p._id}`}><FaEye/></Link>
                <Link to={`/manager/projects/${p._id}/edit`}><FaEdit/></Link>
                <button onClick={()=>del(p._id)}><FaTrash/></button>
              </div>
              <div className="w-100">
                <div className="progress"><div className="progress-bar" style={{width:`${p.progress||0}%`}}/></div>
                <div className="small text-muted mt-1">{p.progress||0}% complete</div>
              </div>
            </div>
          </div>
        ))}
        {!d.length&&<div className="empty-card">Create your first project to start recruiting volunteers.</div>}
      </div>
      <Toast message={msg} onClose={()=>setMsg('')}/>
    </div>
  );
}
