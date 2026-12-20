import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { iconColors } from "@/shared/ui/icon/icon-color";
import { DeltaCell } from "@/shared/ui/table/table-body/table-row/delta-cell/DeltaCell";
import { deltaCellUnits } from "@/shared/ui/table/table-body/table-row/delta-cell/delta-cell-unit";

describe("DeltaCell", () => {
    it("renders dash when value is missing or zero", () => {
        const { rerender } = render(<DeltaCell value={null} unit={deltaCellUnits.currency} />);

        expect(screen.getByText("—")).toBeInTheDocument();

        rerender(<DeltaCell value={0} unit={deltaCellUnits.currency} />);

        expect(screen.getByText("—")).toBeInTheDocument();
    });

    it("renders growth in success color with secondary value", () => {
        render(
            <DeltaCell
                value={0.02}
                unit={deltaCellUnits.currency}
                secondaryValue={0.36}
                secondaryUnit={deltaCellUnits.percent}
            />,
        );

        const valueElement = screen.getByText(/\+0,02/);

        expect(valueElement).toBeInTheDocument();
        expect(valueElement.parentElement).toHaveClass(...iconColors.success.split(" "));
        expect(screen.getByText("(+0,36%)")).toBeInTheDocument();
    });

    it("renders decrease in destructive color", () => {
        render(<DeltaCell value={-0.06} unit={deltaCellUnits.currency} />);

        const valueElement = screen.getByText(/−0,06/);

        expect(valueElement.parentElement).toHaveClass(...iconColors.destructive.split(" "));
    });

    it("renders growth as destructive when growth is bad", () => {
        render(<DeltaCell value={0.04} unit={deltaCellUnits.percentagePoint} isGrowthGood={false} />);

        const valueElement = screen.getByText("+0,04 в.п.");

        expect(valueElement.parentElement).toHaveClass(...iconColors.destructive.split(" "));
    });
});
