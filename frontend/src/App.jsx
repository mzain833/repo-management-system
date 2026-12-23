import React from"react";
import{Routes,Route}from"react-router-dom";
import{Protected,RoleRoute}from"./routes";
import PublicLayout from"./layouts/PublicLayout";
import DashboardLayout from"./layouts/DashboardLayout";
import Home from"./pages/Home";
import Login from"./pages/auth/Login";
import Register from"./pages/auth/Register";
import Discovery from"./pages/projects/Discovery";
import Details from"./pages/projects/Details";
import Profile from"./pages/Profile";
import SD from"./pages/student/Dashboard";
import MyProjects from"./pages/student/MyProjects";
import MyTasks from"./pages/student/MyTasks";
import Notifications from"./pages/student/Notifications";
import Leaderboard from"./pages/student/Leaderboard";
import MD from"./pages/manager/Dashboard";
import MProjects from"./pages/manager/Projects";
import CreateProject from"./pages/manager/CreateProject";
import EditProject from"./pages/manager/EditProject";
import Applications from"./pages/manager/Applications";
import TaskBoard from"./pages/manager/TaskBoard";
import Analytics from"./pages/manager/Analytics";
import AD from"./pages/admin/Dashboard";
import Users from"./pages/admin/Users";
import AdminProjects from"./pages/admin/Projects";
import Reports from"./pages/admin/Reports";

function App(){
  return (
    <Routes>
      <Route element={<PublicLayout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/projects" element={<Discovery/>}/>
        <Route path="/projects/:id" element={<Details/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
      </Route>
      <Route element={<Protected/>}>
        <Route element={<DashboardLayout/>}>
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/notifications" element={<Notifications/>}/>
          <Route path="/student/dashboard" element={<RoleRoute roles={['student']}><SD/></RoleRoute>}/>
          <Route path="/student/projects" element={<RoleRoute roles={['student']}><MyProjects/></RoleRoute>}/>
          <Route path="/student/tasks" element={<RoleRoute roles={['student']}><MyTasks/></RoleRoute>}/>
          <Route path="/student/notifications" element={<RoleRoute roles={['student']}><Notifications/></RoleRoute>}/>
          <Route path="/leaderboard" element={<RoleRoute roles={['student']}><Leaderboard/></RoleRoute>}/>
          <Route path="/manager/dashboard" element={<RoleRoute roles={['manager']}><MD/></RoleRoute>}/>
          <Route path="/manager/projects" element={<RoleRoute roles={['manager']}><MProjects/></RoleRoute>}/>
          <Route path="/manager/projects/new" element={<RoleRoute roles={['manager']}><CreateProject/></RoleRoute>}/>
          <Route path="/manager/projects/:id/edit" element={<RoleRoute roles={['manager']}><EditProject/></RoleRoute>}/>
          <Route path="/manager/applications" element={<RoleRoute roles={['manager']}><Applications/></RoleRoute>}/>
          <Route path="/manager/tasks" element={<RoleRoute roles={['manager']}><TaskBoard/></RoleRoute>}/>
          <Route path="/manager/analytics" element={<RoleRoute roles={['manager']}><Analytics/></RoleRoute>}/>
          <Route path="/admin/dashboard" element={<RoleRoute roles={['admin']}><AD/></RoleRoute>}/>
          <Route path="/admin/users" element={<RoleRoute roles={['admin']}><Users/></RoleRoute>}/>
          <Route path="/admin/projects" element={<RoleRoute roles={['admin']}><AdminProjects/></RoleRoute>}/>
          <Route path="/admin/reports" element={<RoleRoute roles={['admin']}><Reports/></RoleRoute>}/>
        </Route>
      </Route>
      <Route path="*" element={<Home/>}/>
    </Routes>
  );
}

export default App;
