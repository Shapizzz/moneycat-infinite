type FilingStatus = 'single' | 'married' | 'headOfHousehold';
type StateAbbreviation = string; // For future expansion, though we're only handling NJ now

interface TaxBracket {
  min: number;
  max?: number;
  rate: number;
}

const NJ_TAX_BRACKETS: Record<FilingStatus, TaxBracket[]> = {
  single: [
    { min: 0, max: 20000, rate: 0.014 },
    { min: 20000, max: 35000, rate: 0.0175 },
    { min: 35000, max: 40000, rate: 0.035 },
    { min: 40000, max: 75000, rate: 0.05525 },
    { min: 75000, max: 500000, rate: 0.0637 },
    { min: 500000, max: 1000000, rate: 0.0897 },
    { min: 1000000, rate: 0.1075 }
  ],
  married: [
    { min: 0, max: 20000, rate: 0.014 },
    { min: 20000, max: 50000, rate: 0.0175 },
    { min: 50000, max: 70000, rate: 0.0245 },
    { min: 70000, max: 80000, rate: 0.035 },
    { min: 80000, max: 150000, rate: 0.05525 },
    { min: 150000, max: 500000, rate: 0.0637 },
    { min: 500000, max: 1000000, rate: 0.0897 },
    { min: 1000000, rate: 0.1075 }
  ],
  headOfHousehold: [
    { min: 0, max: 20000, rate: 0.014 },
    { min: 20000, max: 35000, rate: 0.0175 },
    { min: 35000, max: 40000, rate: 0.035 },
    { min: 40000, max: 75000, rate: 0.05525 },
    { min: 75000, max: 500000, rate: 0.0637 },
    { min: 500000, max: 1000000, rate: 0.0897 },
    { min: 1000000, rate: 0.1075 }
  ]
};

export function calculateStateTax(
  income: number,
  filingStatus: FilingStatus,
  state: StateAbbreviation
): number {
  if (state !== 'NJ') {
    throw new Error('Only New Jersey (NJ) state taxes are currently supported');
  }

  if (income <= 0) {
    return 0;
  }

  const brackets = NJ_TAX_BRACKETS[filingStatus];
  let tax = 0;
  let remainingIncome = income;

  for (const bracket of brackets) {
    if (remainingIncome <= 0) break;

    const bracketRange = bracket.max ? Math.min(bracket.max, income) - bracket.min : Infinity;
    const taxableAmountInBracket = Math.max(
      0,
      Math.min(remainingIncome, bracketRange)
    );

    tax += taxableAmountInBracket * bracket.rate;
    remainingIncome -= taxableAmountInBracket;
  }

  return parseFloat(tax.toFixed(2));
}