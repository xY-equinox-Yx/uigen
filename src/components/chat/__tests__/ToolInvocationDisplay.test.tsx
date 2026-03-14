import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationDisplay } from "../ToolInvocationDisplay";
import type { ToolInvocation } from "ai";

afterEach(() => {
  cleanup();
});

function makeToolInvocation(overrides: Partial<ToolInvocation> & { args?: Record<string, string> }): ToolInvocation {
  return {
    toolCallId: "test-id",
    toolName: "str_replace_editor",
    state: "result",
    args: {},
    result: "ok",
    ...overrides,
  } as ToolInvocation;
}

test("shows 'Creating <filename>' for create command", () => {
  render(
    <ToolInvocationDisplay
      tool={makeToolInvocation({ args: { command: "create", path: "/App.jsx" } })}
    />
  );
  expect(screen.getByText("Creating App.jsx")).toBeDefined();
});

test("shows 'Editing <filename>' for str_replace command", () => {
  render(
    <ToolInvocationDisplay
      tool={makeToolInvocation({ args: { command: "str_replace", path: "/components/Card.jsx" } })}
    />
  );
  expect(screen.getByText("Editing Card.jsx")).toBeDefined();
});

test("shows 'Editing <filename>' for insert command", () => {
  render(
    <ToolInvocationDisplay
      tool={makeToolInvocation({ args: { command: "insert", path: "/components/Button.jsx" } })}
    />
  );
  expect(screen.getByText("Editing Button.jsx")).toBeDefined();
});

test("shows 'Reading <filename>' for view command", () => {
  render(
    <ToolInvocationDisplay
      tool={makeToolInvocation({ args: { command: "view", path: "/App.jsx" } })}
    />
  );
  expect(screen.getByText("Reading App.jsx")).toBeDefined();
});

test("shows 'Updating <filename>' for unknown command", () => {
  render(
    <ToolInvocationDisplay
      tool={makeToolInvocation({ args: { command: "delete", path: "/App.jsx" } })}
    />
  );
  expect(screen.getByText("Updating App.jsx")).toBeDefined();
});

test("falls back gracefully when path is missing", () => {
  render(
    <ToolInvocationDisplay
      tool={makeToolInvocation({ args: { command: "create" } })}
    />
  );
  expect(screen.getByText("Creating file")).toBeDefined();
});

test("shows tool name for unknown tools", () => {
  render(
    <ToolInvocationDisplay
      tool={makeToolInvocation({ toolName: "some_other_tool", args: {} })}
    />
  );
  expect(screen.getByText("some_other_tool")).toBeDefined();
});

test("shows spinner when not done", () => {
  const { container } = render(
    <ToolInvocationDisplay
      tool={makeToolInvocation({ state: "call", args: { command: "create", path: "/App.jsx" } })}
    />
  );
  expect(container.querySelector(".animate-spin")).toBeDefined();
});

test("shows green dot when done", () => {
  const { container } = render(
    <ToolInvocationDisplay
      tool={makeToolInvocation({ state: "result", args: { command: "create", path: "/App.jsx" } })}
    />
  );
  expect(container.querySelector(".bg-emerald-500")).toBeDefined();
});
