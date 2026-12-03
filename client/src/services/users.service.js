import { authRequest } from "./api";

export function getMyProfile(accessToken) {
  return authRequest("/users/me", accessToken);
}

export function updateMyProfile(accessToken, data) {
  return authRequest("/users/me", accessToken, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}