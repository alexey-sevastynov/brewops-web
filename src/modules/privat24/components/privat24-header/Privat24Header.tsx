"use client";

import { DateRange } from "@/shared/types/date-range/date-range-type";
import { VoidFunc, VoidFuncNoParam } from "@/shared/types/getter-setter-functions";
import { Button } from "@/shared/ui/button/Button";
import { buttonVariantKeys } from "@/shared/ui/button/button-variant-keys";
import { RangeDatePicker } from "@/shared/ui/date-picker/RangeDatePicker";
import { iconNames } from "@/shared/ui/icon/icon-name";
import { getYearWithOffset } from "@/shared/utils/date";

interface Privat24HeaderProps {
    dateRange: DateRange;
    onDateRangeChange: VoidFunc<DateRange>;
    onRefresh: VoidFuncNoParam;
    isLoading: boolean;
    iban?: string;
}

export function Privat24Header({
    dateRange,
    onDateRangeChange,
    onRefresh,
    isLoading,
    iban,
}: Privat24HeaderProps) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <RangeDatePicker
                    value={dateRange}
                    onChange={onDateRangeChange}
                    fromYear={2020}
                    toYear={getYearWithOffset(1)}
                    className="w-full sm:w-72"
                />
                {iban && (
                    <span className="text-muted-foreground font-mono text-xs whitespace-nowrap">
                        {iban}
                    </span>
                )}
            </div>

            <Button
                type="button"
                variant={buttonVariantKeys.outline}
                iconName={iconNames.refreshCw}
                text={isLoading ? "Оновлення…" : "Оновити"}
                disabled={isLoading}
                onClick={onRefresh}
                className="w-full shrink-0 sm:w-auto"
            />
        </div>
    );
}
