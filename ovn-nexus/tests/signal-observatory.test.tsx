// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SignalObservatory } from "@/components/clinical/signal-observatory";

let onIntersection: IntersectionObserverCallback;
let onPreference: () => void;
let reduced = false;

beforeEach(() => {
  reduced = false;
  vi.stubGlobal("matchMedia", vi.fn(() => ({
    get matches() { return reduced; },
    addEventListener: (_event: string, listener: () => void) => { onPreference = listener; },
    removeEventListener: vi.fn(),
  })));
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) { onIntersection = callback; }
    observe() {}
    disconnect() {}
  });
});

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

function intersect(isIntersecting: boolean) {
  act(() => onIntersection([{ isIntersecting } as IntersectionObserverEntry], {} as IntersectionObserver));
}

describe("the homepage scientific illustration", () => {
  it("keeps the selected research tier in sync with the highlighted connection", () => {
    render(<SignalObservatory />);
    fireEvent.click(screen.getByRole("button", { name: /Neural/ }));
    expect(screen.getByText("Animal and cell models")).toBeTruthy();
    expect(screen.getByRole("img").textContent).toContain("neural connection is selected");
    expect(screen.getAllByRole("button").filter(button => button.getAttribute("aria-pressed") === "true")).toHaveLength(1);
    expect(screen.getByText("Research connections, not proven causation.")).toBeTruthy();
  });

  it("stops offscreen and preserves the visitor's pause choice when returning", () => {
    render(<SignalObservatory />);
    const figure = screen.getByRole("figure");
    expect(figure.getAttribute("data-moving")).toBe("false");
    intersect(true);
    expect(figure.getAttribute("data-moving")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Pause diagram animation" }));
    expect(figure.getAttribute("data-moving")).toBe("false");
    intersect(false);
    intersect(true);
    expect(figure.getAttribute("data-moving")).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "Play diagram animation" }));
    expect(figure.getAttribute("data-moving")).toBe("true");
    intersect(false);
    expect(figure.getAttribute("data-moving")).toBe("false");
  });

  it("responds to a changed reduced-motion preference without losing the content", () => {
    render(<SignalObservatory />);
    intersect(true);
    act(() => { reduced = true; onPreference(); });
    expect(screen.getByRole("figure").getAttribute("data-moving")).toBe("false");
    expect(screen.queryByRole("button", { name: "Pause diagram animation" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Metabolic/ }));
    expect(screen.getByText("Systematic review of clinical trials")).toBeTruthy();
  });
});
