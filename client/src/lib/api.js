const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export async function apiRequest(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch (error) {
    throw new Error(
      'Cannot reach the backend server. Start `npm run server` and make sure MongoDB is running.',
    );
  }

  const rawBody = await response.text().catch(() => '');
  let data = {};

  if (rawBody) {
    try {
      data = JSON.parse(rawBody);
    } catch (error) {
      data = { message: rawBody };
    }
  }

  if (!response.ok) {
    throw new Error(
      data.message ||
        `Request failed with status ${response.status} from ${response.url || API_BASE_URL}${path}.`,
    );
  }

  return data;
}
