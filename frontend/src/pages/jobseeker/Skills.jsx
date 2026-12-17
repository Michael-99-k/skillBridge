import { useEffect, useState } from "react";
import { MdCode, MdSchool, MdEdit, MdDelete, MdClose } from "react-icons/md";
import toast from "react-hot-toast";

const API = `${import.meta.env.VITE_API_URL}/api/v1/portfolio`;

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const [skillForm, setSkillForm] = useState({ name: "", level: "intermediate" });
  const [projectForm, setProjectForm] = useState({
    title: "", description: "", technologies: "", link: "",
  });

  const [editingSkill, setEditingSkill] = useState(null);   // skill object or null
  const [editingProject, setEditingProject] = useState(null); // project object or null

  const authFetch = (path, options = {}) =>
    fetch(`${API}${path}`, {
      credentials: "include",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options,
    });

  const loadAll = async () => {
    try {
      const [sRes, pRes] = await Promise.all([
        authFetch("/skills"),
        authFetch("/projects"),
      ]);
      const sData = await sRes.json();
      const pData = await pRes.json();
      if (sData.success) setSkills(sData.skills);
      if (pData.success) setProjects(pData.projects);
    } catch {
      toast.error("Failed to load portfolio");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  // ---------- Skills ----------
  const submitSkill = async (e) => {
    e.preventDefault();
    if (!skillForm.name.trim()) return toast.error("Skill name is required");

    const isEdit = !!editingSkill;
    const url = isEdit ? `/skills/${editingSkill._id}` : "/skills";
    const method = isEdit ? "PUT" : "POST";

    const res = await authFetch(url, {
      method,
      body: JSON.stringify(skillForm),
    });
    const data = await res.json();

    if (!res.ok || !data.success) return toast.error(data.message || "Operation failed");

    if (isEdit) {
      setSkills(skills.map((s) => (s._id === data.skill._id ? data.skill : s)));
      toast.success("Skill updated");
    } else {
      setSkills([data.skill, ...skills]);
      toast.success("Skill added");
    }
    setSkillForm({ name: "", level: "intermediate" });
    setEditingSkill(null);
  };

  const editSkill = (skill) => {
    setEditingSkill(skill);
    setSkillForm({ name: skill.name, level: skill.level });
  };

  const cancelSkillEdit = () => {
    setEditingSkill(null);
    setSkillForm({ name: "", level: "intermediate" });
  };

  const removeSkill = async (id) => {
    const res = await authFetch(`/skills/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok || !data.success) return toast.error(data.message || "Delete failed");
    setSkills(skills.filter((s) => s._id !== id));
    toast.success("Skill deleted");
  };

  // ---------- Projects ----------
  const submitProject = async (e) => {
    e.preventDefault();
    if (!projectForm.title.trim() || !projectForm.description.trim())
      return toast.error("Title and description are required");

    const isEdit = !!editingProject;
    const url = isEdit ? `/projects/${editingProject._id}` : "/projects";
    const method = isEdit ? "PUT" : "POST";

    const res = await authFetch(url, {
      method,
      body: JSON.stringify(projectForm),
    });
    const data = await res.json();

    if (!res.ok || !data.success) return toast.error(data.message || "Operation failed");

    if (isEdit) {
      setProjects(projects.map((p) => (p._id === data.project._id ? data.project : p)));
      toast.success("Project updated");
    } else {
      setProjects([data.project, ...projects]);
      toast.success("Project added");
    }
    setProjectForm({ title: "", description: "", technologies: "", link: "" });
    setEditingProject(null);
  };

  const editProject = (project) => {
    setEditingProject(project);
    setProjectForm({
      title: project.title,
      description: project.description,
      technologies: (project.technologies || []).join(", "),
      link: project.link || "",
    });
  };

  const cancelProjectEdit = () => {
    setEditingProject(null);
    setProjectForm({ title: "", description: "", technologies: "", link: "" });
  };

  const removeProject = async (id) => {
    const res = await authFetch(`/projects/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok || !data.success) return toast.error(data.message || "Delete failed");
    setProjects(projects.filter((p) => p._id !== id));
    toast.success("Project deleted");
  };

  if (loading) return <div className="p-3">Loading portfolio...</div>;

  return (
    <div className="p-3">
      <div className="mb-4">
        <h3 className="fw-bold mb-1">My Skills & Projects</h3>
        <p className="text-muted mb-0">
          Showcase your skills and completed projects to potential employers.
        </p>
      </div>

      {/* ---------- Add / Edit Skill ---------- */}
      <div className="border rounded-3 p-3 mb-4">
        <h5 className="fw-semibold mb-3">
          <MdSchool size={22} className="me-2" />
          {editingSkill ? "Edit Skill" : "Add New Skill"}
        </h5>
        <form onSubmit={submitSkill}>
          <div className="mb-3">
            <label className="form-label">Skill Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. React, PHP, UI Design"
              value={skillForm.name}
              onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Level</label>
            <select
              className="form-select"
              value={skillForm.level}
              onChange={(e) => setSkillForm({ ...skillForm, level: e.target.value })}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <button type="submit" className="btn text-white me-2" style={{ backgroundColor: "#3368A0" }}>
            {editingSkill ? "Update Skill" : "Add Skill"}
          </button>
          {editingSkill && (
            <button type="button" className="btn btn-outline-secondary" onClick={cancelSkillEdit}>
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* ---------- Add / Edit Project ---------- */}
      <div className="border rounded-3 p-3 mb-4">
        <h5 className="fw-semibold mb-3">
          <MdCode size={22} className="me-2" />
          {editingProject ? "Edit Project" : "Add New Project"}
        </h5>
        <form onSubmit={submitProject}>
          <div className="mb-3">
            <label className="form-label">Project Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Job Application System"
              value={projectForm.title}
              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Project Description</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Describe your project..."
              value={projectForm.description}
              onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
            ></textarea>
          </div>
          <div className="mb-3">
            <label className="form-label">Technologies Used</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. React, Node.js, MongoDB"
              value={projectForm.technologies}
              onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Project Link (Optional)</label>
            <input
              type="url"
              className="form-control"
              placeholder="https://github.com/username/project"
              value={projectForm.link}
              onChange={(e) => setProjectForm({ ...projectForm, link: e.target.value })}
            />
          </div>
          <button type="submit" className="btn text-white me-2" style={{ backgroundColor: "#3368A0" }}>
            {editingProject ? "Update Project" : "Add Project"}
          </button>
          {editingProject && (
            <button type="button" className="btn btn-outline-secondary" onClick={cancelProjectEdit}>
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* ---------- My Skills list ---------- */}
      <div className="mb-4">
        <h5 className="fw-semibold mb-3">My Skills ({skills.length})</h5>
        {skills.length === 0 ? (
          <div className="border rounded-3 p-3">
            <p className="text-muted mb-0">Your acquired skills will appear here.</p>
          </div>
        ) : (
          <div className="list-group">
            {skills.map((s) => (
              <div key={s._id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>{s.name}</strong>
                  <span className="badge bg-secondary ms-2">{s.level}</span>
                </div>
                <div>
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => editSkill(s)}>
                    <MdEdit />
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeSkill(s._id)}>
                    <MdDelete />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ---------- My Projects list ---------- */}
      <div>
        <h5 className="fw-semibold mb-3">My Projects ({projects.length})</h5>
        {projects.length === 0 ? (
          <div className="border rounded-3 p-3">
            <p className="text-muted mb-0">Your completed projects will appear here.</p>
          </div>
        ) : (
          <div className="row g-3">
            {projects.map((p) => (
              <div key={p._id} className="col-md-6">
                <div className="border rounded-3 p-3 h-100">
                  <div className="d-flex justify-content-between align-items-start">
                    <h6 className="fw-bold mb-1">{p.title}</h6>
                    <div>
                      <button className="btn btn-sm btn-outline-primary me-1" onClick={() => editProject(p)}>
                        <MdEdit />
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => removeProject(p._id)}>
                        <MdDelete />
                      </button>
                    </div>
                  </div>
                  <p className="text-muted small mb-2">{p.description}</p>
                  {p.technologies?.length > 0 && (
                    <div className="mb-2">
                      {p.technologies.map((t, i) => (
                        <span key={i} className="badge bg-light text-dark border me-1">{t}</span>
                      ))}
                    </div>
                  )}
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="small">
                      View project →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Skills;