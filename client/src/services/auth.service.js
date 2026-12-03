import { apiRequest } from "./api";

export function signup(data) {
  return apiRequest("/auth/signup", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function login(data) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function refreshSession() {
  return apiRequest("/auth/refresh", {
    method: "POST",
  });
}

export function logout(accessToken) {
  return apiRequest("/auth/logout", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}