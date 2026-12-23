import React,{useEffect,useMemo,useState}from"react";
import{useParams,Link}from"react-router-dom";
import{projects,applications,comments}from"../../services/all";
import{useAuth}from"../../context/AuthContext";
import{connectSocket,joinProject}from"../../socket";
import{FILE_URL}from"../../config";
import{FaMapMarkerAlt,FaUsers,FaCalendarAlt,FaStar,FaPaperPlane,FaTrash,FaArrowLeft}from"react-icons/fa";
import Toast from"../../components/Toast";

export default function Details(){
  const{id}=useParams();
  const{user}=useAuth();
  const[p,setP]=useState(null);
  const[cs,setCs]=useState([]);
  const[reviews,setReviews]=useState([]);
  const[text,setText]=useState('');
  const[applyMsg,setApplyMsg]=useState('');
  const[review,setReview]=useState({rating:5,comment:''});

  useEffect(()=>{
    projects.get(id).then(r=>setP(r.data));
    projects.reviews(id).then(r=>setReviews(r.data)).catch(()=>{});
    comments.list(id).then(r=>setCs(r.data)).catch(()=>{});
    const s=connectSocket(user?._id);
    joinProject(id);
    const h=c=>setCs(x=>[...x,c]);
    s?.on('comment:new',h);
    return()=>s?.off('comment:new',h);
  },[id,user?._id]);

  const member=useMemo(
    ()=>p?.members?.some(m=>String(m._id||m)===String(user?._id)),
    [p,user]
  );

  const apply=async()=>{
    try{
      await applications.apply(id);
      setApplyMsg('Application submitted. The project manager will review it.');
    }catch(e){
      setApplyMsg(e.response?.data?.message||'Unable to apply');
    }
  };

  const post=async()=>{
    if(!text.trim())return;
    const r=await comments.create({project:id,text});
    setCs(x=>[...x,r.data]);
    setText('');
  };

  const del=async(cid)=>{
    await comments.remove(cid);
    setCs(x=>x.filter(c=>c._id!==cid));
  };

  const submitReview=async()=>{
    try{
      const r=await projects.review({project:id,...review});
      setReviews(x=>[r.data,...x]);
      setReview({rating:5,comment:''});
    }catch{}
  };

  if(!p)return <div className="screen-loader">Loading project…</div>;

  const avg=reviews.length?(reviews.reduce((a,r)=>a+r.rating,0)/reviews.length).toFixed(1):'0.0';
  const img=p.projectImage||p.image;

  return (
    <div className="container section-pad">
      <Link to="/projects" className="text-link"><FaArrowLeft/> Back to projects</Link>
      <div className="detail-hero mt-3">
        <div className="detail-copy">
          <span className={`status-badge status-${p.status}`}>{p.status}</span>
          <span className="eyebrow ms-2">{p.category}</span>
          <h1>{p.title}</h1>
          <p>{p.description}</p>
          <div className="meta-grid">
            <span><FaMapMarkerAlt/> {p.location}</span>
            <span><FaUsers/> {p.requiredVolunteers} volunteers</span>
            <span><FaCalendarAlt/> {p.endDate?new Date(p.endDate).toLocaleDateString():'No deadline'}</span>
            <span><FaStar/> {avg} rating</span>
          </div>
        </div>
        {img&&<img className="detail-image" src={FILE_URL(img)} alt=""/>}
      </div>
      <div className="row g-4 mt-1">
        <div className="col-lg-8">
          <div className="content-card">
            <div className="d-flex justify-content-between align-items-center">
              <h4>About this project</h4>
              {user?.role==='student'&&!member&&p.status!=='completed'&&(
                <button className="btn btn-primary" onClick={apply}>Apply Now</button>
              )}
            </div>
            <div className="skill-list">{(p.skillsRequired||[]).map(s=><span key={s}>{s}</span>)}</div>
            <p className="mt-3">Project manager: <strong>{p.manager?.name}</strong></p>
          </div>
          <div className="content-card">
            <div className="d-flex justify-content-between">
              <h4>Discussion</h4>
              <span className="muted small">{cs.length} messages</span>
            </div>
            {cs.map(c=>(
              <div className="comment" key={c._id}>
                <div className="avatar sm">{c.user?.name?.[0]}</div>
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between">
                    <strong>{c.user?.name}</strong>
                    {(String(c.user?._id)===String(user?._id)||user?.role==='admin')&&(
                      <button className="icon-button danger" onClick={()=>del(c._id)}><FaTrash/></button>
                    )}
                  </div>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
            {member&&(
              <div className="comment composer">
                <input className="form-control" value={text} placeholder="Share an update with the project team…" onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==='Enter'&&post()}/>
                <button className="btn btn-primary" onClick={post}><FaPaperPlane/></button>
              </div>
            )}
          </div>
          {p.status==='completed'&&member&&(
            <div className="content-card">
              <h4>Leave a review</h4>
              <div className="rating-input">
                {[1,2,3,4,5].map(n=>(
                  <button key={n} className={n<=review.rating?'active':''} onClick={()=>setReview({...review,rating:n})}><FaStar/></button>
                ))}
              </div>
              <textarea className="form-control mt-3" rows="3" placeholder="How was the project experience?" value={review.comment} onChange={e=>setReview({...review,comment:e.target.value})}/>
              <button className="btn btn-primary mt-3" onClick={submitReview}>Submit review</button>
            </div>
          )}
        </div>
        <div className="col-lg-4">
          <div className="side-card">
            <div className="impact-number">{p.impactScore||0}<span>Impact Score</span></div>
            <div className="progress mt-3"><div className="progress-bar" style={{width:`${p.progress||0}%`}}/></div>
            <div className="d-flex justify-content-between mt-2"><span>Progress</span><b>{p.progress||0}%</b></div>
          </div>
          <div className="side-card">
            <h5>Reviews</h5>
            {reviews.length?reviews.slice(0,5).map(r=>(
              <div className="review-item" key={r._id}>
                <div>
                  <strong>{r.user?.name||'Volunteer'}</strong>
                  <div className="stars">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div>
                </div>
                <p>{r.comment}</p>
              </div>
            )):<p className="muted">No reviews yet.</p>}
          </div>
        </div>
      </div>
      <Toast message={applyMsg} onClose={()=>setApplyMsg('')}/>
    </div>
  );
}
