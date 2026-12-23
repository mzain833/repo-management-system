import React,{useEffect,useState}from"react";
import{useNavigate,useParams,Link}from"react-router-dom";
import{projects,upload}from"../../services/all";
import{useAuth}from"../../context/AuthContext";

export default function EditProject(){
  const{id}=useParams();
  const{user}=useAuth();
  const nav=useNavigate();
  const[f,setF]=useState(null);
  const[file,setFile]=useState(null);
  const[e,setE]=useState('');
  const[loading,setLoading]=useState(true);

  useEffect(()=>{
    projects.get(id).then(r=>{
      const p=r.data;
      const ownerId=String(p.manager?._id||p.manager);
      if(user?.role==='manager'&&ownerId!==String(user._id)){
        setE('You can only edit your own projects');
        setLoading(false);
        return;
      }
      setF({
        title:p.title||'',
        description:p.description||'',
        category:p.category||'Environment',
        location:p.location||'',
        startDate:p.startDate?p.startDate.slice(0,10):'',
        endDate:p.endDate?p.endDate.slice(0,10):'',
        requiredVolunteers:p.requiredVolunteers||10,
        skillsRequired:(p.skillsRequired||[]).join(', '),
        projectImage:p.projectImage||''
      });
      setLoading(false);
    }).catch(()=>{
      setE('Project not found');
      setLoading(false);
    });
  },[id,user]);

  const sub=async x=>{
    x.preventDefault();
    try{
      let projectImage=f.projectImage;
      if(file){
        const r=await upload(file);
        projectImage=r.data.url;
      }
      await projects.update(id,{
        ...f,
        requiredVolunteers:Number(f.requiredVolunteers),
        skillsRequired:f.skillsRequired.split(',').map(s=>s.trim()).filter(Boolean),
        projectImage
      });
      nav(`/projects/${id}`);
    }catch(err){
      setE(err.response?.data?.message||'Could not update project');
    }
  };

  if(loading)return <div className="screen-loader">Loading project…</div>;
  if(!f)return <div className="empty-card">{e||'Unable to load project'} <Link to="/manager/projects">Back</Link></div>;

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">EDIT PROJECT</span>
          <h1>Update project details</h1>
          <p className="muted">Changes are saved to your project. Status is controlled by admin approval.</p>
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
          <div className="col-12"><label>Skills required <small>(comma separated)</small><input className="form-control" value={f.skillsRequired} onChange={e=>setF({...f,skillsRequired:e.target.value})}/></label></div>
          <div className="col-12"><label>Replace project image<input className="form-control" type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0])}/></label></div>
          <div className="col-12 d-flex gap-2">
            <button className="btn btn-primary btn-lg">Save changes</button>
            <Link className="btn btn-outline-secondary btn-lg" to="/manager/projects">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
