export function addCurrency(a: number | string, b?: number | string): number {
    return Math.round((Number(a) + Number(b)) * 100) / 100;
};