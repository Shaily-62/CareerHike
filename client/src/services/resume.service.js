
import { authRequest } from "./api";

export function createResume(accessToken, data) {
  return authRequest("/resumes", accessToken, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getMyResumes(accessToken) {
  return authRequest("/resumes", accessToken);
}

export function getResume(accessToken, resumeId) {
  return authRequest(`/resumes/${resumeId}`, accessToken);
}

export function updateResume(accessToken, resumeId, data) {
  return authRequest(`/resumes/${resumeId}`, accessToken, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function deleteResume(accessToken, resumeId) {
  return authRequest(`/resumes/${resumeId}`, accessToken, {
    method: "DELETE",
  });
}
