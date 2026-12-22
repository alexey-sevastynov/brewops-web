const currencyFormatters = new Map<string, Intl.NumberFormat>();

const exchangeRateFormatter = new Intl.NumberFormat("uk-UA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
});

export function formatUah(value: number) {
    return formatCurrency(value, "UAH", "uk-UA");
}

export function formatUsd(value: number) {
    return formatCurrency(value, "USD", "en-US");
}

export function formatCurrency(value: number, currency: string, locale = "uk-UA") {
    return getCurrencyFormatter(locale, currency).format(value);
}

export function formatExchangeRate(rate: number, baseCurrency: string, quoteCurrency: string) {
    const formattedRate = exchangeRateFormatter.format(rate);

    return `1 ${baseCurrency.toUpperCase()} = ${formattedRate} ${quoteCurrency.toUpperCase()}`;
}

function getCurrencyFormatter(locale: string, currency: string) {
    const key = `${locale}:${currency}`;
    let formatter = currencyFormatters.get(key);

    if (!formatter) {
        formatter = new Intl.NumberFormat(locale, {
            style: "currency",
            currency,
            currencyDisplay: "narrowSymbol",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
        currencyFormatters.set(key, formatter);
    }

    return formatter;
}
