import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { RouterProvider, createMemoryRouter } from "react-router-dom";

import { appRoutes } from "@/app/routes";

describe("route accessibility", () => {
  function seedCompletedOnboarding() {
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
  }

  it("has no detectable accessibility violations on the landing page", async () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/"],
    });

    const { container } = render(<RouterProvider router={router} />);

    await screen.findByRole("heading", {
      name: /move faster on linkedin without applying blindly/i,
    });

    const results = await axe(container);

    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on the login page", async () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/login?redirect=%2Fdashboard"],
    });

    const { container } = render(<RouterProvider router={router} />);

    await screen.findByRole("heading", { name: /welcome back/i });

    const results = await axe(container);

    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on the onboarding import step", async () => {
    window.localStorage.setItem("openapply.preview-session", "true");

    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/onboarding/import"],
    });

    const { container } = render(<RouterProvider router={router} />);

    await screen.findByRole("heading", {
      name: /choose how to start your profile foundation/i,
    });

    const results = await axe(container);

    expect(results.violations).toHaveLength(0);
  });

  it("has no detectable accessibility violations on the dashboard", async () => {
    window.localStorage.setItem("openapply.preview-session", "true");
    seedCompletedOnboarding();

    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/dashboard"],
    });

    const { container } = render(<RouterProvider router={router} />);

    await screen.findByRole("heading", {
      name: /every future saved job should land here with context, not clutter/i,
    });

    const results = await axe(container);

    expect(results.violations).toHaveLength(0);
  });
});
