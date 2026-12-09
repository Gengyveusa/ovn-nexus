// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { EvidenceExplorer } from "@/components/clinical/evidence-explorer";
import { ShareBrief } from "@/components/clinical/share-brief";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("a clinician exploring and sharing the brief", () => {
  it("keeps the finding, limitation, and source together when changing pathways", () => {
    render(<EvidenceExplorer />);
    expect(screen.getByRole("button", { name: /Vascular/ }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: /Metabolic/ }));
    expect(screen.getByText(/0.43 percentage points/)).toBeTruthy();
    expect(screen.getByText(/not a guaranteed result/)).toBeTruthy();
    expect(screen.getByRole("link", { name: /Cochrane/ }).getAttribute("href")).toBe("https://doi.org/10.1002/14651858.CD004714.pub4");
    fireEvent.click(screen.getByRole("button", { name: /Neural/ }));
    expect(screen.getByText(/Mouse and cell findings do not demonstrate/)).toBeTruthy();
    expect(screen.queryByText(/0.43 percentage points/)).toBeNull();
    expect(screen.getByRole("link", { name: /Experimental study/ }).getAttribute("href")).toBe("https://doi.org/10.3389/fcimb.2022.925435");
    expect(screen.getAllByRole("button").filter(button => button.getAttribute("aria-pressed") === "true")).toHaveLength(1);
  });

  it("lets keyboard users move between pathways without leaving the controls", () => {
    render(<EvidenceExplorer />);
    const vascular = screen.getByRole("button", { name: /Vascular/ });
    const metabolic = screen.getByRole("button", { name: /Metabolic/ });
    const neural = screen.getByRole("button", { name: /Neural/ });

    vascular.focus();
    fireEvent.keyDown(vascular, { key: "ArrowRight" });
    expect(document.activeElement).toBe(metabolic);
    expect(metabolic.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("region", { name: /A measurable effect/ }).getAttribute("aria-live")).toBe("polite");

    fireEvent.keyDown(metabolic, { key: "End" });
    expect(document.activeElement).toBe(neural);
    expect(screen.getByRole("region", { name: /An intriguing mechanism/ })).toBeTruthy();

    fireEvent.keyDown(neural, { key: "ArrowRight" });
    expect(document.activeElement).toBe(vascular);
    fireEvent.keyDown(vascular, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(neural);
    fireEvent.keyDown(neural, { key: "Home" });
    expect(document.activeElement).toBe(vascular);
    expect(vascular.getAttribute("aria-pressed")).toBe("true");
  });

  it("keeps controls connected to their own evidence when more than one explorer is present", () => {
    render(<><EvidenceExplorer /><EvidenceExplorer /></>);
    const [first, second] = screen.getAllByRole("group", { name: "Explore the evidence" });
    const firstNeural = within(first).getByRole("button", { name: /Neural/ });
    const secondVascular = within(second).getByRole("button", { name: /Vascular/ });
    const firstDetail = firstNeural.getAttribute("aria-controls")!;
    const secondDetail = secondVascular.getAttribute("aria-controls")!;

    expect(firstDetail).not.toBe(secondDetail);
    fireEvent.click(firstNeural);
    expect(document.getElementById(firstDetail)?.textContent).toContain("Mouse and cell findings");
    expect(document.getElementById(secondDetail)?.textContent).toContain("Endothelial function is an intermediate measure");
    expect(secondVascular.getAttribute("aria-pressed")).toBe("true");
  });

  it("copies the public canonical link, not the preview URL", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<ShareBrief />);
    fireEvent.click(screen.getByRole("button", { name: /Copy brief link/ }));
    await waitFor(() => expect(screen.getByRole("button", { name: /Link copied/ })).toBeTruthy());
    expect(writeText).toHaveBeenCalledWith("https://www.ovnnexus.com/for-dentists");
  });

  it("provides a selectable link when clipboard permission is unavailable", async () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } });
    render(<ShareBrief />);
    fireEvent.click(screen.getByRole("button", { name: /Copy brief link/ }));
    const input = await screen.findByRole("textbox", { name: /Copy this link/ });
    expect((input as HTMLInputElement).value).toBe("https://www.ovnnexus.com/for-dentists");
    expect(screen.queryByRole("button", { name: /Link copied/ })).toBeNull();
  });
});
