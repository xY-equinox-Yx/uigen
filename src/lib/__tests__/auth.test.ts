import { test, expect, vi, afterEach, beforeEach } from "vitest";

vi.mock("server-only", () => ({}));

const mockCookieStore = {
  set: vi.fn(),
  get: vi.fn(),
  delete: vi.fn(),
};

vi.mock("next/headers", () => ({
  cookies: vi.fn(() => mockCookieStore),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  vi.clearAllMocks();
});

test("createSession sets a cookie with the correct options", async () => {
  const { createSession } = await import("@/lib/auth");

  await createSession("user-123", "test@example.com");

  expect(mockCookieStore.set).toHaveBeenCalledTimes(1);

  const [cookieName, _token, options] = mockCookieStore.set.mock.calls[0];
  expect(cookieName).toBe("auth-token");
  expect(options.httpOnly).toBe(true);
  expect(options.sameSite).toBe("lax");
  expect(options.path).toBe("/");
});

test("createSession sets a token that is a non-empty string", async () => {
  const { createSession } = await import("@/lib/auth");

  await createSession("user-123", "test@example.com");

  const [_name, token] = mockCookieStore.set.mock.calls[0];
  expect(typeof token).toBe("string");
  expect(token.length).toBeGreaterThan(0);
});

test("createSession sets cookie expiry approximately 7 days from now", async () => {
  const { createSession } = await import("@/lib/auth");

  const before = Date.now();
  await createSession("user-123", "test@example.com");
  const after = Date.now();

  const [_name, _token, options] = mockCookieStore.set.mock.calls[0];
  const expires: Date = options.expires;

  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  expect(expires.getTime()).toBeGreaterThanOrEqual(before + sevenDaysMs - 1000);
  expect(expires.getTime()).toBeLessThanOrEqual(after + sevenDaysMs + 1000);
});
