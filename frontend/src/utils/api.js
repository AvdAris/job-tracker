const ENV = process.env.VUE_APP_ENV;

const API_BASE_URL =
  ENV === 'prod'
    ? 'https://job-tracker.eu-north-1.elasticbeanstalk.com'
    : 'http://backend:8080';  

export async function apiFetch(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;

  const finalOptions = {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  };

  try {
    const res = await fetch(url, finalOptions);
    const currentPath = window.location.pathname;

    if ((res.status === 401 || res.status === 403) && currentPath !== '/login') {
      console.warn(`Unauthorized (${res.status}) – redirecting to /login`);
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
