export function calculateFederalTax(income: number, filingStatus: 'single' | 'married' | 'headOfHousehold' = 'single'): number {
    interface TaxBracket {
    min: number;
    max?: number;
    rate: number;
    }

    const brackets: Record<string, TaxBracket[]> = {
        single: [
        { min: 0, max: 11925, rate: 0.10 },
        { min: 11926, max: 48475, rate: 0.12 },
        { min: 48476, max: 103350, rate: 0.22 },
        { min: 103351, max: 197300, rate: 0.24 },
        { min: 197301, max: 250525, rate: 0.32 },
        { min: 250526, max: 626350, rate: 0.35 },
        { min: 626351, rate: 0.37 }
        ],
        married: [
        { min: 0, max: 23850, rate: 0.10 },
        { min: 23851, max: 96950, rate: 0.12 },
        { min: 96951, max: 206700, rate: 0.22 },
        { min: 206701, max: 394600, rate: 0.24 },
        { min: 394601, max: 501050, rate: 0.32 },
        { min: 501051, max: 751600, rate: 0.35 },
        { min: 751601, rate: 0.37 }
        ],
        headOfHousehold: [
        { min: 0, max: 17050, rate: 0.10 },
        { min: 17051, max: 65000, rate: 0.12 },
        { min: 65001, max: 110000, rate: 0.22 },
        { min: 110001, max: 210000, rate: 0.24 },
        { min: 210001, max: 270000, rate: 0.32 },
        { min: 270001, max: 640000, rate: 0.35 },
        { min: 640001, rate: 0.37 }
    ]
    };

    const standardDeductions = {
        single: 15750,
        married: 31500,
        headOfHousehold: 21900
    };

    // Apply standard deduction
    const taxableIncome = Math.max(0, income - standardDeductions[filingStatus]);
    const applicableBrackets = brackets[filingStatus];
    
    let taxDue = 0;
    let remainingIncome = taxableIncome;

    for (const bracket of applicableBrackets) {
        if (remainingIncome <= 0) break;

        const bracketWidth = bracket.max ? bracket.max - bracket.min + 1 : Infinity;
        const incomeInBracket = Math.min(remainingIncome, bracketWidth);

        taxDue += incomeInBracket * bracket.rate;
        remainingIncome -= incomeInBracket;
    }

    return parseFloat(taxDue.toFixed(2));
}

