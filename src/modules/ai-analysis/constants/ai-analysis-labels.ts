export const aiAnalysisLabels = {
    button: "AI-аналіз",
    modalTitle: "AI-аналіз таблиці",
    info: (rowsCount: number) =>
        `Передаємо у промпт поточний JSON таблиці: ${rowsCount} рядків. ` +
        "Оберіть готовий сценарій або поставте своє запитання.",
    presetsTitle: "Сценарії для цієї таблиці",
    placeholder: "Введіть свій запит по таблиці...",
    requestPrefix: "Запит",
    back: "Назад",
    copy: "Копіювати",
    telegram: "У Telegram",
    loadingTitle: "AI аналізує таблицю…",
    loadingSubtitle: "Зазвичай це займає 5–15 секунд",
    modelLabel: (model: string) => `Модель: ${model}`,
    fallbackModel: "резервна",
    truncatedRows: (included: number, total: number) =>
        `Проаналізовано перші ${included} з ${total} рядків (ліміт моделі)`,
    recommendationsTitle: "Рекомендації",
    copied: "Скопійовано",
    telegramSent: "Надіслано в Telegram",
    requestFailed: "Не вдалося виконати AI-аналіз",
    limitReachedTitle: "Ліміт AI-запитів на сьогодні вичерпано",
    limitReachedHint: "Оновіть тариф до PRO, щоб продовжити без обмежень.",
    upgradePlan: "Перейти до тарифів",
    usageRemaining: (remaining: number, dailyLimit: number) =>
        `Залишилось запитів сьогодні: ${remaining} з ${dailyLimit}`,
    limitExhausted: (dailyLimit: number) => `Ліміт запитів сьогодні вичерпано: ${dailyLimit} з ${dailyLimit}`,
    tableCounts: (rowsCount: number, columnsCount: number) => `${rowsCount} рядків • ${columnsCount} кол.`,
} as const;

export const aiAnalysisLimits = {
    maxRows: 400,
    maxCellChars: 600,
} as const;

export const aiAnalysisProfileKeys = {
    kavappInventory: "kavappInventory",
} as const;
