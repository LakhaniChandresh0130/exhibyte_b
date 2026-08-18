/**
 * Centralized API client wrapper with authentication, envelope parsing,
 * friendly error formatting, and distinct 401/403/404 error handling.
 */

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
    this.isUnauthorized = status === 401;
    this.isForbidden = status === 403;
    this.isNotFound = status === 404;
  }
}

/**
 * Formats structured error payloads (e.g. Joi/Sequelize/Zod validation error maps) into readable strings
 */
export function formatErrorMessage(payload, defaultMessage = 'Request failed') {
  if (!payload) return defaultMessage;
  if (typeof payload === 'string') return payload;

  // If message itself is an object (e.g. { projectId: ["..."], assigneeId: ["..."] })
  if (payload.message) {
    if (typeof payload.message === 'string') return payload.message;
    if (typeof payload.message === 'object') {
      const entries = Object.entries(payload.message).map(([field, err]) => {
        const text = Array.isArray(err) ? err.join(', ') : String(err);
        return `${text}`;
      });
      return entries.join(' • ');
    }
  }

  // If errors field is present
  if (payload.errors) {
    if (Array.isArray(payload.errors)) {
      return payload.errors.map((e) => e.message || String(e)).join(' • ');
    }
    if (typeof payload.errors === 'object') {
      const entries = Object.entries(payload.errors).map(([field, err]) => {
        const text = Array.isArray(err) ? err.join(', ') : typeof err === 'object' ? err.message || JSON.stringify(err) : String(err);
        return `${text}`;
      });
      return entries.join(' • ');
    }
  }

  // If validation errors are inside data
  if (payload.data && typeof payload.data === 'object') {
    const entries = Object.entries(payload.data).map(([field, err]) => {
      const text = Array.isArray(err) ? err.join(', ') : String(err);
      return `${text}`;
    });
    if (entries.length > 0) return entries.join(' • ');
  }

  return defaultMessage;
}

import { MOCK_USERS } from '../types';

// Read base URL from environment
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

/**
 * Execute an HTTP request through the standardized client
 * @param {string} endpoint - Path relative to base URL (e.g. /api/projects/a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a01/tasks)
 * @param {RequestInit} [options] - Fetch options
 */
export async function apiClient(endpoint, options = {}) {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;

  const headers = new Headers(options.headers || {});
  
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  // Attach token if present
  const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  // Attach active simulated user & role headers for backend auth guards
  if (typeof window !== 'undefined') {
    const simRole = localStorage.getItem('simulated_role') || 'owner';
    const currentUser = MOCK_USERS.find((u) => u.role === simRole) || MOCK_USERS[0];

    const userId = localStorage.getItem('user_id') || currentUser?.id;
    const userRole = localStorage.getItem('user_role') || simRole;

    if (userId && !headers.has('x-user-id')) {
      headers.set('x-user-id', userId);
    }
    if (userRole && !headers.has('x-user-role')) {
      headers.set('x-user-role', userRole);
    }
    if (simRole && !headers.has('X-Simulated-Role')) {
      headers.set('X-Simulated-Role', simRole);
    }
    const forceFail = localStorage.getItem('simulated_force_fail');
    if (forceFail === 'true') {
      headers.set('X-Simulate-Failure', 'true');
    }
  }

  let response;
  try {
    response = await fetch(url, {
      credentials: options.credentials || 'include',
      ...options,
      headers,
    });
  } catch (networkErr) {
    throw new ApiError(
      `Network error connecting to ${url}. Make sure the backend is running on port 5001.`,
      0,
      networkErr
    );
  }

  let payload;
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }
  } else {
    payload = await response.text();
  }

  // Check HTTP response status
  if (!response.ok) {
    const message = formatErrorMessage(
      payload,
      `Request failed with status ${response.status}: ${response.statusText}`
    );
    throw new ApiError(message, response.status, payload?.data || payload);
  }

  // Check API envelope success flag if standard envelope is returned
  if (payload && typeof payload === 'object' && 'success' in payload) {
    if (!payload.success) {
      const message = formatErrorMessage(payload, 'Operation failed');
      throw new ApiError(message, response.status || 400, payload.data);
    }
    return payload.data;
  }

  return payload;
}
