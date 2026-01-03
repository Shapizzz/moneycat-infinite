export function addCurrency(...args: (number | string)[]): number {
    const sum = args.reduce((total: number, current) => total + Number(current), 0);
    return Math.round(sum * 100) / 100;
}