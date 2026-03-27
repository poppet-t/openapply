import { render, screen } from "@testing-library/react";
import { RouterProvider, createMemoryRouter } from "react-router-dom";

import { appRoutes } from "@/app/routes";

describe("landing page", () => {
  it("renders the hero copy and reviewer entry CTAs", async () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/"],
    });

    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("heading", {
        name: /move faster on linkedin without applying blindly/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /start the workspace/i }),
    ).toHaveAttribute("href", "/signup");

    expect(
      screen.getByRole("link", { name: /preview the workspace/i }),
    ).toHaveAttribute("href", "/login?redirect=%2Fdashboard");

    expect(
      screen.getByRole("link", { name: /preview workspace/i }),
    ).toHaveAttribute("href", "/login?redirect=%2Fdashboard");
  });
});
