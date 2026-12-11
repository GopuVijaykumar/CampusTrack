
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/internships";

const initialForm = {
  companyName: "",
  role: "",
  location: "",
  applicationDate: new Date().toISOString().split("T")[0],
  status: "Applied",
  interviewDate: "",
  notes: ""
};

function App() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch all internship applications
  const fetchInternships = async () => {
    try {
      const response = await axios.get(API_URL);
      setInternships(response.data.data);
    } catch (error) {
      console.error("Error fetching internships:", error);
      alert("Unable to load internship applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  // Handle form input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Edit an internship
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
  };

  // Delete an internship
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      alert("Internship application deleted successfully!");
      await fetchInternships();
    } catch (error) {
      console.error("Error deleting internship:", error);
      alert("Unable to delete application.");
    }
  };

  // Add or update an internship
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
      await fetchInternships();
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

  // Search and status filtering
  const filteredInternships = internships.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (item.companyName || "").toLowerCase().includes(search) ||
      (item.role || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Dashboard statistics
  const stats = {
    total: internships.length,
    applied: internships.filter(
      (item) => item.status === "Applied"
    ).length,
    interview: internships.filter(
      (item) => item.status === "Interview"
    ).length,
    selected: internships.filter(
      (item) => item.status === "Selected"
    ).length
  };

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>CampusTrack</h2>
        <p className="sidebar-subtitle">Internship Manager</p>

        <nav>
          <p className="active">Dashboard</p>
          <p>My Applications</p>
          <p>Settings</p>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Track your internship and placement journey.</p>
          </div>

          <span className="user-avatar">V</span>
        </header>

        {/* Dashboard Statistics */}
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

        {/* Applications Section */}
        <section className="applications-section">

          <div className="section-heading">
            <div>
              <h2>Recent Applications</h2>
              <p>Your latest internship applications.</p>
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

          {/* Add / Edit Form */}
          {showForm && (
            <form
              className="internship-form"
              onSubmit={handleSubmit}
            >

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

          {/* Search and Filter */}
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

          {/* Applications Table */}
          {loading ? (
            <p>Loading applications...</p>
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
      </main>
    </div>
  );
}

export default App;
