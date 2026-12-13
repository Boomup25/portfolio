import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import { mountGlass } from "./components/sections/glass";

jest.mock("./components/sections/glass", () => ({ mountGlass: jest.fn() }));

afterEach(() => {
  jest.resetAllMocks();
});

test("all section links have destinations and work without a graphics context", () => {
  const { container } = render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Colin Harrison/);
  expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main-content");
  expect(screen.getByRole("link", { name: "Explore work" })).toHaveAttribute("href", "#work");
  expect(screen.getByRole("link", { name: "Get in touch" })).toHaveAttribute("href", "#contact");
  expect(screen.queryByRole("button", { name: /animation/i })).toBeNull();
  expect(screen.getByRole("heading", { name: /project or role/i })).toBeInTheDocument();
  for (const anchor of container.querySelectorAll('a[href^="#"]')) {
    expect(container.querySelectorAll(anchor.hash)).toHaveLength(1);
  }
});

test("the menu closes on Escape, destination selection, and an outside press", () => {
  render(<App />);
  const toggle = screen.getByRole("button", { name: "Open navigation menu" });
  const nav = within(screen.getByRole("navigation", { name: "Primary navigation" }));
  const work = nav.getByRole("link", { name: "Work" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  work.focus();
  fireEvent.keyDown(work, { key: "Escape" });
  expect(toggle).toHaveFocus();
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  fireEvent.click(work);
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  fireEvent.pointerDown(screen.getByRole("main"));
  expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("the published DayBook app and direct contact options remain available", () => {
  render(<App />);
  const app = screen.getByRole("link", { name: "DayBook" });
  expect(app).toHaveAttribute("href", "https://daybook-production-f10a.up.railway.app/");
  expect(app).toHaveAttribute("rel", expect.stringContaining("noopener"));
  expect(within(app).getByRole("img")).toHaveAttribute("src", expect.stringMatching(/daybook-preview.png$/));
  expect(screen.getByRole("link", { name: "Email Colin" })).toHaveAttribute(
    "href", "mailto:colin@harrisonsoftwarellc.com?subject=Software%20project%20inquiry"
  );
});

test("the agentic coding skills include Codex and Claude", () => {
  render(<App />);
  const skills = screen.getByRole("region", { name: "Technical skills" });
  const row = within(skills).getByText("Agentic coding").parentElement;
  expect(within(row).getByRole("definition")).toHaveTextContent(/Codex, Claude, MCP/);
});

describe("project previews", () => {
  beforeEach(() => {
    // jsdom does not implement the native dialog methods.
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () {
      this.open = false;
      this.dispatchEvent(new Event("close"));
    };
  });
  afterEach(() => {
    delete HTMLDialogElement.prototype.showModal;
    delete HTMLDialogElement.prototype.close;
  });

  test("Command Center discloses sample data and keeps the private dashboard unlinked", () => {
    render(<App />);
    const trigger = screen.getByRole("button", { name: "Preview Agent Command Center" });
    const card = within(trigger.closest("article"));
    expect(card.getByText(/screenshot uses sample data/i)).toBeVisible();
    expect(card.queryByRole("link")).toBeNull();

    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Agent Command Center" });
    expect(dialog).toHaveAccessibleDescription(/screenshot uses sample data/i);
    expect(within(dialog).queryByRole("link")).toBeNull();
  });

  test.each([
    ["Atelier for Artists", "atelier"],
    ["Jetski Maintenance Tracker", "jetski"],
    ["Jarvis Personal Assistant", "jarvis"],
    ["Agent Command Center", "command-center"],
  ])("%s opens its local image and returns focus on close", (title, id) => {
    render(<App />);
    const trigger = screen.getByRole("button", { name: "Preview " + title });
    expect(trigger.closest("a")).toBeNull();
    trigger.focus();
    fireEvent.click(trigger);
    const preview = within(screen.getByRole("dialog", { name: title }));
    expect(preview.getByRole("img")).toHaveAttribute("src", "/" + id + "-preview.png");
    fireEvent.click(preview.getByRole("button", { name: "Zoom in" }));
    fireEvent.click(preview.getByRole("button", { name: "Zoom out" }));
    fireEvent.click(preview.getByRole("button", { name: "Close preview" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toHaveFocus();
  });
});

test("reduced motion starts still, allows explicit playback, and releases resources", () => {
  const original = window.matchMedia;
  const play = jest.fn(), dispose = jest.fn();
  mountGlass.mockReturnValue({ play, dispose });
  window.matchMedia = () => ({ matches: true });
  try {
    const { unmount } = render(<App />);
    expect(play).not.toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Play animation" }));
    expect(play).toHaveBeenLastCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Pause animation" }));
    expect(play).toHaveBeenLastCalledWith(false);
    unmount();
    expect(dispose).toHaveBeenCalledTimes(1);
  } finally {
    window.matchMedia = original;
  }
});

test("a manual pause survives graphics context loss and recovery", () => {
  const original = { play: jest.fn(), dispose: jest.fn() };
  const restored = { play: jest.fn(), dispose: jest.fn() };
  mountGlass.mockReturnValueOnce(original).mockReturnValueOnce(restored);
  const { container } = render(<App />);
  const canvas = container.querySelector("canvas");
  fireEvent.click(screen.getByRole("button", { name: "Pause animation" }));
  fireEvent(canvas, new Event("webglcontextlost", { cancelable: true }));
  expect(original.dispose).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("button", { name: /animation/i })).toBeNull();
  fireEvent(canvas, new Event("webglcontextrestored"));
  expect(restored.play).toHaveBeenLastCalledWith(false);
  expect(restored.play).not.toHaveBeenCalledWith(true);
  fireEvent.click(screen.getByRole("button", { name: "Play animation" }));
  expect(restored.play).toHaveBeenLastCalledWith(true);
});

test("the Harrison logo starts first and switching artwork keeps a manual pause", () => {
  const first = { play: jest.fn(), dispose: jest.fn() };
  const second = { play: jest.fn(), dispose: jest.fn() };
  const third = { play: jest.fn(), dispose: jest.fn() };
  mountGlass.mockReturnValueOnce(first).mockReturnValueOnce(second).mockReturnValueOnce(third);
  const { container, unmount } = render(<App />);
  const canvas = container.querySelector("canvas");
  const h = screen.getByRole("button", { name: "Harrison Software H" });
  const c = screen.getByRole("button", { name: "Colin’s C" });
  expect(h).toHaveAttribute("aria-pressed", "true");
  expect(mountGlass).toHaveBeenCalledWith(canvas, "H");
  fireEvent.click(screen.getByRole("button", { name: "Pause animation" }));
  fireEvent.click(c);
  expect(first.dispose).toHaveBeenCalledTimes(1);
  expect(c).toHaveAttribute("aria-pressed", "true");
  expect(mountGlass).toHaveBeenLastCalledWith(canvas, "C");
  expect(second.play).toHaveBeenLastCalledWith(false);
  fireEvent.click(screen.getByRole("button", { name: "Play animation" }));
  fireEvent.click(h);
  expect(second.dispose).toHaveBeenCalledTimes(1);
  expect(third.play).toHaveBeenLastCalledWith(true);
  expect(screen.getByRole("link", { name: "AI workflow" })).toHaveAttribute("href", "#engineering");
  expect(document.getElementById("work").nextElementSibling.id).toBe("engineering");
  unmount();
  expect(third.dispose).toHaveBeenCalledTimes(1);
});
