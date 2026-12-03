import { authRequest } from "./api";

export function getStudentProfile(accessToken) {
  return authRequest("/student-profile/me", accessToken);
}

export function updateStudentProfile(accessToken, data) {
  return authRequest("/student-profile/me", accessToken, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}
