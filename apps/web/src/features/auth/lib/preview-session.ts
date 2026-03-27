const PREVIEW_SESSION_KEY = "openapply.preview-session";

function hasPreviewSession() {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return window.localStorage.getItem(PREVIEW_SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

function enablePreviewSession() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(PREVIEW_SESSION_KEY, "true");
}

function clearPreviewSession() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(PREVIEW_SESSION_KEY);
}

function getSafeRedirectPath(redirect: string | null | undefined) {
  if (!redirect || !redirect.startsWith("/") || redirect.startsWith("//")) {
    return "/dashboard";
  }

  return redirect;
}

export {
  PREVIEW_SESSION_KEY,
  clearPreviewSession,
  enablePreviewSession,
  getSafeRedirectPath,
  hasPreviewSession,
};
