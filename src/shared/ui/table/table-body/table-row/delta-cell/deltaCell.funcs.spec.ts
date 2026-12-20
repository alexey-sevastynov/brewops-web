import { describe, expect, it } from "vitest";
import { deltaCellUnits } from "@/shared/ui/table/table-body/table-row/delta-cell/delta-cell-unit";
import { formatDeltaValue } from "@/shared/ui/table/table-body/table-row/delta-cell/deltaCell.funcs";
import { formatUah } from "@/shared/utils/currency";

describe("formatDeltaValue", () => {
    it("formats positive and negative currency deltas", () => {
        expect(formatDeltaValue(0.02, deltaCellUnits.currency)).toBe(`+${formatUah(0.02)}`);
        expect(formatDeltaValue(-0.06, deltaCellUnits.currency)).toBe(`−${formatUah(0.06)}`);
    });

    it("formats positive and negative percent deltas", () => {
        expect(formatDeltaValue(0.36, deltaCellUnits.percent)).toBe("+0,36%");
        expect(formatDeltaValue(-0.22, deltaCellUnits.percent)).toBe("−0,22%");
    });

    it("formats positive and negative percentage point deltas", () => {
        expect(formatDeltaValue(0.06, deltaCellUnits.percentagePoint)).toBe("+0,06 в.п.");
        expect(formatDeltaValue(-0.04, deltaCellUnits.percentagePoint)).toBe("−0,04 в.п.");
    });
});
