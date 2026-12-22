import { describe, expect, it, vi } from "vitest";

describe("currency formatters", () => {
    it("reuses a single Intl.NumberFormat per locale and currency", async () => {
        vi.resetModules();
        const numberFormatSpy = vi.spyOn(Intl, "NumberFormat");

        const { formatCurrency, formatExchangeRate, formatUah, formatUsd } = await import(
            "@/shared/utils/currency"
        );

        formatUah(10);
        formatUah(20);
        formatUsd(30);
        formatCurrency(40, "EUR");
        formatExchangeRate(41.5, "usd", "uah");

        expect(numberFormatSpy).toHaveBeenCalledTimes(4);
        numberFormatSpy.mockRestore();
    });

    it("keeps formatting output unchanged", async () => {
        const { formatExchangeRate, formatUah, formatUsd } = await import("@/shared/utils/currency");

        expect(formatUah(1234.5)).toBe("1\u00a0234,50\u00a0₴");
        expect(formatUsd(1234.5)).toBe("$1,234.50");
        expect(formatExchangeRate(41.5, "usd", "uah")).toBe("1 USD = 41,50 UAH");
    });
});
