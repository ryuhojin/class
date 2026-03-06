import { render, screen } from "@testing-library/react";
import HomePage from "@/app/(marketing)/page";

describe("MarketingHomePage", () => {
  it("renders the hero and next steps", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: "GitHub로 쓰고, 스터디에서 같이 본다." }),
    ).toBeInTheDocument();
    expect(screen.getByText("MVP 구조 보기")).toBeInTheDocument();
    expect(
      screen.getByText("Supabase Auth와 기본 스키마를 연결합니다."),
    ).toBeInTheDocument();
  });
});
