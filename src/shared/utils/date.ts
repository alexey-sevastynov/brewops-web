import { endOfDay, format as formatDateFns, startOfDay } from "date-fns";
import { DateRange } from "@/shared/types/date-range/date-range-type";
import { uk } from "date-fns/locale";
import { capitalizeFirstLetter } from "@/shared/utils/string";

const dateFormatStrings = {
    short: "dd.MM.yyyy",
    long: "dd MMMM yyyy",
    dateTime: "dd.MM.yyyy HH:mm",
    shortDateTime: "dd.MM, HH:mm",
    iso: "yyyy-MM-dd",
    isoDateTime: "yyyy-MM-dd'T'HH:mm:ss",
    month: "LLLL yyyy",
} as const;

type DateFormatString = (typeof dateFormatStrings)[keyof typeof dateFormatStrings];

export function getTodayDate() {
    return format(new Date(), "yyyy-MM-dd");
}

export function getCurrentYear() {
    return new Date().getFullYear();
}

export function getYearWithOffset(offset = 0, base: number | Date = getCurrentYear()) {
    if (!Number.isInteger(offset)) {
        throw new Error(`getYearWithOffset received invalid offset: ${offset}`);
    }

    const baseYear = base instanceof Date ? base.getFullYear() : base;

    if (!Number.isInteger(baseYear)) {
        throw new Error(`getYearWithOffset received invalid base: ${base}`);
    }

    return baseYear + offset;
}

export function isDateInRange(date: Date | null, dateRange: DateRange) {
    if (!dateRange.from && !dateRange.to) return true;

    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return false;

    return (
        (!dateRange.from || date >= startOfDay(dateRange.from)) &&
        (!dateRange.to || date <= endOfDay(dateRange.to))
    );
}

export function formatDateToIsoDate(date: unknown) {
    return formatDate(date, dateFormatStrings.iso);
}

export function formatDateToShortDate(date: unknown) {
    return formatDate(date, dateFormatStrings.short);
}

export function formatDateToLongDate(date: unknown) {
    return formatDate(date, dateFormatStrings.long);
}

export function formatDateToDateTime(date: unknown) {
    return formatDate(date, dateFormatStrings.dateTime);
}

export function formatDateToShortDateTime(date: unknown) {
    return formatDate(date, dateFormatStrings.shortDateTime);
}

export function formatDateToMonth(date: unknown) {
    return capitalizeFirstLetter(formatDate(date, dateFormatStrings.month));
}

function formatDate(value: unknown, dateFormatString: DateFormatString) {
    if (!value) return "";

    let date: Date;

    if (value instanceof Date) {
        date = value;
    } else if (typeof value === "string") {
        date = new Date(value);
    } else {
        throw new Error(`formatDate received invalid type: ${typeof value}`);
    }

    if (isNaN(date.getTime())) {
        throw new Error(`formatDate received invalid date value: ${value}`);
    }

    return format(date, dateFormatString);
}

function format(date: Date, formatString: DateFormatString, locale = uk) {
    return formatDateFns(date, formatString, { locale });
}
