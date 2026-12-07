const BASE_URL = "http://localhost:8080/api";

let authorization = null;

// SET LOGIN CREDENTIALS

export function setApiCredentials(email, password) {

  const bytes = new TextEncoder().encode(
    `${email}:${password}`
  );

  authorization = "Basic " + btoa(
    Array.from(bytes, byte =>
      String.fromCharCode(byte)
    ).join("")
  );
}

// CLEAR LOGIN CREDENTIALS

export function clearApiCredentials() {

  authorization = null;
}

// API REQUEST

export async function apiRequest(endpoint, options = {}) {

  const response = await fetch(
    `${BASE_URL}${endpoint}`,
    {
      ...options,

      headers: {

        "Content-Type": "application/json",

        ...(authorization
          ? { Authorization: authorization }
          : {}),

        ...options.headers
      }
    }
  );

  const text = await response.text();

  let data;

  try {

    data = JSON.parse(text);

  } catch {

    data = text;

  }

  if (!response.ok) {

    throw new Error(
      data?.message ||
      data?.detail ||
      (response.status === 401
        ? "Please login again"
        : "Request failed: " + response.status)
    );

  }

  return data;
}