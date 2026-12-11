
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const API_URL = `${API_BASE_URL.replace(/\/$/, "")}/api/internships`;

const initialForm = {
  companyName: "",
  role: "",
  location: "",
  applicationDate: new Date().toISOString().split("T")[0],
  status: "Applied",
  interviewDate: "",
  notes: ""
};

const fetchInternships = async () => {
  const response = await axios.get(API_URL);
  return response.data.data || [];
};

function App() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activePage, setActivePage] = useState("Dashboard");

  const refreshInternships = async () => {
    try {
      setInternships(await fetchInternships());
      setLoadError(false);
    } catch (error) {
      console.error("Error fetching internships:", error);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const loadInternships = async () => {
      try {
        const data = await fetchInternships();
        if (!ignore) {
          setInternships(data);
          setLoadError(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("Error fetching internships:", error);
          setLoadError(true);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadInternships();

    return () => {
      ignore = true;
    };
  }, []);

  const handleRetry = async () => {
    setLoading(true);
    await refreshInternships();
  };

  const navigateTo = (page) => {
    setActivePage(page);
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleEdit = (item) => {
    setForm({
      companyName: item.companyName,
      role: item.role,
      location: item.location || "",
      applicationDate: item.applicationDate
        ? new Date(item.applicationDate).toISOString().split("T")[0]
        : "",
      status: item.status,
      interviewDate: item.interviewDate
        ? new Date(item.interviewDate).toISOString().split("T")[0]
        : "",
      notes: item.notes || ""
    });

    setEditingId(item._id);
    setShowForm(true);
    setActivePage("Applications");
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      alert("Internship application deleted successfully!");
      await refreshInternships();
    } catch (error) {
      console.error("Error deleting internship:", error);
      alert("Unable to delete application.");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      const payload = {
        ...form,
        interviewDate: form.interviewDate || null
      };

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, payload);
        alert("Internship application updated successfully!");
      } else {
        await axios.post(API_URL, payload);
        alert("Internship application added successfully!");
      }

      setEditingId(null);
      setForm(initialForm);
      setShowForm(false);

      await refreshInternships();
    } catch (error) {
      console.error("Error saving internship:", error);
      alert(
        error.response?.data?.message ||
        "Unable to save application."
      );
    } finally {
      setSaving(false);
    }
  };

  const filteredInternships = internships.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (item.companyName || "").toLowerCase().includes(search) ||
      (item.role || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: internships.length,
    applied: internships.filter((item) => item.status === "Applied").length,
    interview: internships.filter((item) => item.status === "Interview").length,
    selected: internships.filter((item) => item.status === "Selected").length,
    rejected: internships.filter((item) => item.status === "Rejected").length
  };

  const statusData = [
    {
      label: "Applied",
      count: stats.applied,
      className: "applied-bar"
    },
    {
      label: "Interview",
      count: stats.interview,
      className: "interview-bar"
    },
    {
      label: "Selected",
      count: stats.selected,
      className: "selected-bar"
    },
    {
      label: "Rejected",
      count: stats.rejected,
      className: "rejected-bar"
    }
  ];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2>CampusTrack</h2>
        <p className="sidebar-subtitle">Internship Manager</p>

        <nav>
          <p
            className={activePage === "Dashboard" ? "active" : ""}
            onClick={() => navigateTo("Dashboard")}
          >
            Dashboard
          </p>

          <p
            className={activePage === "Applications" ? "active" : ""}
            onClick={() => navigateTo("Applications")}
          >
            My Applications
          </p>

          <p
            className={activePage === "Settings" ? "active" : ""}
            onClick={() => navigateTo("Settings")}
          >
            Settings
          </p>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>
              {activePage === "Dashboard"
                ? "Dashboard"
                : activePage === "Applications"
                  ? "My Applications"
                  : "Settings"}
            </h1>

            <p>
              {activePage === "Dashboard"
                ? "Track your internship and placement journey."
                : activePage === "Applications"
                  ? "Manage all your internship applications."
                  : "Manage your CampusTrack preferences."}
            </p>
          </div>

          <span className="user-avatar">V</span>
        </header>

        {/* DASHBOARD PAGE */}
        {activePage === "Dashboard" && (
          <>
            <section className="stats-grid">
              <div className="stat-card">
                <p>Total Applications</p>
                <h2>{stats.total}</h2>
              </div>

              <div className="stat-card">
                <p>Applied</p>
                <h2>{stats.applied}</h2>
              </div>

              <div className="stat-card">
                <p>Interviews</p>
                <h2>{stats.interview}</h2>
              </div>

              <div className="stat-card">
                <p>Selected</p>
                <h2>{stats.selected}</h2>
              </div>
            </section>

            {/* APPLICATION STATUS CHART */}
            <section className="chart-section">
              <div className="section-heading">
                <div>
                  <h2>Application Status Breakdown</h2>
                  <p>
                    Overview of your internship application progress.
                  </p>
                </div>
              </div>

              {statusData.map((item) => (
                <div className="chart-row" key={item.label}>
                  <div className="chart-label">
                    <span>{item.label}</span>
                    <strong>{item.count}</strong>
                  </div>

                  <div className="chart-track">
                    <div
                      className={`chart-fill ${item.className}`}
                      style={{
                        width: stats.total
                          ? `${(item.count / stats.total) * 100}%`
                          : "0%"
                      }}
                    />
                  </div>
                </div>
              ))}
            </section>

            {/* RECENT APPLICATIONS */}
            <section className="applications-section">
              <div className="section-heading">
                <div>
                  <h2>Recent Applications</h2>
                  <p>Your latest internship applications.</p>
                </div>

                <button
                  className="add-button"
                  onClick={() => navigateTo("Applications")}
                >
                  View Applications
                </button>
              </div>

              {loading ? (
                <p>Loading applications...</p>
              ) : loadError ? (
                <div role="alert">
                  <p>Unable to load internship applications. Please try again.</p>
                  <button className="add-button" onClick={handleRetry}>
                    Retry
                  </button>
                </div>
              ) : internships.length === 0 ? (
                <p>No applications found. Add your first internship!</p>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Company</th>
                        <th>Role</th>
                        <th>Location</th>
                        <th>Application Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {internships.slice(0, 5).map((item) => (
                        <tr key={item._id}>
                          <td>{item.companyName}</td>
                          <td>{item.role}</td>
                          <td>{item.location || "Not specified"}</td>
                          <td>
                            {new Date(
                              item.applicationDate
                            ).toLocaleDateString()}
                          </td>
                          <td>
                            <span
                              className={`status ${item.status.toLowerCase()}`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}

        {/* APPLICATIONS PAGE */}
        {activePage === "Applications" && (
          <section className="applications-section">
            <div className="section-heading">
              <div>
                <h2>My Internship Applications</h2>
                <p>Manage, search and track your applications.</p>
              </div>

              <button
                className="add-button"
                onClick={() => {
                  if (showForm) {
                    setEditingId(null);
                    setForm(initialForm);
                  } else {
                    setEditingId(null);
                    setForm(initialForm);
                  }

                  setShowForm(!showForm);
                }}
              >
                {showForm ? "Close Form" : "+ Add Internship"}
              </button>
            </div>

            {showForm && (
              <form className="internship-form" onSubmit={handleSubmit}>
                <h3>
                  {editingId ? "Edit Internship" : "Add New Internship"}
                </h3>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Company Name *</label>
                    <input
                      type="text"
                      name="companyName"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Enter company name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Job Role *</label>
                    <input
                      type="text"
                      name="role"
                      value={form.role}
                      onChange={handleChange}
                      placeholder="Enter job role"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="Enter location"
                    />
                  </div>

                  <div className="form-group">
                    <label>Application Date</label>
                    <input
                      type="date"
                      name="applicationDate"
                      value={form.applicationDate}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Status</label>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option value="Applied">Applied</option>
                      <option value="Interview">Interview</option>
                      <option value="Selected">Selected</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Interview Date</label>
                    <input
                      type="date"
                      name="interviewDate"
                      value={form.interviewDate}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Notes</label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="Add additional notes"
                      rows="3"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="add-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Application"
                      : "Save Application"}
                </button>
              </form>
            )}

            <div className="filter-container">
              <input
                type="text"
                placeholder="Search company or job role..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>

              <button
                className="reset-button"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("All");
                }}
              >
                Reset
              </button>
            </div>

            {loading ? (
              <p>Loading applications...</p>
            ) : loadError ? (
              <div role="alert">
                <p>Unable to load internship applications. Please try again.</p>
                <button className="add-button" onClick={handleRetry}>
                  Retry
                </button>
              </div>
            ) : filteredInternships.length === 0 ? (
              <p>
                {searchTerm || statusFilter !== "All"
                  ? "No matching applications found."
                  : "No applications found. Add your first internship!"}
              </p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Role</th>
                      <th>Location</th>
                      <th>Application Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredInternships.map((item) => (
                      <tr key={item._id}>
                        <td>{item.companyName}</td>
                        <td>{item.role}</td>
                        <td>{item.location || "Not specified"}</td>
                        <td>
                          {new Date(
                            item.applicationDate
                          ).toLocaleDateString()}
                        </td>
                        <td>
                          <span
                            className={`status ${item.status.toLowerCase()}`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="edit-button"
                            onClick={() => handleEdit(item)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => handleDelete(item._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* SETTINGS PAGE */}
        {activePage === "Settings" && (
          <section className="applications-section">
            <div className="section-heading">
              <div>
                <h2>Settings</h2>
                <p>CampusTrack application information.</p>
              </div>
            </div>

            <div className="settings-content">
              <h3>Application Details</h3>
              <p><strong>Project:</strong> CampusTrack</p>
              <p><strong>Category:</strong> Internship Manager</p>
              <p><strong>Frontend:</strong> React.js</p>
              <p><strong>Backend:</strong> Node.js and Express.js</p>
              <p><strong>Database:</strong> MongoDB</p>
              <p><strong>Version:</strong> 1.0.0</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
