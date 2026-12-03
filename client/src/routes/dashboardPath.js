export function getDashboardPath(role) {
  if (role === "recruiter") {
    return "/recruiter/dashboard";
  }

  return "/student/dashboard";
}