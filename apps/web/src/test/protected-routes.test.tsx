import { fireEvent, render, screen } from "@testing-library/react";
import {
  MemoryRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import { OnboardingCompletionGuard } from "@/app/guards/onboarding-completion-guard";
import { PreviewSessionGuard } from "@/app/guards/preview-session-guard";
import LoginPage from "@/features/auth/pages/login-page";

function LoginProbe() {
  const location = useLocation();

  return (
    <div>
      <h1>Login</h1>
      <p>{location.search}</p>
    </div>
  );
}

describe("protected routes", () => {
  it("redirects unauthenticated users to login", async () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route element={<PreviewSessionGuard />}>
            <Route path="/dashboard" element={<h1>Dashboard</h1>} />
          </Route>
          <Route path="/login" element={<LoginProbe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByRole("heading", { name: /login/i })).toBeInTheDocument();
    expect(screen.getByText("?redirect=%2Fdashboard")).toBeInTheDocument();
  });

  it("opens the protected workspace after preview access", async () => {
    render(
      <MemoryRouter initialEntries={["/login?redirect=%2Fonboarding%2Fimport"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/onboarding/import" element={<h1>Import step</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.click(
      await screen.findByRole("button", { name: /enter workspace preview/i }),
    );

    expect(
      await screen.findByRole("heading", { name: /import step/i }),
    ).toBeInTheDocument();
    expect(window.localStorage.getItem("openapply.preview-session")).toBe(
      "true",
    );
  });

  it("redirects incomplete preview sessions into onboarding", async () => {
    window.localStorage.setItem("openapply.preview-session", "true");

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route element={<PreviewSessionGuard />}>
            <Route element={<OnboardingCompletionGuard />}>
              <Route path="/dashboard" element={<h1>Dashboard</h1>} />
            </Route>
            <Route path="/onboarding/import" element={<h1>Import step</h1>} />
          </Route>
          <Route path="/login" element={<LoginProbe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: /import step/i }),
    ).toBeInTheDocument();
  });

  it("allows dashboard access after onboarding completion", async () => {
    window.localStorage.setItem("openapply.preview-session", "true");
    window.localStorage.setItem(
      "openapply.onboarding-draft",
      JSON.stringify({
        importSource: "linkedin",
        resumeFile: null,
        profile: {
          fullName: "Jane Doe",
          headline: "Senior product designer",
          location: "Singapore",
          skills: "Figma, UX research",
        },
        preferences: {
          desiredRoles: "Senior product designer",
          desiredLocations: "Singapore, remote",
          remotePreference: "remote",
          minSalary: "",
        },
        completedAt: "2026-03-27T00:00:00.000Z",
        updatedAt: "2026-03-27T00:00:00.000Z",
      }),
    );

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route element={<PreviewSessionGuard />}>
            <Route element={<OnboardingCompletionGuard />}>
              <Route path="/dashboard" element={<h1>Dashboard</h1>} />
            </Route>
            <Route path="/onboarding/import" element={<h1>Import step</h1>} />
          </Route>
          <Route path="/login" element={<LoginProbe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: /dashboard/i }),
    ).toBeInTheDocument();
  });
});
