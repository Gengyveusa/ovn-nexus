// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import DentistBrief from "@/app/for-dentists/page";
import TeamGuide from "@/app/for-dentists/guide/page";

vi.mock("next/navigation", () => ({ usePathname: () => window.location.pathname }));
afterEach(() => { cleanup(); window.sessionStorage.clear(); });

describe("clinical resource next steps", () => {
  it("keeps the brief free to read and discloses both letters before signup", () => {
    render(<DentistBrief />);
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("link", { name: /Start with the essentials/ }).getAttribute("href")).toBe("#essentials");
    expect(main.getAllByRole("button", { name: "Copy brief link" })).toHaveLength(2);
    expect(main.getByRole("link", { name: "Read the guide online" }).getAttribute("href")).toBe("/for-dentists/guide");
    expect(main.getByText(/1840 explores oral health in clinical practice on Thursdays/).textContent).toContain("The Practice Ledger covers AI and the economics of dentistry on Sundays.");
    expect(main.getByText(/one signup brings both/)).toBeTruthy();
    const signup = new URL(main.getByRole("link", { name: /Subscribe to the letters/ }).getAttribute("href")!);
    expect(signup.origin).toBe("https://letters.ovnnexus.com");
    expect(signup.hash).toBe("#/portal/signup");
    const preferences = new URL(main.getByRole("link", { name: "Choose just one" }).getAttribute("href")!);
    expect(preferences.origin + preferences.pathname).toBe("https://letters.ovnnexus.com/newsletters/");
  });

  it("adds guide sharing alongside the existing free PDF and return link", () => {
    render(<TeamGuide />);
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("button", { name: "Copy guide link" })).toBeTruthy();
    expect(main.getByRole("link", { name: "Download the one-page PDF" }).hasAttribute("download")).toBe(true);
    expect(main.getByRole("link", { name: "Back to the clinical brief" }).getAttribute("href")).toBe("/for-dentists");
  });
});
