export const privat24TabKeys = {
    all: "all",
    incoming: "incoming",
    outgoing: "outgoing",
    balances: "balances",
} as const;

export type Privat24TabKey = (typeof privat24TabKeys)[keyof typeof privat24TabKeys];

export const privat24TabKeysList: readonly Privat24TabKey[] = [
    privat24TabKeys.all,
    privat24TabKeys.incoming,
    privat24TabKeys.outgoing,
    privat24TabKeys.balances,
];
