// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vite-plus/test";
import { AnimatedHeight } from "./AnimatedHeight";

describe("AnimatedHeight", () => {
  it("renders children inside a height wrapper", () => {
    const ro = vi.fn<(...args: any[]) => any>();
    class MockResizeObserver {
      observe = ro;
      disconnect = vi.fn<(...args: any[]) => any>();
    }
    vi.stubGlobal("ResizeObserver", MockResizeObserver);

    const { container } = render(
      <AnimatedHeight>
        <p>Panel content</p>
      </AnimatedHeight>,
    );

    expect(screen.getByText("Panel content")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass("overflow-hidden");
  });
});
