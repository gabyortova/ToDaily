export const formatDate = (day: number, month: number, year: number, urlDate?: boolean, urlMonthYear?: boolean): string => {
    const dd = String(day).padStart(2, '0');
    const mm = String(month).padStart(2, '0');
    const yyyy = String(year);

    if (urlDate) {
        return `${dd}-${mm}-${yyyy}`;
    }

    if (urlMonthYear) {
        return `${mm}-${yyyy}`;
    }

    return `${dd}.${mm}.${yyyy}`;
};

export const getTodayDate = (urlDate?: boolean, urlMonthYear?: boolean): string => {
    const now = new Date();
    return formatDate(now.getDate(), now.getMonth() + 1, now.getFullYear(), urlDate, urlMonthYear);
};

export const shiftDateByDays = (dateStr: string, offsetDays: number): string => {
    const [day, month, year] = dateStr.split('.').map(Number);
    const date = new Date(year, month - 1, day);
    date.setDate(date.getDate() + offsetDays);
    return formatDate(date.getDate(), date.getMonth() + 1, date.getFullYear());
};

export const getAdjacentDays = (dateStr: string = getTodayDate()) => ({
    previousDay: shiftDateByDays(dateStr, -1),
    nextDay: shiftDateByDays(dateStr, 1),
});

export const getDaysInMonth = (year: number, month: number): number => {
    return new Date(year, month, 0).getDate();
};

export const getFirstDayOfMonthMondayFirst = (year: number, month: number): number => {
    const day = new Date(year, month - 1, 1).getDay();
    return day === 0 ? 6 : day - 1;
};

export const toIsoDate = (urlDate?: string) => {
    if (!urlDate) return undefined;

    const parts = urlDate.split("-");

    if (parts.length !== 3) return undefined;

    const [day, month, year] = parts;

    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};