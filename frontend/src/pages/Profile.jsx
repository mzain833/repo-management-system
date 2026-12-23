import React,{useState}from"react";
import{users,upload}from"../services/all";
import{useAuth}from"../context/AuthContext";
import{FILE_URL}from"../config";

export default function Profile(){
  const{user,login}=useAuth();
  const token=localStorage.getItem('impacthub_token');
  const[f,setF]=useState({
    name:user?.name||'',
    phone:user?.phone||'',
    city:user?.city||'',
    skills:(user?.skills||[]).join(', '),
    password:'',
    profilePicture:user?.profilePicture||''
  });
  const[file,setFile]=useState(null);
  const[msg,setMsg]=useState('');
  const[err,setErr]=useState('');
  const[loading,setLoading]=useState(false);

  const save=async e=>{
    e.preventDefault();
    setErr('');
    setMsg('');
    setLoading(true);
    try{
      let profilePicture=f.profilePicture;
      if(file){
        const r=await upload(file);
        profilePicture=r.data.url;
      }
      const payload={
        name:f.name,
        phone:f.phone,
        city:f.city,
        skills:f.skills.split(',').map(s=>s.trim()).filter(Boolean),
        profilePicture
      };
      if(f.password)payload.password=f.password;
      const{data}=await users.profile(payload);
      login({token,user:data});
      setMsg('Profile updated successfully');
      setF(x=>({...x,password:'',profilePicture:data.profilePicture||profilePicture}));
    }catch(ex){
      setErr(ex.response?.data?.message||'Could not update profile');
    }finally{
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">YOUR ACCOUNT</span>
          <h1>Profile settings</h1>
          <p className="muted">Update your public volunteer profile and contact details.</p>
        </div>
      </div>
      <div className="content-card form-card" style={{maxWidth:720}}>
        {msg&&<div className="alert alert-success">{msg}</div>}
        {err&&<div className="alert alert-danger">{err}</div>}
        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="avatar" style={{width:64,height:64,fontSize:24}}>
            {f.profilePicture?(<img src={FILE_URL(f.profilePicture)} alt="" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'50%'}}/>):user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <strong>{user?.name}</strong>
            <div className="small text-muted">{user?.role} · {user?.points||0} points</div>
          </div>
        </div>
        <form onSubmit={save} className="row g-3">
          <div className="col-md-6"><label>Name<input className="form-control" required value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></label></div>
          <div className="col-md-6"><label>Email<input className="form-control" value={user?.email||''} disabled/></label></div>
          <div className="col-md-6"><label>Phone<input className="form-control" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/></label></div>
          <div className="col-md-6"><label>City<input className="form-control" value={f.city} onChange={e=>setF({...f,city:e.target.value})}/></label></div>
          <div className="col-12"><label>Skills <small>(comma separated)</small><input className="form-control" value={f.skills} onChange={e=>setF({...f,skills:e.target.value})}/></label></div>
          <div className="col-md-6"><label>New password <small>(optional)</small><input className="form-control" type="password" minLength={6} value={f.password} onChange={e=>setF({...f,password:e.target.value})}/></label></div>
          <div className="col-md-6"><label>Profile picture<input className="form-control" type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0])}/></label></div>
          <div className="col-12"><button className="btn btn-primary" disabled={loading}>{loading?'Saving…':'Save profile'}</button></div>
        </form>
      </div>
    </div>
  );
}
