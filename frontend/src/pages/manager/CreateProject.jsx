import React,{useState}from"react";
import{useNavigate}from"react-router-dom";
import{projects,upload}from"../../services/all";

export default function CreateProject(){
  const[f,setF]=useState({title:'',description:'',category:'Environment',location:'',startDate:'',endDate:'',requiredVolunteers:10,skillsRequired:''});
  const[file,setFile]=useState(null);
  const[e,setE]=useState('');
  const nav=useNavigate();

  const sub=async x=>{
    x.preventDefault();
    try{
      let projectImage='';
      if(file){
        const r=await upload(file);
        projectImage=r.data.url;
      }
      const r=await projects.create({
        ...f,
        requiredVolunteers:Number(f.requiredVolunteers),
        skillsRequired:f.skillsRequired.split(',').map(s=>s.trim()).filter(Boolean),
        projectImage
      });
      nav(`/projects/${r.data._id}`);
    }catch(err){
      setE(err.response?.data?.message||'Could not create project');
    }
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">BUILD AN IMPACT PROJECT</span>
          <h1>Create a new project</h1>
          <p className="muted">Projects are submitted for admin approval before they go live.</p>
        </div>
      </div>
      <div className="content-card form-card">
        {e&&<div className="alert alert-danger">{e}</div>}
        <form onSubmit={sub} className="row g-3">
          <div className="col-12"><label>Project title<input className="form-control" required value={f.title} onChange={e=>setF({...f,title:e.target.value})}/></label></div>
          <div className="col-12"><label>Description<textarea className="form-control" rows="5" required value={f.description} onChange={e=>setF({...f,description:e.target.value})}/></label></div>
          <div className="col-md-4"><label>Category<select className="form-select" value={f.category} onChange={e=>setF({...f,category:e.target.value})}>{['Education','Environment','Health','Technology'].map(x=><option key={x}>{x}</option>)}</select></label></div>
          <div className="col-md-4"><label>Location<input className="form-control" required value={f.location} onChange={e=>setF({...f,location:e.target.value})}/></label></div>
          <div className="col-md-4"><label>Required volunteers<input className="form-control" type="number" min="1" value={f.requiredVolunteers} onChange={e=>setF({...f,requiredVolunteers:e.target.value})}/></label></div>
          <div className="col-md-6"><label>Start date<input className="form-control" type="date" required value={f.startDate} onChange={e=>setF({...f,startDate:e.target.value})}/></label></div>
          <div className="col-md-6"><label>End date<input className="form-control" type="date" required value={f.endDate} onChange={e=>setF({...f,endDate:e.target.value})}/></label></div>
          <div className="col-12"><label>Skills required <small>(comma separated)</small><input className="form-control" placeholder="Marketing, Social Media, Event Management" value={f.skillsRequired} onChange={e=>setF({...f,skillsRequired:e.target.value})}/></label></div>
          <div className="col-12"><label>Project image<input className="form-control" type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0])}/></label></div>
          <div className="col-12"><button className="btn btn-primary btn-lg">Submit for approval</button></div>
        </form>
      </div>
    </div>
  );
}
