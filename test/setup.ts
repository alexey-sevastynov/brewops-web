import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import { clearListCache } from "@/shared/lib/redux/request-cache";

vi.mock("@/shared/infra/env/env-functions", () => ({
    getStringEnv: (key: string) => key,
}));

afterEach(() => {
    cleanup();
    localStorage.clear();
    clearListCache();
});
