import { describe, expect, it, vi } from "vitest";

describe("number formatters", () => {
    it("reuses a single Intl.NumberFormat per decimals value", async () => {
        vi.resetModules();
        const numberFormatSpy = vi.spyOn(Intl, "NumberFormat");

        const { formatNumber, formatPercent } = await import("@/shared/utils/number");

        formatNumber(1234.5, 2);
        formatNumber(9876.5, 2);
        formatPercent(12.345, 2);
        formatNumber(42);

        expect(numberFormatSpy).toHaveBeenCalledTimes(2);
        numberFormatSpy.mockRestore();
    });

    it("keeps formatting output unchanged", async () => {
        const { formatNumber, formatPercent } = await import("@/shared/utils/number");

        expect(formatNumber(1234.5, 2)).toBe("1\u00a0234,5");
        expect(formatPercent(12.345, 2)).toBe("12,35 %");
    });
});
