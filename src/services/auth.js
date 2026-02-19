import { API_BASE_URL } from '../config/api';

async function handleResponse(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    let message = 'Request failed';
    try {
      const data = text ? JSON.parse(text) : null;
      message = data?.message || message;
    } catch {
      // ignore JSON parse errors
    }
    throw new Error(message);
  }
  return response.json();
}

export async function signUpUser({ fullName, email, password }) {
  const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ fullName, email, password })
  });

  return handleResponse(response);
}

export async function signInUser({ email, password }) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });

  return handleResponse(response);
}

