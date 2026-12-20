import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
    plugins: [react()],
    resolve: {
        tsconfigPaths: true,
    },
    test: {
        environment: "jsdom",
        env: {
            NODE_ENV: "test",
        },
        setupFiles: ["./test/setup.ts"],
        include: ["src/**/*.spec.{ts,tsx}"],
    },
});
