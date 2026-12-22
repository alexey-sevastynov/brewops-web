const numberFormatters = new Map<number, Intl.NumberFormat>();

export function roundToPrecision(value: number, decimals = 2) {
    return Number(value.toFixed(decimals));
}

export function formatPercent(value: number, decimals = 2) {
    return `${getNumberFormatter(decimals).format(value)} %`;
}

export function formatNumber(value: number, decimals = 0) {
    return getNumberFormatter(decimals).format(value);
}

function getNumberFormatter(decimals: number) {
    let formatter = numberFormatters.get(decimals);

    if (!formatter) {
        formatter = new Intl.NumberFormat("uk-UA", {
            minimumFractionDigits: 0,
            maximumFractionDigits: decimals,
        });
        numberFormatters.set(decimals, formatter);
    }

    return formatter;
}
