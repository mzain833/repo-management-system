import React,{useState}from"react";
import{Link,useNavigate}from"react-router-dom";
import{auth,upload,users}from"../../services/all";
import{useAuth}from"../../context/AuthContext";

export default function Register(){
  const[f,setF]=useState({name:'',email:'',password:'',phone:'',city:'',skills:'',role:'student'});
  const[file,setFile]=useState(null);
  const[e,setE]=useState('');
  const[loading,setLoading]=useState(false);
  const{login}=useAuth();
  const nav=useNavigate();

  const submit=async x=>{
    x.preventDefault();
    setE('');
    setLoading(true);
    try{
      // 1) Register first (no upload auth required)
      const{data}=await auth.register({
        ...f,
        skills:f.skills.split(',').map(s=>s.trim()).filter(Boolean)
      });
      login(data);

      // 2) After JWT exists, optionally upload profile picture and patch profile
      if(file){
        try{
          const r=await upload(file);
          const updated=await users.profile({profilePicture:r.data.url});
          login({token:data.token,user:updated.data});
        }catch{
          // Registration succeeded; picture is optional
        }
      }

      const role=data.user?.role||f.role;
      nav(role==='manager'?'/manager/dashboard':'/student/dashboard');
    }catch(err){
      setE(err.response?.data?.message||'Registration failed');
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card auth-wide">
        <span className="eyebrow">JOIN THE MOVEMENT</span>
        <h1>Create your ImpactHub account</h1>
        <p className="muted">Build a profile, join or manage community projects, and grow your impact.</p>
        {e&&<div className="alert alert-danger">{e}</div>}
        <form onSubmit={submit} className="row g-3">
          <div className="col-md-6">
            <label>Name<input className="form-control" required value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></label>
          </div>
          <div className="col-md-6">
            <label>Email<input className="form-control" type="email" required value={f.email} onChange={e=>setF({...f,email:e.target.value})}/></label>
          </div>
          <div className="col-md-6">
            <label>Password<input className="form-control" type="password" required minLength={6} value={f.password} onChange={e=>setF({...f,password:e.target.value})}/></label>
          </div>
          <div className="col-md-6">
            <label>Phone<input className="form-control" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/></label>
          </div>
          <div className="col-md-6">
            <label>City<input className="form-control" value={f.city} onChange={e=>setF({...f,city:e.target.value})}/></label>
          </div>
          <div className="col-md-6">
            <label>I want to join as
              <select className="form-select" value={f.role} onChange={e=>setF({...f,role:e.target.value})}>
                <option value="student">Student / Volunteer</option>
                <option value="manager">Project Manager</option>
              </select>
            </label>
          </div>
          <div className="col-12">
            <label>Skills <small>(comma separated)</small>
              <input className="form-control" placeholder="React, Marketing, Event Management" value={f.skills} onChange={e=>setF({...f,skills:e.target.value})}/>
            </label>
          </div>
          <div className="col-12">
            <label>Profile picture
              <input className="form-control" type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0])}/>
            </label>
          </div>
          <div className="col-12">
            <button className="btn btn-primary w-100" disabled={loading}>{loading?'Creating account…':'Create account'}</button>
          </div>
        </form>
        <p className="mt-4 mb-0 text-center">Already registered? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
