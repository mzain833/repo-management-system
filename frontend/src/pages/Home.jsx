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
  },
  {
    icon: FaUsers,
    title: "Volunteer Network",
    text: "Connect students and volunteers with projects that match their skills.",
  },
  {
    icon: FaTasks,
    title: "Task Management",
    text: "Assign tasks, set deadlines and track progress from one workspace.",
  },
  {
    icon: FaHandsHelping,
    title: "Team Collaboration",
    text: "Discuss project activities, share updates and work together.",
  },
  {
    icon: FaChartLine,
    title: "Impact Analytics",
    text: "Measure completion, contributions, impact score and project growth.",
  },
  {
    icon: FaAward,
    title: "Leaderboard",
    text: "Earn points, compete with friends and celebrate community leaders.",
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
                      <small>Illustrative workspace preview</small>
                      <h5>Community Progress</h5>
                    </div>

                    <div className="dashboard-online">
                      <span />
                      Sample data
                    </div>
                  </div>

                  <div className="impact-score-card">
                    <div>
                      <small>Example impact score</small>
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
                  <div className="impact-feature-card">
                    <div className="feature-icon">
                      <Icon />
                    </div>

                    <h5>{feature.title}</h5>

                    <p>{feature.text}</p>

                    <div className="feature-arrow">
                      <FaArrowRight />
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

          <div className="section-heading">
            <div>
              <span className="section-kicker">COMMUNITY IN ACTION · SAMPLE PROJECTS</span>

              <h2>
                Projects creating
                <span> real change.</span>
              </h2>
            </div>

            <Link
              to="/projects"
              className="btn btn-outline-primary"
            >
              View All Projects
              <FaArrowRight />
            </Link>
          </div>

          <div className="row g-4 mt-2">

            <div className="col-lg-7">
              <div className="showcase-project showcase-large">

                <div className="showcase-overlay" />

                <div className="showcase-content">
                  <span className="showcase-category">
                    ENVIRONMENT
                  </span>

                  <h3>Clean Rawalpindi Campaign</h3>

                  <p>
                    Students and volunteers working together to create
                    cleaner and healthier public spaces.
                  </p>

                  <div className="showcase-meta">
                    <span>
                      <FaUsers />
                      Sample team
                    </span>

                    <span>
                      <FaTasks />
                      Example tasks
                    </span>

                    <span>
                      <FaChartLine />
                      Sample progress
                    </span>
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

                  <div>
                    <span>EDUCATION</span>
                    <h5>Education Drive</h5>
                    <p>Example progress: 90%</p>
                  </div>
                </div>

                <div className="mini-project-card">
                  <div className="mini-project-icon food">
                    <FaHandsHelping />
                  </div>

                  <div>
                    <span>COMMUNITY</span>
                    <h5>Food Distribution</h5>
                    <p>Example progress: 45%</p>
                  </div>
                </div>

                <div className="mini-project-card">
                  <div className="mini-project-icon health">
                    <FaLeaf />
                  </div>

                  <div>
                    <span>HEALTH</span>
                    <h5>Health Awareness</h5>
                    <p>Example progress: 62%</p>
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