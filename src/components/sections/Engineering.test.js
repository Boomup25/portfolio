import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Engineering from "./Engineering";

function button(name) {
  return screen.getByRole("button", { name });
}

function advance() {
  userEvent.click(button("Next step"));
}

test("the demo traces a sample task from scope through checks and human approval", () => {
  render(<Engineering />);
  const status = screen.getByRole("status");
  expect(status).toHaveTextContent(/James passes my request to Cody/);
  expect(button("Previous step")).toBeDisabled();

  advance();
  expect(status).toHaveTextContent(/Alex adds .* while Henry builds/);
  advance();
  expect(status).toHaveTextContent(/Commit 1 passed QA.*Marcus/);
  advance();
  expect(status).toHaveTextContent(/Commit 1 passed review.*Edward/);
  advance();
  expect(status).toHaveTextContent(/GitHub CI passes on commit 1.*final approval.*Railway/);

  userEvent.click(button("Restart demo"));
  expect(screen.getByText("Step 1 of 5")).toBeVisible();
  expect(button("Previous step")).toBeDisabled();
});

test("a code change clears QA and review and requires both on the new commit", () => {
  render(<Engineering />);
  advance();
  advance();
  advance();
  userEvent.click(button("Change code"));
  const status = screen.getByRole("status");
  expect(status).toHaveTextContent(/Commit 2 needs fresh checks.*clears both approvals/);
  expect(button("Next step")).toHaveFocus();

  userEvent.keyboard("{Enter}");
  expect(status).toHaveTextContent("Commit 2 passed QA");
  userEvent.keyboard("{Enter}");
  expect(status).toHaveTextContent("Commit 2 passed review");
  userEvent.click(button("Previous step"));
  expect(status).toHaveTextContent("Commit 2 passed QA");
  advance();
  advance();
  expect(status).toHaveTextContent("GitHub CI passes on commit 2");

  userEvent.click(button("Restart demo"));
  advance();
  advance();
  expect(status).toHaveTextContent("Commit 1 passed QA");
});
