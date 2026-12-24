import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaAward,
  FaBullseye,
  FaChartLine,
  FaCheckCircle,
  FaHandsHelping,
  FaLeaf,
  FaProjectDiagram,
  FaTasks,
  FaUsers,
} from "react-icons/fa";

const features = [
  {
    icon: FaProjectDiagram,
    title: "Community Projects",
    text: "Create, discover and manage meaningful community impact projects.",
    badge: "92 Active",
    action: "Explore projects",
  },
  {
    icon: FaUsers,
    title: "Volunteer Network",
    text: "Connect students and volunteers with projects that match their skills.",
    badge: "1,250+ Joined",
    action: "Join network",
  },
  {
    icon: FaTasks,
    title: "Task Management",
    text: "Assign tasks, set deadlines and track progress from one workspace.",
    badge: "Smart Board",
    action: "Manage tasks",
  },
  {
    icon: FaHandsHelping,
    title: "Team Collaboration",
    text: "Discuss project activities, share updates and work together.",
    badge: "Real-time",
    action: "Collaborate",
  },
  {
    icon: FaChartLine,
    title: "Impact Analytics",
    text: "Measure completion, contributions, impact score and project growth.",
    badge: "Live Metrics",
    action: "View analytics",
  },
  {
    icon: FaAward,
    title: "Leaderboard",
    text: "Earn points, compete with friends and celebrate community leaders.",
    badge: "Top Ranks",
    action: "View rankings",
  },
];

const stats = [
  { value: "01", label: "Discover meaningful work" },
  { value: "02", label: "Collaborate with a team" },
  { value: "03", label: "Track progress together" },
  { value: "04", label: "Measure your contribution" },
];

const steps = [
  {
    number: "01",
    title: "Discover",
    text: "Find community projects according to your interests, skills and location.",
  },
  {
    number: "02",
    title: "Join",
    text: "Apply for projects and become an approved project member.",
  },
  {
    number: "03",
    title: "Contribute",
    text: "Complete assigned tasks, collaborate with the team and help the project succeed.",
  },
  {
    number: "04",
    title: "Create Impact",
    text: "Track your contribution, earn points and see your community impact grow.",
  },
];

export default function Home() {
  return (
    <div className="impact-home">

      {/* HERO */}
      <section className="impact-hero">
        <div className="impact-hero-pattern" />

        <div className="container position-relative">
          <div className="row align-items-center min-vh-75 py-5">

            <div className="col-lg-7">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="hero-badge">
                  <span className="hero-badge-dot" />
                  SAYLANI COMMUNITY IMPACT PLATFORM
                </div>

                <h1 className="impact-hero-title">
                  Turn your ideas into
                  <span className="hero-highlight">
                    {" "}real community impact.
                  </span>
                </h1>

                <p className="impact-hero-text">
                  ImpactHub connects students, volunteers and project managers
                  to create meaningful community projects, collaborate with
                  teams and measure real-world impact.
                </p>

                <div className="hero-actions">
                  <Link
                    to="/projects"
                    className="btn btn-primary btn-lg hero-primary-btn"
                  >
                    Explore Projects
                    <FaArrowRight />
                  </Link>

                  <Link
                    to="/register"
                    className="btn btn-light btn-lg hero-secondary-btn"
                  >
                    Start Making Impact
                  </Link>
                </div>

                <div className="hero-trust">
                  <div className="hero-avatar-stack">
                    <span>A</span>
                    <span>S</span>
                    <span>M</span>
                    <span>+</span>
                  </div>

                  <div>
                    <strong>Students are making a difference</strong>
                    <small>
                      Join a growing community of changemakers.
                    </small>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="col-lg-5 mt-5 mt-lg-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="hero-dashboard-wrap"
              >
                <div className="hero-dashboard">
                  <div className="hero-dashboard-top">
                    <div>
                      <small>Live workspace preview</small>
                      <h5>Community Progress</h5>
                    </div>

                    <div className="dashboard-online">
                      <span />
                      Live Demo
                    </div>
                  </div>

                  <div className="impact-score-card">
                    <div>
                      <small>Community impact score</small>
                      <h2>8,420</h2>
                      <span>
                        <FaChartLine />
                        +18.4% this month
                      </span>
                    </div>

                    <div className="score-circle">
                      <div>
                        <strong>84%</strong>
                        <small>Impact</small>
                      </div>
                    </div>
                  </div>

                  <div className="mini-stats">
                    <div>
                      <FaUsers />
                      <strong>1,250</strong>
                      <span>Volunteers</span>
                    </div>

                    <div>
                      <FaProjectDiagram />
                      <strong>92</strong>
                      <span>Projects</span>
                    </div>

                    <div>
                      <FaTasks />
                      <strong>420</strong>
                      <span>Tasks Done</span>
                    </div>
                  </div>

                  <div className="dashboard-project">
                    <div className="dashboard-project-head">
                      <div>
                        <small>Active Project</small>
                        <strong>Clean Rawalpindi</strong>
                      </div>

                      <span className="project-live">
                        Active
                      </span>
                    </div>

                    <div className="dashboard-progress">
                      <div className="progress-meta">
                        <span>Project progress</span>
                        <strong>75%</strong>
                      </div>

                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: "75%" }}
                        />
                      </div>
                    </div>

                    <div className="dashboard-project-footer">
                      <div className="small-avatar-group">
                        <span>AK</span>
                        <span>SM</span>
                        <span>HA</span>
                        <span>+12</span>
                      </div>

                      <small>15 tasks remaining</small>
                    </div>
                  </div>
                </div>

                <div className="floating-card floating-card-left">
                  <div className="floating-icon">
                    <FaHandsHelping />
                  </div>
                  <div>
                    <strong>+20 Points</strong>
                    <small>Task completed</small>
                  </div>
                </div>

                <div className="floating-card floating-card-right">
                  <div className="floating-icon success">
                    <FaCheckCircle />
                  </div>
                  <div>
                    <strong>Project approved</strong>
                    <small>Activity preview</small>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="impact-stats-section">
        <div className="container">
          <div className="row g-4">
            {stats.map((item, index) => (
              <motion.div
                key={item.label}
                className="col-6 col-lg-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="impact-stat-item">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="impact-section">
        <div className="container">

          <div className="section-heading text-center">
            <span className="section-kicker">ONE PLATFORM</span>

            <h2>
              Everything you need to
              <span> create impact.</span>
            </h2>

            <p>
              From discovering a project to completing tasks and measuring
              your contribution, ImpactHub keeps everything connected.
            </p>
          </div>

          <div className="row g-4 mt-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  className="col-md-6 col-xl-4"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="impact-feature-card p-4 rounded-4 border border-light shadow-sm transition-all h-100 d-flex flex-column justify-content-between" style={{ backgroundColor: '#fff' }}>
                    <div>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="feature-icon" style={{ background: 'linear-gradient(135deg, rgba(15,118,110,0.1), rgba(15,118,110,0.2))', color: '#0F766E', width: '44px', height: '44px', borderRadius: '12px', display: 'grid', placeItems: 'center' }}>
                          <Icon />
                        </div>
                        <span className="badge rounded-pill px-2.5 py-1.5" style={{ fontSize: '0.7rem', fontWeight: 700, backgroundColor: '#F0F4F6', color: '#5E6D75' }}>
                          {feature.badge}
                        </span>
                      </div>

                      <h5 className="fw-bold mb-2 text-dark" style={{ fontSize: '1.05rem' }}>{feature.title}</h5>

                      <p className="text-muted mb-4" style={{ fontSize: '0.86rem', lineHeight: '1.5' }}>{feature.text}</p>
                    </div>

                    <div className="pt-3 border-top border-light d-flex align-items-center justify-content-between text-primary fw-bold" style={{ fontSize: '0.85rem' }}>
                      <span>{feature.action}</span>
                      <FaArrowRight style={{ transition: 'transform 0.2s ease' }} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">
        <div className="container">

          <div className="row align-items-end mb-5">
            <div className="col-lg-7">
              <span className="section-kicker">HOW IT WORKS</span>

              <h2 className="section-title-light">
                From an idea to
                <span> measurable impact.</span>
              </h2>
            </div>

            <div className="col-lg-5">
              <p className="section-text-light mb-0">
                ImpactHub gives every student a simple workflow to discover
                opportunities, contribute their skills and grow as a community
                leader.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="col-md-6 col-xl-3"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="step-card">
                  <span className="step-number">
                    {step.number}
                  </span>

                  <div className="step-line" />

                  <h5>{step.title}</h5>

                  <p>{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* PROJECT SHOWCASE */}
      <section className="impact-section">
        <div className="container">

          <div className="section-heading d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-4" style={{ maxWidth: '100%', margin: '0 0 42px' }}>
            <div>
              <span className="section-kicker">COMMUNITY IN ACTION · SAMPLE PROJECTS</span>

              <h2>
                Projects creating
                <span> real change.</span>
              </h2>
            </div>

            <Link
              to="/projects"
              className="btn btn-outline-primary flex-shrink-0"
            >
              View All Projects
              <FaArrowRight />
            </Link>
          </div>

          <div className="row g-4 mt-2">

            <div className="col-lg-7">
              <div className="showcase-project showcase-large" style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(16,42,53,0.15)', minHeight: 'clamp(400px, 52vw, 460px)' }}>
                <img
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
                  alt="Clean Rawalpindi Campaign"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  className="showcase-overlay"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(16,42,53,0.15) 10%, rgba(16,42,53,0.85) 55%, rgba(16,42,53,0.98) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    height: '100%'
                  }}
                >
                  <div className="showcase-content" style={{ zIndex: 2, padding: 'clamp(20px, 4vw, 42px)', width: '100%' }}>
                    <span
                      className="badge rounded-pill px-3 py-2 mb-3"
                      style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.25)',
                        border: '1px solid rgba(110, 231, 183, 0.35)',
                        backdropFilter: 'blur(8px)',
                        color: '#D1FAE5',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em'
                      }}
                    >
                      ENVIRONMENT
                    </span>

                    <h3 className="text-white fw-bold mb-2" style={{ fontSize: '1.8rem', letterSpacing: '-0.025em' }}>
                      Clean Rawalpindi Campaign
                    </h3>

                    <p className="text-white-50 mb-4" style={{ fontSize: '0.95rem', maxWidth: '480px', lineHeight: '1.5' }}>
                      Students and volunteers working together to create
                      cleaner and healthier public spaces.
                    </p>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between text-white-50 mb-1" style={{ fontSize: '0.78rem' }}>
                        <span>Campaign Progress</span>
                        <strong className="text-white">75% Complete</strong>
                      </div>
                      <div className="progress" style={{ height: '4px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '2px' }}>
                        <div className="progress-bar bg-success" role="progressbar" style={{ width: '75%', borderRadius: '2px' }} aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"></div>
                      </div>
                    </div>

                    <div
                      className="showcase-meta d-flex flex-wrap gap-4 text-white-75 pt-4 mt-4 border-top border-white border-opacity-15"
                      style={{ fontSize: '0.82rem', fontWeight: 600 }}
                    >
                      <span className="d-flex align-items-center gap-2">
                        <FaUsers className="text-success" />
                        24 Volunteers
                      </span>

                      <span className="d-flex align-items-center gap-2">
                        <FaTasks className="text-success" />
                        18/24 Tasks
                      </span>

                      <span className="d-flex align-items-center gap-2">
                        <FaChartLine className="text-success" />
                        Active Impact
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="col-lg-5">
              <div className="showcase-side-grid">

                <div className="mini-project-card">
                  <div className="mini-project-icon education">
                    <FaBullseye />
                  </div>

                  <div className="w-100">
                    <span>EDUCATION</span>
                    <h5>Education Drive</h5>
                    <div className="d-flex justify-content-between text-muted mb-1" style={{ fontSize: '0.72rem' }}>
                      <span>Progress</span>
                      <strong className="text-dark">90% Completed</strong>
                    </div>
                    <div className="progress" style={{ height: '3px', backgroundColor: '#E3E9EC', borderRadius: '2px' }}>
                      <div className="progress-bar bg-success" role="progressbar" style={{ width: '90%', borderRadius: '2px' }}></div>
                    </div>
                  </div>
                </div>

                <div className="mini-project-card">
                  <div className="mini-project-icon food">
                    <FaHandsHelping />
                  </div>

                  <div className="w-100">
                    <span>COMMUNITY</span>
                    <h5>Food Distribution</h5>
                    <div className="d-flex justify-content-between text-muted mb-1" style={{ fontSize: '0.72rem' }}>
                      <span>Progress</span>
                      <strong className="text-dark">45% Completed</strong>
                    </div>
                    <div className="progress" style={{ height: '3px', backgroundColor: '#E3E9EC', borderRadius: '2px' }}>
                      <div className="progress-bar bg-success" role="progressbar" style={{ width: '45%', borderRadius: '2px' }}></div>
                    </div>
                  </div>
                </div>

                <div className="mini-project-card">
                  <div className="mini-project-icon health">
                    <FaLeaf />
                  </div>

                  <div className="w-100">
                    <span>HEALTH</span>
                    <h5>Health Awareness</h5>
                    <div className="d-flex justify-content-between text-muted mb-1" style={{ fontSize: '0.72rem' }}>
                      <span>Progress</span>
                      <strong className="text-dark">62% Completed</strong>
                    </div>
                    <div className="progress" style={{ height: '3px', backgroundColor: '#E3E9EC', borderRadius: '2px' }}>
                      <div className="progress-bar bg-success" role="progressbar" style={{ width: '62%', borderRadius: '2px' }}></div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LEADERBOARD */}
      <section className="leaderboard-section">
        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <span className="section-kicker">
                IMPACT LEADERBOARD
              </span>

              <h2>
                Celebrate the people
                <span> creating change.</span>
              </h2>

              <p>
                Earn points for contributing to projects, completing tasks,
                helping teammates and delivering real impact.
              </p>

              <Link
                to="/leaderboard"
                className="btn btn-primary"
              >
                View Leaderboard
                <FaArrowRight />
              </Link>

            </div>

            <div className="col-lg-6">

              <div className="leaderboard-card">

                <div className="leaderboard-head">
                  <div>
                    <small>ILLUSTRATIVE SAMPLE DATA</small>
                    <h5>Leaderboard preview</h5>
                  </div>

                  <FaAward />
                </div>

                {[
                  ["1", "Ali Khan", "1,250", "AK"],
                  ["2", "Ahmed Raza", "1,120", "AR"],
                  ["3", "Sara Ahmed", "980", "SA"],
                  ["4", "Hamza Ali", "870", "HA"],
                ].map(([rank, name, points, initials]) => (
                  <div
                    key={rank}
                    className="leaderboard-row"
                  >
                    <div className={`rank rank-${rank}`}>
                      {rank}
                    </div>

                    <div className="leader-avatar">
                      {initials}
                    </div>

                    <div className="leader-info">
                      <strong>{name}</strong>
                      <small>Community Contributor</small>
                    </div>

                    <div className="leader-points">
                      <strong>{points}</strong>
                      <small>points</small>
                    </div>
                  </div>
                ))}

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="impact-cta-section">
        <div className="container">
          <div className="impact-cta">

            <div className="cta-decoration cta-one" />
            <div className="cta-decoration cta-two" />

            <div className="position-relative">
              <span className="section-kicker cta-kicker">
                YOUR COMMUNITY NEEDS YOU
              </span>

              <h2>
                Start making an impact
                <span> today.</span>
              </h2>

              <p>
                Join students and volunteers who are turning their skills,
                ideas and energy into meaningful community change.
              </p>

              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link
                  to="/register"
                  className="btn btn-light btn-lg"
                >
                  Join ImpactHub
                  <FaArrowRight />
                </Link>

                <Link
                  to="/projects"
                  className="btn btn-outline-light btn-lg"
                >
                  Explore Projects
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}