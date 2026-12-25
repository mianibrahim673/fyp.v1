const API_URL = import.meta.env.VITE_API_URL;

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// Example: api('/courses', { method: 'POST', body: { title } })
export async function api(path, { method = 'GET', body, headers = {}, signal } = {}) {
  if (!API_URL) {
    throw new ApiError('VITE_API_URL is not set. Copy web/.env.example to web/.env.', 0);
  }

  // For file uploads the browser sets the content type itself.
  const isForm = body instanceof FormData;
  const hasJson = body !== undefined && !isForm;

  const response = await fetch(`${API_URL}${path}`, {
    method,
    signal,
    headers: { ...(hasJson && { 'Content-Type': 'application/json' }), ...headers },
    body: hasJson ? JSON.stringify(body) : body,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(data?.message || 'Request failed', response.status);
  }

  return data;
}
