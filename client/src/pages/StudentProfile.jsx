import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { useAuth } from "../context/AuthContext";
import {
  getStudentProfile,
  updateStudentProfile,
} from "../services/student-profile.service";

const emptyEducation = {
  institution: "",
  degree: "",
  fieldOfStudy: "",
  graduationYear: "",
  cgpa: "",
};

const emptyExperience = {
  company: "",
  position: "",
  description: "",
  startDate: "",
  endDate: "",
  currentlyWorking: false,
};

const emptyProject = {
  title: "",
  description: "",
  technologies: "",
  projectUrl: "",
  githubUrl: "",
};

const emptyCertification = {
  name: "",
  issuingOrganization: "",
  issueDate: "",
  credentialUrl: "",
};

const emptyPreferences = {
  desiredRole: "",
  jobType: "internship",
  preferredLocations: "",
  workMode: "any",
};

function Section({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-[var(--text)]">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>

      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({ label, value, onChange, type = "text", placeholder }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-[var(--text)]">{label}</span>
      <input
        type={type}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder || ""}
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--primary)]"
      />
    </label>
  );
}

function TextAreaField({ label, value, onChange, placeholder }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-[var(--text)]">{label}</span>
      <textarea
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder || ""}
        rows={3}
        className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition focus:border-[var(--primary)]"
      />
    </label>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-[var(--text)]">{label}</span>
      <select
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function RemoveButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-sm font-medium text-red-500 hover:text-red-600"
    >
      Remove
    </button>
  );
}

export default function StudentProfile() {
  const { accessToken, user, updateUser } = useAuth();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [profileImage, setProfileImage] = useState("");

  const [education, setEducation] = useState([]);
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState([]);
  const [projects, setProjects] = useState([]);
  const [socialLinks, setSocialLinks] = useState({
    linkedin: "",
    github: "",
    portfolio: "",
  });

  const [careerPreferences, setCareerPreferences] = useState(emptyPreferences);

  const [certifications, setCertifications] = useState([]);

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await getStudentProfile(accessToken);
        const data = response.profile;

        setPhone(data.phone || "");
        setLocation(data.location || "");
        setProfileImage(data.profileImage || "");
        setEducation(data.education || []);
        setSkills((data.skills || []).join(", "));
        setExperience(data.experience || []);

        setProjects(
          (data.projects || []).map((project) => ({
            ...project,
            technologies: (project.technologies || []).join(", "),
          })),
        );

        setSocialLinks({
          linkedin: data.socialLinks?.linkedin || "",
          github: data.socialLinks?.github || "",
          portfolio: data.socialLinks?.portfolio || "",
        });

        setCareerPreferences({
          ...emptyPreferences,
          ...(data.careerPreferences || {}),
          preferredLocations: (
            data.careerPreferences?.preferredLocations || []
          ).join(", "),
        });

        setCertifications(data.certifications || []);
      } catch (error) {
        toast.error(error.message || "Could not load profile");
      } finally {
        setLoading(false);
      }
    }

    if (accessToken) loadProfile();
  }, [accessToken]);

  function updateItem(setter, items, index, field, value) {
    setter(
      items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    );
  }

  function addItem(setter, items, emptyItem) {
    setter([...items, { ...emptyItem }]);
  }

  function removeItem(setter, items, index) {
    setter(items.filter((_, i) => i !== index));
  }

  async function handleSave(event) {
    event.preventDefault();
    setSaving(true);

    try {
      const response = await updateStudentProfile(accessToken, {
        phone,
        location,
        profileImage,
        skills: skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),

        education: education.map((item) => ({
          ...item,
          graduationYear: item.graduationYear
            ? Number(item.graduationYear)
            : undefined,
          cgpa: item.cgpa ? Number(item.cgpa) : undefined,
        })),

        experience: experience.map((item) => ({
          ...item,
          startDate: item.startDate || undefined,
          endDate: item.currentlyWorking
            ? undefined
            : item.endDate || undefined,
        })),

        projects: projects.map((item) => ({
          ...item,
          technologies: item.technologies
            .split(",")
            .map((technology) => technology.trim())
            .filter(Boolean),
        })),

        socialLinks,

        careerPreferences: {
          ...careerPreferences,
          preferredLocations: careerPreferences.preferredLocations
            .split(",")
            .map((place) => place.trim())
            .filter(Boolean),
        },

        certifications: certifications.map((item) => ({
          ...item,
          issueDate: item.issueDate || undefined,
        })),
      });

      const saved = response.profile;

      setEducation(saved.education || []);
      setExperience(saved.experience || []);

      setProjects(
        (saved.projects || []).map((project) => ({
          ...project,
          technologies: (project.technologies || []).join(", "),
        })),
      );

      setCertifications(saved.certifications || []);

      setCareerPreferences({
        ...emptyPreferences,
        ...(saved.careerPreferences || {}),
        preferredLocations: (
          saved.careerPreferences?.preferredLocations || []
        ).join(", "),
      });

      if (saved.user?.name) {
        updateUser?.({ ...user, name: saved.user.name });
      }

      toast.success("Profile saved successfully!");
    } catch (error) {
      toast.error(error.message || "Could not save profile");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="p-6 text-sm text-[var(--text-secondary)]">
        Loading your profile...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-8">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text)]">
          Student Profile
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Build your profile to improve your resume and job matches.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Section title="Basic Information" description="Your personal details.">
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Full Name"
              value={name}
              onChange={setName}
              placeholder="Your full name"
            />
            <Field
              label="Email"
              value={user?.email || ""}
              onChange={() => {}}
              placeholder="Email"
            />
            <Field
              label="Phone"
              value={phone}
              onChange={setPhone}
              placeholder="Phone number"
            />
            <Field
              label="Location"
              value={location}
              onChange={setLocation}
              placeholder="City, country"
            />
          </div>
          <Field
            label="Profile Image URL"
            value={profileImage}
            onChange={setProfileImage}
            placeholder="https://..."
          />
        </Section>

        <Section
          title="Education"
          description="Add your academic qualifications."
        >
          {education.map((item, index) => (
            <div
              key={index}
              className="space-y-4 rounded-xl border border-[var(--border)] p-4"
            >
              <div className="flex justify-end">
                <RemoveButton
                  onClick={() => removeItem(setEducation, education, index)}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Field
                  label="Institution"
                  value={item.institution}
                  onChange={(value) =>
                    updateItem(
                      setEducation,
                      education,
                      index,
                      "institution",
                      value,
                    )
                  }
                />
                <Field
                  label="Degree"
                  value={item.degree}
                  onChange={(value) =>
                    updateItem(setEducation, education, index, "degree", value)
                  }
                />
                <Field
                  label="Field of Study"
                  value={item.fieldOfStudy}
                  onChange={(value) =>
                    updateItem(
                      setEducation,
                      education,
                      index,
                      "fieldOfStudy",
                      value,
                    )
                  }
                />
                <Field
                  label="Graduation Year"
                  type="number"
                  value={item.graduationYear}
                  onChange={(value) =>
                    updateItem(
                      setEducation,
                      education,
                      index,
                      "graduationYear",
                      value,
                    )
                  }
                />
                <Field
                  label="CGPA"
                  type="number"
                  value={item.cgpa}
                  onChange={(value) =>
                    updateItem(setEducation, education, index, "cgpa", value)
                  }
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() => addItem(setEducation, education, emptyEducation)}
            className="text-sm font-semibold text-[var(--primary)]"
          >
            + Add Education
          </button>
        </Section>

        <Section title="Skills" description="Separate skills with commas.">
          <TextAreaField
            label="Your Skills"
            value={skills}
            onChange={setSkills}
            placeholder="Java, JavaScript, React, Node.js, SQL"
          />
        </Section>

        <Section
          title="Experience"
          description="Internships, jobs, and relevant experience."
        >
          {experience.map((item, index) => (
            <div
              key={index}
              className="space-y-4 rounded-xl border border-[var(--border)] p-4"
            >
              <div className="flex justify-end">
                <RemoveButton
                  onClick={() => removeItem(setExperience, experience, index)}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Field
                  label="Company"
                  value={item.company}
                  onChange={(value) =>
                    updateItem(
                      setExperience,
                      experience,
                      index,
                      "company",
                      value,
                    )
                  }
                />
                <Field
                  label="Position"
                  value={item.position}
                  onChange={(value) =>
                    updateItem(
                      setExperience,
                      experience,
                      index,
                      "position",
                      value,
                    )
                  }
                />
                <Field
                  label="Start Date"
                  type="date"
                  value={item.startDate?.slice(0, 10)}
                  onChange={(value) =>
                    updateItem(
                      setExperience,
                      experience,
                      index,
                      "startDate",
                      value,
                    )
                  }
                />
                <Field
                  label="End Date"
                  type="date"
                  value={item.endDate?.slice(0, 10)}
                  onChange={(value) =>
                    updateItem(
                      setExperience,
                      experience,
                      index,
                      "endDate",
                      value,
                    )
                  }
                />
              </div>

              <label className="flex items-center gap-2 text-sm text-[var(--text)]">
                <input
                  type="checkbox"
                  checked={item.currentlyWorking || false}
                  onChange={(event) =>
                    updateItem(
                      setExperience,
                      experience,
                      index,
                      "currentlyWorking",
                      event.target.checked,
                    )
                  }
                />
                I currently work here
              </label>

              <TextAreaField
                label="Description"
                value={item.description}
                onChange={(value) =>
                  updateItem(
                    setExperience,
                    experience,
                    index,
                    "description",
                    value,
                  )
                }
                placeholder="Describe your responsibilities and achievements"
              />
            </div>
          ))}

          <button
            type="button"
            onClick={() => addItem(setExperience, experience, emptyExperience)}
            className="text-sm font-semibold text-[var(--primary)]"
          >
            + Add Experience
          </button>
        </Section>

        <Section title="Projects" description="Showcase projects you've built.">
          {projects.map((item, index) => (
            <div
              key={index}
              className="space-y-4 rounded-xl border border-[var(--border)] p-4"
            >
              <div className="flex justify-end">
                <RemoveButton
                  onClick={() => removeItem(setProjects, projects, index)}
                />
              </div>

              <Field
                label="Project Title"
                value={item.title}
                onChange={(value) =>
                  updateItem(setProjects, projects, index, "title", value)
                }
              />
              <TextAreaField
                label="Description"
                value={item.description}
                onChange={(value) =>
                  updateItem(setProjects, projects, index, "description", value)
                }
              />
              <Field
                label="Technologies"
                value={item.technologies}
                onChange={(value) =>
                  updateItem(
                    setProjects,
                    projects,
                    index,
                    "technologies",
                    value,
                  )
                }
                placeholder="React, Node.js, MongoDB"
              />
              <div className="grid gap-4 md:grid-cols-2">
                <Field
                  label="Live Project URL"
                  value={item.projectUrl}
                  onChange={(value) =>
                    updateItem(
                      setProjects,
                      projects,
                      index,
                      "projectUrl",
                      value,
                    )
                  }
                />
                <Field
                  label="GitHub URL"
                  value={item.githubUrl}
                  onChange={(value) =>
                    updateItem(setProjects, projects, index, "githubUrl", value)
                  }
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() => addItem(setProjects, projects, emptyProject)}
            className="text-sm font-semibold text-[var(--primary)]"
          >
            + Add Project
          </button>
        </Section>

        <Section
          title="Social Links"
          description="Help recruiters find your work."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="LinkedIn"
              value={socialLinks.linkedin}
              onChange={(value) =>
                setSocialLinks({ ...socialLinks, linkedin: value })
              }
              placeholder="https://linkedin.com/in/..."
            />
            <Field
              label="GitHub"
              value={socialLinks.github}
              onChange={(value) =>
                setSocialLinks({ ...socialLinks, github: value })
              }
              placeholder="https://github.com/..."
            />
            <Field
              label="Portfolio"
              value={socialLinks.portfolio}
              onChange={(value) =>
                setSocialLinks({ ...socialLinks, portfolio: value })
              }
              placeholder="https://yourportfolio.com"
            />
          </div>
        </Section>

        <Section
          title="Career Preferences"
          description="Tell us what opportunities you're looking for."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Desired Role"
              value={careerPreferences.desiredRole}
              onChange={(value) =>
                setCareerPreferences({
                  ...careerPreferences,
                  desiredRole: value,
                })
              }
              placeholder="Software Developer"
            />
            <SelectField
              label="Job Type"
              value={careerPreferences.jobType}
              onChange={(value) =>
                setCareerPreferences({
                  ...careerPreferences,
                  jobType: value,
                })
              }
              options={[
                { label: "Internship", value: "internship" },
                { label: "Full-time", value: "full-time" },
                { label: "Part-time", value: "part-time" },
                { label: "Freelance", value: "freelance" },
              ]}
            />
            <SelectField
              label="Work Mode"
              value={careerPreferences.workMode}
              onChange={(value) =>
                setCareerPreferences({
                  ...careerPreferences,
                  workMode: value,
                })
              }
              options={[
                { label: "Any", value: "any" },
                { label: "Remote", value: "remote" },
                { label: "Hybrid", value: "hybrid" },
                { label: "On-site", value: "onsite" },
              ]}
            />
            <Field
              label="Preferred Locations"
              value={careerPreferences.preferredLocations}
              onChange={(value) =>
                setCareerPreferences({
                  ...careerPreferences,
                  preferredLocations: value,
                })
              }
              placeholder="Mumbai, Bangalore, Remote"
            />
          </div>
        </Section>

        <Section
          title="Certifications"
          description="Add courses and certifications you've completed."
        >
          {certifications.map((item, index) => (
            <div
              key={index}
              className="space-y-4 rounded-xl border border-[var(--border)] p-4"
            >
              <div className="flex justify-end">
                <RemoveButton
                  onClick={() =>
                    removeItem(setCertifications, certifications, index)
                  }
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Field
                  label="Certification Name"
                  value={item.name}
                  onChange={(value) =>
                    updateItem(
                      setCertifications,
                      certifications,
                      index,
                      "name",
                      value,
                    )
                  }
                />
                <Field
                  label="Issuing Organization"
                  value={item.issuingOrganization}
                  onChange={(value) =>
                    updateItem(
                      setCertifications,
                      certifications,
                      index,
                      "issuingOrganization",
                      value,
                    )
                  }
                />
                <Field
                  label="Issue Date"
                  type="date"
                  value={item.issueDate?.slice(0, 10)}
                  onChange={(value) =>
                    updateItem(
                      setCertifications,
                      certifications,
                      index,
                      "issueDate",
                      value,
                    )
                  }
                />
                <Field
                  label="Credential URL"
                  value={item.credentialUrl}
                  onChange={(value) =>
                    updateItem(
                      setCertifications,
                      certifications,
                      index,
                      "credentialUrl",
                      value,
                    )
                  }
                  placeholder="https://..."
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              addItem(setCertifications, certifications, emptyCertification)
            }
            className="text-sm font-semibold text-[var(--primary)]"
          >
            + Add Certification
          </button>
        </Section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}
