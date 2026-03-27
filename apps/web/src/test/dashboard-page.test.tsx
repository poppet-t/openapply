import { render, screen } from "@testing-library/react";
import { RouterProvider, createMemoryRouter } from "react-router-dom";

import { appRoutes } from "@/app/routes";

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

describe("dashboard shell", () => {
  it("shows the showcase dashboard state and shell navigation", async () => {
    window.localStorage.setItem("openapply.preview-session", "true");
    seedCompletedOnboarding();

    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/dashboard"],
    });

    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("heading", {
        name: /every future saved job should land here with context, not clutter/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /^jobs$/i })).toHaveAttribute(
      "href",
      "/jobs",
    );

    expect(
      screen.getByRole("link", { name: /openapply dashboard/i }),
    ).toHaveAttribute("href", "/dashboard");

    expect(
      screen.getByText(/onboarding complete/i),
    ).toBeInTheDocument();
  });
});
