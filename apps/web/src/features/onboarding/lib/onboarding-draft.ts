type ImportSource = "linkedin" | "resume";
type RemotePreference = "remote" | "hybrid" | "onsite" | "flexible";
type OnboardingStep = "import" | "review" | "preferences";

type ResumeSelection = {
  name: string;
  size: number;
  type: string;
  lastModified: number;
};

type OnboardingDraft = {
  importSource: ImportSource | null;
  resumeFile: ResumeSelection | null;
  profile: {
    fullName: string;
    headline: string;
    location: string;
    skills: string;
  };
  preferences: {
    desiredRoles: string;
    desiredLocations: string;
    remotePreference: RemotePreference | null;
    minSalary: string;
  };
  completedAt: string | null;
  updatedAt: string | null;
};

const ONBOARDING_DRAFT_KEY = "openapply.onboarding-draft";
const MAX_RESUME_SIZE_BYTES = 10 * 1024 * 1024;
const ACCEPTED_RESUME_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;
const ACCEPTED_RESUME_EXTENSIONS = [".pdf", ".docx"];
const onboardingStepOrder: OnboardingStep[] = [
  "import",
  "review",
  "preferences",
];

function createEmptyOnboardingDraft(): OnboardingDraft {
  return {
    importSource: null,
    resumeFile: null,
    profile: {
      fullName: "",
      headline: "",
      location: "",
      skills: "",
    },
    preferences: {
      desiredRoles: "",
      desiredLocations: "",
      remotePreference: null,
      minSalary: "",
    },
    completedAt: null,
    updatedAt: null,
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function sanitizeString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function sanitizeImportSource(value: unknown): ImportSource | null {
  if (value === "linkedin" || value === "resume") {
    return value;
  }

  return null;
}

function sanitizeRemotePreference(value: unknown): RemotePreference | null {
  if (
    value === "remote" ||
    value === "hybrid" ||
    value === "onsite" ||
    value === "flexible"
  ) {
    return value;
  }

  return null;
}

function sanitizeResumeSelection(value: unknown): ResumeSelection | null {
  if (!isObject(value)) {
    return null;
  }

  const name = sanitizeString(value.name);
  const type = sanitizeString(value.type);
  const size = typeof value.size === "number" ? value.size : 0;
  const lastModified =
    typeof value.lastModified === "number" ? value.lastModified : 0;

  if (!name) {
    return null;
  }

  return {
    name,
    size,
    type,
    lastModified,
  };
}

function sanitizeOnboardingDraft(value: unknown): OnboardingDraft {
  const emptyDraft = createEmptyOnboardingDraft();

  if (!isObject(value)) {
    return emptyDraft;
  }

  const profile = isObject(value.profile) ? value.profile : {};
  const preferences = isObject(value.preferences) ? value.preferences : {};

  return {
    importSource: sanitizeImportSource(value.importSource),
    resumeFile: sanitizeResumeSelection(value.resumeFile),
    profile: {
      fullName: sanitizeString(profile.fullName),
      headline: sanitizeString(profile.headline),
      location: sanitizeString(profile.location),
      skills: sanitizeString(profile.skills),
    },
    preferences: {
      desiredRoles: sanitizeString(preferences.desiredRoles),
      desiredLocations: sanitizeString(preferences.desiredLocations),
      remotePreference: sanitizeRemotePreference(preferences.remotePreference),
      minSalary: sanitizeString(preferences.minSalary),
    },
    completedAt:
      typeof value.completedAt === "string" ? value.completedAt : null,
    updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : null,
  };
}

function readOnboardingDraft() {
  if (typeof window === "undefined") {
    return createEmptyOnboardingDraft();
  }

  try {
    const rawValue = window.localStorage.getItem(ONBOARDING_DRAFT_KEY);

    if (!rawValue) {
      return createEmptyOnboardingDraft();
    }

    return sanitizeOnboardingDraft(JSON.parse(rawValue));
  } catch {
    return createEmptyOnboardingDraft();
  }
}

function writeOnboardingDraft(draft: OnboardingDraft) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(ONBOARDING_DRAFT_KEY, JSON.stringify(draft));
  window.dispatchEvent(new Event("openapply:onboarding-draft-updated"));
}

function clearOnboardingDraft() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(ONBOARDING_DRAFT_KEY);
  window.dispatchEvent(new Event("openapply:onboarding-draft-updated"));
}

function hasSelectedImportSource(draft: OnboardingDraft) {
  return draft.importSource !== null;
}

function hasProfileDetails(draft: OnboardingDraft) {
  return (
    draft.profile.fullName.trim().length > 0 &&
    draft.profile.headline.trim().length > 0 &&
    draft.profile.skills.trim().length > 0
  );
}

function hasPreferences(draft: OnboardingDraft) {
  return (
    draft.preferences.desiredRoles.trim().length > 0 &&
    draft.preferences.desiredLocations.trim().length > 0 &&
    draft.preferences.remotePreference !== null
  );
}

function getNextOnboardingStep(draft: OnboardingDraft): OnboardingStep | null {
  if (!hasSelectedImportSource(draft)) {
    return "import";
  }

  if (!hasProfileDetails(draft)) {
    return "review";
  }

  if (!hasPreferences(draft)) {
    return "preferences";
  }

  return null;
}

function isOnboardingComplete(draft: OnboardingDraft) {
  return getNextOnboardingStep(draft) === null;
}

function canAccessOnboardingStep(step: OnboardingStep, draft: OnboardingDraft) {
  const nextStep = getNextOnboardingStep(draft);

  if (!nextStep) {
    return true;
  }

  return onboardingStepOrder.indexOf(step) <= onboardingStepOrder.indexOf(nextStep);
}

function buildOnboardingPath(
  step: OnboardingStep,
  redirect: string | null | undefined,
) {
  if (!redirect || redirect === "/dashboard") {
    return `/onboarding/${step}`;
  }

  return `/onboarding/${step}?redirect=${encodeURIComponent(redirect)}`;
}

function validateResumeFile(file: File) {
  const hasAcceptedExtension = ACCEPTED_RESUME_EXTENSIONS.some((extension) =>
    file.name.toLowerCase().endsWith(extension),
  );
  const hasAcceptedType =
    file.type.length === 0 || ACCEPTED_RESUME_TYPES.includes(file.type as (typeof ACCEPTED_RESUME_TYPES)[number]);

  if (!hasAcceptedExtension || !hasAcceptedType) {
    return "Choose a PDF or DOCX resume.";
  }

  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return "Resume files must be 10 MB or smaller.";
  }

  return null;
}

function getImportSourceLabel(importSource: ImportSource | null) {
  if (importSource === "linkedin") {
    return "LinkedIn primary source";
  }

  if (importSource === "resume") {
    return "Resume-first setup";
  }

  return "Source not selected";
}

function formatFileSize(size: number) {
  if (size >= 1024 * 1024) {
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  }

  return `${Math.max(1, Math.round(size / 1024))} KB`;
}

export {
  ACCEPTED_RESUME_EXTENSIONS,
  MAX_RESUME_SIZE_BYTES,
  ONBOARDING_DRAFT_KEY,
  buildOnboardingPath,
  canAccessOnboardingStep,
  clearOnboardingDraft,
  createEmptyOnboardingDraft,
  formatFileSize,
  getImportSourceLabel,
  getNextOnboardingStep,
  hasPreferences,
  hasProfileDetails,
  hasSelectedImportSource,
  isOnboardingComplete,
  onboardingStepOrder,
  readOnboardingDraft,
  validateResumeFile,
  writeOnboardingDraft,
  type ImportSource,
  type OnboardingDraft,
  type OnboardingStep,
  type RemotePreference,
  type ResumeSelection,
};
