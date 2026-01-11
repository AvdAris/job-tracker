export async function apiFetch(path, options = {}) {
  const url = path;

  const token = localStorage.getItem("token");

  const finalOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  };

  try {
    const res = await fetch(url, finalOptions);
    const currentPath = window.location.pathname;

    if ((res.status === 401 || res.status === 403) && currentPath !== '/login') {
      console.warn(`Unauthorized (${res.status}) – redirecting to /login`);

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.location.href = '/login';
      return;
    }

    if (!res.ok) {
      let message = `Request failed with status ${res.status}`;
      let errData = null;

      try {
        errData = await res.json();
        message = errData.error || errData.message || message;
      } catch {}

      const error = new Error(message);
      error.status = res.status;
      error.data = errData;
      throw error;
    }

    const text = await res.text();
    return text ? JSON.parse(text) : null;

  } catch (err) {
    console.error('API fetch error:', err);
    throw err;
  }
}
