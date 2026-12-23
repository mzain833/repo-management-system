import api from "./api";

const normalizeProjectList = (response) => ({
  ...response,
  data: Array.isArray(response.data) ? response.data : (response.data?.projects || []),
  pagination: response.data?.pagination || response.pagination || null,
});

export const auth={
  register:d=>api.post("/auth/register",d),
  login:d=>api.post("/auth/login",d),
  me:()=>api.get("/auth/me")
};
export const projects={
  list:p=>api.get("/projects",{params:p}).then(normalizeProjectList),
  mine:()=>api.get("/projects",{params:{mine:"true"}}).then(normalizeProjectList),
  get:id=>api.get(`/projects/${id}`),
  create:d=>api.post("/projects",d),
  update:(id,d)=>api.put(`/projects/${id}`,d),
  remove:id=>api.delete(`/projects/${id}`),
  removeMember:(id,memberId)=>api.delete(`/projects/${id}/members/${memberId}`),
  analytics:id=>api.get(`/projects/${id}/analytics`),
  reviews:id=>api.get(`/projects/${id}/reviews`),
  review:d=>api.post(`/projects/${d.project}/reviews`,d)
};
export const projectUpdates={
  list:projectId=>api.get(`/project-updates/${projectId}/updates`),
  create:(projectId,d)=>api.post(`/project-updates/${projectId}/updates`,d),
  remove:id=>api.delete(`/project-updates/updates/${id}`)
};
export const reports={
  impact:()=>api.get("/reports/impact"),
  project:id=>api.get(`/reports/project/${id}`)
};
export const applications={
  apply:project=>api.post("/applications",{project}),
  mine:()=>api.get("/applications/mine"),
  forProject:id=>api.get(`/applications/project/${id}`),
  decide:(id,status)=>api.patch(`/applications/${id}`,{status})
};
export const tasks={
  list:id=>api.get(`/tasks/project/${id}`),
  create:d=>api.post("/tasks",d),
  update:(id,d)=>api.patch(`/tasks/${id}`,d),
  remove:id=>api.delete(`/tasks/${id}`)
};
export const comments={
  list:id=>api.get(`/comments/project/${id}`),
  create:d=>api.post("/comments",d),
  remove:id=>api.delete(`/comments/${id}`)
};
export const notifications={
  list:()=>api.get("/notifications"),
  read:id=>api.patch(`/notifications/${id}/read`),
  readAll:()=>api.patch("/notifications/read-all")
};
export const dashboard={
  student:()=>api.get("/dashboard/student"),
  manager:()=>api.get("/dashboard/manager"),
  admin:()=>api.get("/dashboard/admin")
};
export const admin={
  users:()=>api.get("/admin/users"),
  projects:()=>api.get("/admin/projects"),
  stats:()=>api.get("/admin/stats"),
  decision:(id,status)=>api.patch(`/admin/projects/${id}`,{status}),
  suspend:(id,suspended)=>api.patch(`/admin/users/${id}/suspend`,{suspended})
};
export const users={
  leaderboard:()=>api.get("/users/leaderboard"),
  profile:d=>api.patch("/users/profile",d)
};
export const upload=async file=>{
  const f=new FormData();
  f.append("file",file);
  return api.post("/upload",f,{headers:{"Content-Type":"multipart/form-data"}});
};
