import { render, screen } from "@testing-library/react";
import { LoginPanel } from "@/components/auth/login-panel";

describe("LoginPanel", () => {
  it("shows the GitHub sign-in button", () => {
    render(<LoginPanel isSupabaseConfigured={false} nextPath="/dashboard" />);

    expect(
      screen.getByRole("heading", {
        name: "GitHub 계정으로 스터디에 참여합니다.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "GitHub로 계속하기" }),
    ).toBeDisabled();
  });
});
