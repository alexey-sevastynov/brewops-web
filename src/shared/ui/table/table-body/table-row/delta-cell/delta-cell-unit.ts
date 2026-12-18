export const deltaCellUnits = {
    currency: "currency",
    percent: "percent",
    percentagePoint: "percentagePoint",
} as const;

export type DeltaCellUnit = (typeof deltaCellUnits)[keyof typeof deltaCellUnits];
