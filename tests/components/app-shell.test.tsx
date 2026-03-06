import { render, screen } from "@testing-library/react";
import { AppShell } from "@/components/app-shell";

describe("AppShell", () => {
  it("renders shared layout content", () => {
    render(
      <AppShell>
        <p>shared layout content</p>
      </AppShell>,
    );

    expect(screen.getByText("shared layout content")).toBeInTheDocument();
  });
});
