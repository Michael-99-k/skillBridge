const API = `${import.meta.env.VITE_API_URL}/api/v1`;

export const login = async (email, password) => {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login failed");

  localStorage.setItem("user", JSON.stringify(data.user));
  return data.user;
};

export const registerEmployer = async (payload) => {
  const res = await fetch(`${API}/employer/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Registration failed");
  return data;
};

export const registerJobSeeker = async (payload) => {
  const res = await fetch(`${API}/jobseeker/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Registration failed");
  return data;
};

export const logout = () => {
  localStorage.removeItem("user");
};

export const getUser = () => {
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
};

export const getRole = () => {
  const user = getUser();
  return user ? user.role : null;
};

export const isAuthenticated = () => !!getUser();

export const dashboardFor = (role) => {
  if (role === "admin") return "/admin";
  if (role === "employer") return "/employer";
  if (role === "jobseeker" || role === "job-seeker") return "/job-seeker";
  return "/login";
};
