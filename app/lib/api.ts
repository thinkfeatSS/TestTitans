// API utility functions for fetching data

interface FetchOptions extends RequestInit {
  timeout?: number;
}

/**
 * Enhanced fetch with timeout and error handling
 */
export async function fetchWithTimeout(
  url: string,
  options: FetchOptions = {}
): Promise<Response> {
  const { timeout = 10000, ...fetchOptions } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

/**
 * API request wrapper with error handling
 */
export async function apiRequest<T = any>(
  url: string,
  options: FetchOptions = {}
): Promise<{ success: boolean; data?: T; error?: string }> {
  try {
    const response = await fetchWithTimeout(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || `HTTP error! status: ${response.status}`
      };
    }

    return {
      success: true,
      data
    };
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        return { success: false, error: 'Request timeout' };
      }
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Unknown error occurred' };
  }
}

/**
 * GET request helper
 */
export const get = <T = any>(url: string, options?: FetchOptions) =>
  apiRequest<T>(url, { ...options, method: 'GET' });

/**
 * POST request helper
 */
export const post = <T = any>(url: string, body?: any, options?: FetchOptions) =>
  apiRequest<T>(url, {
    ...options,
    method: 'POST',
    body: body ? JSON.stringify(body) : undefined
  });

/**
 * PUT request helper
 */
export const put = <T = any>(url: string, body?: any, options?: FetchOptions) =>
  apiRequest<T>(url, {
    ...options,
    method: 'PUT',
    body: body ? JSON.stringify(body) : undefined
  });

/**
 * DELETE request helper
 */
export const del = <T = any>(url: string, options?: FetchOptions) =>
  apiRequest<T>(url, { ...options, method: 'DELETE' });