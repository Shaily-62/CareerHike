
import { useEffect, useState } from "react";
import { FileText, Plus } from "lucide-react";
import { toast } from "react-toastify";

import { useAuth } from "../context/AuthContext";
import { getMyResumes } from "../services/resume.service";
import Button from "../components/ui/Button";

export default function ResumeList() {
  const { accessToken } = useAuth();

  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadResumes() {
      try {
        const response = await getMyResumes(accessToken);
        setResumes(response.resumes || []);
      } catch (error) {
        toast.error(error.message || "Unable to load resumes");
      } finally {
        setIsLoading(false);
      }
    }

    if (accessToken) loadResumes();
  }, [accessToken]);

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text)]">
            My Resumes
          </h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            Create and manage your professional resumes.
          </p>
        </div>

        <Button onClick={() => toast.info("Resume Builder is coming next!")}>
          <Plus size={18} />
          Create Resume
        </Button>
      </div>

      {isLoading ? (
        <p className="text-[var(--text-secondary)]">Loading resumes...</p>
      ) : resumes.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <FileText size={40} className="mx-auto text-[var(--primary)]" />
          <h2 className="mt-4 text-xl font-semibold text-[var(--text)]">
            No resumes yet
          </h2>
          <p className="mt-2 text-[var(--text-secondary)]">
            Your resumes will appear here once you create one.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {resumes.map((resume) => (
            <div
              key={resume._id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="flex items-center gap-3">
                <FileText className="text-[var(--primary)]" />
                <div>
                  <h2 className="font-semibold text-[var(--text)]">
                    {resume.title}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Updated{" "}
                    {new Date(resume.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
