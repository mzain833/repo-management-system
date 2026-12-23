import React,{useEffect,useState}from"react";
import{projects}from"../../services/all";
import{useAuth}from"../../context/AuthContext";
import{ResponsiveContainer,BarChart,Bar,XAxis,YAxis,Tooltip}from"recharts";

export default function Analytics(){
  const{user}=useAuth();
  const[ps,setPs]=useState([]);
  const[a,setA]=useState(null);
  const[pid,setPid]=useState('');

  useEffect(()=>{
    if(!user?._id)return;
    projects.mine().then(r=>{
      setPs(r.data.filter(p=>String(p.manager?._id||p.manager)===String(user._id)));
    }).catch(()=>setPs([]));
  },[user?._id]);

  useEffect(()=>{
    if(pid)projects.analytics(pid).then(r=>setA(r.data)).catch(()=>setA(null));
  },[pid]);

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="eyebrow">ANALYTICS & IMPACT</span>
          <h1>Project intelligence</h1>
        </div>
      </div>
      <div className="content-card mb-4">
        <select className="form-select" value={pid} onChange={e=>setPid(e.target.value)}>
          <option value="">Select project</option>
          {ps.map(p=><option key={p._id} value={p._id}>{p.title}</option>)}
        </select>
      </div>
      {a&&(
        <div className="row g-4">
          <div className="col-xl-7">
            <div className="chart-card">
              <h5>{a.project.title}</h5>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={[
                    {name:'Tasks',value:a.totalTasks},
                    {name:'Completed',value:a.completedTasks},
                    {name:'Applications',value:a.applications}
                  ]}>
                    <XAxis dataKey="name"/><YAxis/><Tooltip/>
                    <Bar dataKey="value" fill="#0f766e" radius={[10,10,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="col-xl-5">
            <div className="impact-panel">
              <div className="impact-number">{a.project.impactScore}<span>Impact score</span></div>
              <div className="big-rating">{(a.averageRating||0).toFixed(1)} / 5</div>
              <div className="muted">Average project rating</div>
              <div className="progress mt-4"><div className="progress-bar" style={{width:`${a.project.progress||0}%`}}/></div>
              <div className="mt-2">Completion {a.project.progress||0}%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
