export const privat24TransactionsTableKey = "privat24-transactions";
export const privat24BalancesTableKey = "privat24-balances";

export const privat24TransactionLabels = {
    date: "Дата і час",
    direction: "Тип",
    counterpartyName: "Контрагент",
    counterpartyEdrpou: "ЄДРПОУ / ІПН",
    counterpartyAccount: "Рахунок контрагента",
    purpose: "Призначення платежу",
    amount: "Сума",
    currency: "Валюта",
    status: "Статус",
    docNumber: "№ документа",
    ref: "Референс",
    myAccount: "Рахунок",
} as const;

export const privat24BalanceLabels = {
    account: "Рахунок (IBAN)",
    name: "Назва рахунку",
    currency: "Валюта",
    balanceIn: "Вхідний залишок",
    turnoverCredit: "Оборот надходжень",
    turnoverDebit: "Оборот списань",
    balanceOut: "Вихідний залишок",
    isFinalBalance: "Тип залишку",
    lastMovementDate: "Останній рух",
} as const;
