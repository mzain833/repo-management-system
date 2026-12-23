import React, { useCallback, useEffect, useState } from "react";
import { FaSearch, FaSlidersH, FaTimes } from "react-icons/fa";
import { projects } from "../../services/all";
import ProjectCard from "../../components/ProjectCard";
import Loading from "../../components/Loading";

const initialFilters = { search: "", category: "", location: "", status: "approved", skill: "", sort: "newest" };

export default function Discovery() {
  const [filters, setFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async (nextPage = 1) => {
    setLoading(true);
    setError("");
    try {
      const response = await projects.list({ ...appliedFilters, page: nextPage, limit: 9 });
      setData(response.data);
      setPagination(response.pagination);
      setPage(nextPage);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't load projects right now. Please try again.");
      setData([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  }, [appliedFilters]);

  useEffect(() => { load(1); }, [load]);

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));
  const applyFilters = () => {
    setPage(1);
    const unchanged = Object.keys(initialFilters).every((key) => filters[key] === appliedFilters[key]);
    if (unchanged) load(1);
    else setAppliedFilters({ ...filters });
  };

  const clearFilters = () => {
    setFilters(initialFilters);
    setPage(1);
    const alreadyDefault = Object.keys(initialFilters).every((key) => appliedFilters[key] === initialFilters[key]);
    if (alreadyDefault) load(1);
    else setAppliedFilters({ ...initialFilters });
  };

  return (
    <div className="container section-pad">
      <div className="page-head">
        <div>
          <span className="eyebrow">DISCOVER IMPACT</span>
          <h1>Projects that need your skills</h1>
          <p className="muted">Find a meaningful opportunity, meet your team and turn your skills into community impact.</p>
        </div>
        <span className="discovery-count">{pagination?.total ?? data.length} opportunities</span>
      </div>

      <section className="filter-card" aria-label="Project search and filters">
        <div className="discovery-search-row">
          <label className="discovery-search">
            <span className="visually-hidden">Search projects</span>
            <FaSearch aria-hidden="true" />
            <input
              className="form-control"
              placeholder="Search projects by title or description"
              value={filters.search}
              onChange={(event) => updateFilter("search", event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && applyFilters()}
            />
          </label>
          <button className="btn btn-primary discovery-search-button" type="button" onClick={applyFilters}>
            <FaSearch /> Search projects
          </button>
        </div>
        <div className="discovery-filter-heading"><span><FaSlidersH /> Refine your search</span><button type="button" className="clear-filters" onClick={clearFilters}><FaTimes /> Clear filters</button></div>
        <div className="row g-3">
          <div className="col-sm-6 col-lg-3"><label>Category<select className="form-select" value={filters.category} onChange={(event) => updateFilter("category", event.target.value)}><option value="">All categories</option><option>Education</option><option>Environment</option><option>Health</option><option>Technology</option></select></label></div>
          <div className="col-sm-6 col-lg-3"><label>Location<input className="form-control" placeholder="City or area" value={filters.location} onChange={(event) => updateFilter("location", event.target.value)} onKeyDown={(event) => event.key === "Enter" && applyFilters()} /></label></div>
          <div className="col-sm-6 col-lg-3"><label>Status<select className="form-select" value={filters.status} onChange={(event) => updateFilter("status", event.target.value)}><option value="">All statuses</option><option value="approved">Approved</option><option value="active">Active</option><option value="completed">Completed</option></select></label></div>
          <div className="col-sm-6 col-lg-3"><label>Required skill<input className="form-control" placeholder="e.g. Design, React" value={filters.skill} onChange={(event) => updateFilter("skill", event.target.value)} onKeyDown={(event) => event.key === "Enter" && applyFilters()} /></label></div>
          <div className="col-sm-6 col-lg-3"><label>Sort by<select className="form-select" value={filters.sort} onChange={(event) => updateFilter("sort", event.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="volunteers">Most volunteers</option><option value="deadline">Nearest deadline</option></select></label></div>
          <div className="col-sm-6 col-lg-3 d-flex align-items-end"><button className="btn btn-outline-primary w-100" type="button" onClick={applyFilters}>Apply filters</button></div>
        </div>
        <p className="filter-help">Search, category, location, status, skill and sort are connected to the project API. Date-range filtering is not exposed by the current backend endpoint.</p>
      </section>

      {loading ? <Loading text="Finding projects that match your interests…" /> : error ? (
        <div className="discovery-error"><strong>Projects are unavailable</strong><p>{error}</p><button className="btn btn-outline-primary" onClick={() => load(page)}>Try again</button></div>
      ) : data.length ? (
        <>
          <div className="row g-4">{data.map((project) => <div className="col-md-6 col-xl-4" key={project._id}><ProjectCard p={project} /></div>)}</div>
          {pagination?.pages > 1 && <div className="pagination-bar"><span>Page {pagination.page} of {pagination.pages} · {pagination.total} projects</span><div className="pagination-actions"><button className="btn btn-outline-primary btn-sm" disabled={page <= 1 || loading} onClick={() => load(page - 1)}>Previous</button><button className="btn btn-outline-primary btn-sm" disabled={page >= pagination.pages || loading} onClick={() => load(page + 1)}>Next</button></div></div>}
        </>
      ) : (
        <div className="empty-card discovery-empty"><strong>No projects match these filters yet.</strong><span>Try another location or category, or clear the filters to see all opportunities.</span><button className="btn btn-outline-primary btn-sm" onClick={clearFilters}>Clear filters</button></div>
      )}
    </div>
  );
}
