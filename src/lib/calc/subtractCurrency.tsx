export function subtractCurrency(...args: (number | string)[]): number {
    if (args.length === 0) return 0;
    
    // Convert all arguments to numbers
    const numbers = args.map(arg => Number(arg));
    
    // Start with the first number, then subtract the rest
    const result = numbers.reduce((total, current, index) => {
        return index === 0 ? current : total - current;
    }, 0);
    
    return Math.round(result * 100) / 100;
}