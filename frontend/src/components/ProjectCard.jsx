import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt, FaUsers } from "react-icons/fa";
import { FILE_URL } from "../config";

const formatDate = (value) => value ? new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "Date to be confirmed";

export default function ProjectCard({ p }) {
  const image = p.projectImage || p.image;
  const title = p.title || "Community project";
  const volunteerCount = p.members?.length ?? 0;
  const required = Number(p.requiredVolunteers) || 0;
  const progress = required ? Math.min(100, Math.round((volunteerCount / required) * 100)) : Number(p.progress) || 0;
  const status = String(p.status || "pending").toLowerCase();

  return (
    <article className="project-card">
      <Link className="project-card-media" to={`/projects/${p._id}`} tabIndex={-1} aria-hidden="true">
        {image ? <img src={FILE_URL(image)} alt="" loading="lazy" /> : <div className="project-image-fallback"><span><FaUsers /></span><small>Community in action</small></div>}
        <span className={`status-badge status-${status}`}>{status.replaceAll("_", " ")}</span>
      </Link>
      <div className="project-card-body">
        <div className="project-card-category-row"><span className="project-category">{p.category || "Community"}</span><span className="project-card-mark"><FaArrowRight /></span></div>
        <h3><Link to={`/projects/${p._id}`}>{title}</Link></h3>
        <p className="project-description">{p.description || "Join a team working together to create positive change in the community."}</p>
        <div className="project-card-meta">
          <span><FaMapMarkerAlt />{p.location || "Location flexible"}</span>
          <span><FaCalendarAlt />{formatDate(p.endDate)}</span>
        </div>
        <div className="project-card-progress">
          <div className="project-card-progress-label"><span>Volunteer capacity</span><strong>{volunteerCount} / {required || "—"}</strong></div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
        </div>
        {(p.skillsRequired || []).length > 0 && <div className="project-card-skills">{p.skillsRequired.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}{p.skillsRequired.length > 3 && <span>+{p.skillsRequired.length - 3}</span>}</div>}
        <Link className="project-card-action" to={`/projects/${p._id}`}>View project <FaArrowRight /></Link>
      </div>
    </article>
  );
}
