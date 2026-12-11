/** Coerce non-finite input (NaN, Infinity) to 0 so results stay finite. */
function toFiniteNumber(value: number): number {
  return Number.isFinite(value) ? value : 0;
}

export type MortgageInput = {
  amount: number;
  annualRate: number;
  years: number;
};

export type MortgageResult = {
  /** Estimated monthly repayment. */
  monthly: number;
  /** Total repaid over the full term. */
  total: number;
  /** Total interest paid over the full term. */
  interest: number;
  /** Interest as a share of the total repaid (0–1). */
  interestShare: number;
};

/**
 * Estimate the monthly repayment for a repayment mortgage using the standard
 * amortisation formula: M = P · r(1 + r)^n / ((1 + r)^n − 1).
 */
export function calculateMortgage({
  amount,
  annualRate,
  years,
}: MortgageInput): MortgageResult {
  const loanAmount = Math.max(toFiniteNumber(amount), 0);
  const monthlyRate = Math.max(toFiniteNumber(annualRate), 0) / 100 / 12;
  const months = Math.max(Math.round(toFiniteNumber(years) * 12), 1);
  const growth = (1 + monthlyRate) ** months;
  const monthly =
    monthlyRate === 0
      ? loanAmount / months
      : (loanAmount * monthlyRate * growth) / (growth - 1);
  const total = monthly * months;
  const interest = total - loanAmount;

  return {
    monthly,
    total,
    interest,
    interestShare: total > 0 ? interest / total : 0,
  };
}

export type MortgageRepaymentInput = {
  /** Purchase price of the property. */
  propertyPrice: number;
  /** Deposit paid up front. */
  deposit: number;
  annualRate: number;
  years: number;
};

export type MortgageRepaymentResult = MortgageResult & {
  /** Amount borrowed after the deposit is taken off. */
  loanAmount: number;
  /** Deposit actually applied, capped at the property price. */
  deposit: number;
  /** Deposit as a share of the property price (0–1). */
  depositShare: number;
  /** Loan as a share of the property price (0–1). */
  loanToValue: number;
};

/**
 * Estimate mortgage repayments from a property price and deposit. The deposit
 * is capped at the property price so the loan can never go negative.
 */
export function calculateMortgageRepayments({
  propertyPrice,
  deposit,
  annualRate,
  years,
}: MortgageRepaymentInput): MortgageRepaymentResult {
  const price = Math.max(toFiniteNumber(propertyPrice), 0);
  const appliedDeposit = Math.min(Math.max(toFiniteNumber(deposit), 0), price);
  const loanAmount = price - appliedDeposit;
  const mortgage = calculateMortgage({
    amount: loanAmount,
    annualRate,
    years,
  });

  return {
    ...mortgage,
    loanAmount,
    deposit: appliedDeposit,
    depositShare: price > 0 ? appliedDeposit / price : 0,
    loanToValue: price > 0 ? loanAmount / price : 0,
  };
}

export type AmortizationRow = {
  /** Payment number, starting at 1. */
  month: number;
  /** Year of the term this payment falls in, starting at 1. */
  year: number;
  /** Amount paid this month. */
  payment: number;
  /** Interest portion of the payment. */
  interest: number;
  /** Capital portion of the payment. */
  principal: number;
  /** Balance remaining after the payment. */
  balance: number;
};

export type AmortizationSchedule = {
  rows: AmortizationRow[];
  /** Total paid across all rows. */
  totalPaid: number;
  /** Total interest charged across all rows. */
  totalInterest: number;
  /** Total capital repaid across all rows. */
  totalPrincipal: number;
};

/**
 * Build a month-by-month amortisation schedule for a repayment mortgage.
 * The final payment is adjusted so the balance closes at exactly zero.
 */
export function calculateAmortizationSchedule({
  amount,
  annualRate,
  years,
}: MortgageInput): AmortizationSchedule {
  const loanAmount = Math.max(toFiniteNumber(amount), 0);
  const safeRate = Math.max(toFiniteNumber(annualRate), 0);
  const months = Math.max(
    Math.round(Math.max(toFiniteNumber(years), 0) * 12),
    1,
  );

  if (loanAmount === 0) {
    return { rows: [], totalPaid: 0, totalInterest: 0, totalPrincipal: 0 };
  }

  const { monthly } = calculateMortgage({
    amount: loanAmount,
    annualRate: safeRate,
    years: months / 12,
  });
  const monthlyRate = safeRate / 100 / 12;

  const rows: AmortizationRow[] = [];
  let balance = loanAmount;
  let totalPaid = 0;
  let totalInterest = 0;
  let totalPrincipal = 0;

  for (let month = 1; month <= months; month += 1) {
    const interest = balance * monthlyRate;
    let principal = monthly - interest;
    let payment = monthly;

    // Clear any remaining balance on the last payment so rounding cannot
    // leave a tiny residual balance behind.
    if (month === months || principal >= balance) {
      principal = balance;
      payment = principal + interest;
    }

    balance = Math.max(balance - principal, 0);
    totalPaid += payment;
    totalInterest += interest;
    totalPrincipal += principal;

    rows.push({
      month,
      year: Math.ceil(month / 12),
      payment,
      interest,
      principal,
      balance,
    });

    if (balance === 0) {
      break;
    }
  }

  return { rows, totalPaid, totalInterest, totalPrincipal };
}

export type GrowthPoint = {
  /** Axis label, e.g. `5y`. */
  label: string;
  /** Money contributed so far. */
  contributions: number;
  /** Interest earned so far. */
  interest: number;
  /** Total balance at this point. */
  balance: number;
};

export type CompoundInput = {
  principal: number;
  monthlyContribution: number;
  annualRate: number;
  years: number;
};

export type CompoundResult = {
  points: GrowthPoint[];
  balance: number;
  contributions: number;
  interest: number;
  /** Interest as a share of the final balance (0–1). */
  interestShare: number;
};

/**
 * Project compound growth with monthly compounding and monthly contributions.
 * Returns a year-by-year series so the result can be charted.
 */
export function calculateCompoundGrowth({
  principal,
  monthlyContribution,
  annualRate,
  years,
}: CompoundInput): CompoundResult {
  const initial = Math.max(toFiniteNumber(principal), 0);
  const contribution = Math.max(toFiniteNumber(monthlyContribution), 0);
  const monthlyRate = toFiniteNumber(annualRate) / 100 / 12;
  const totalMonths = Math.max(
    Math.round(Math.max(toFiniteNumber(years), 0) * 12),
    1,
  );

  const points: GrowthPoint[] = [
    {
      label: "Start",
      contributions: initial,
      interest: 0,
      balance: initial,
    },
  ];

  let balance = initial;
  let contributions = initial;

  for (let month = 1; month <= totalMonths; month += 1) {
    balance = balance * (1 + monthlyRate) + contribution;
    contributions += contribution;

    if (month % 12 === 0 || month === totalMonths) {
      points.push({
        label: `${Math.ceil(month / 12)}y`,
        contributions: Math.round(contributions),
        interest: Math.round(balance - contributions),
        balance: Math.round(balance),
      });
    }
  }

  const interest = balance - contributions;

  return {
    points,
    balance,
    contributions,
    interest,
    interestShare: balance > 0 ? interest / balance : 0,
  };
}

export type CompoundScheduleRow = {
  period: number;
  label: string;
  openingBalance: number;
  contributions: number;
  interest: number;
  totalContributions: number;
  totalInterest: number;
  closingBalance: number;
};

export type CompoundScheduleInput = CompoundInput & {
  frequency: "monthly" | "quarterly" | "annually";
};

export type CompoundScheduleResult = {
  rows: CompoundScheduleRow[];
  totalInvested: number;
  totalInterest: number;
  finalBalance: number;
  periodsCount: number;
};

/**
 * Generate a detailed compound investment schedule supporting monthly, quarterly, or annual frequencies
 * without altering underlying total growth or assumptions.
 */
export function calculateCompoundSchedule({
  principal,
  monthlyContribution,
  annualRate,
  years,
  frequency,
}: CompoundScheduleInput): CompoundScheduleResult {
  const initial = Math.max(toFiniteNumber(principal), 0);
  const monthlyContrib = Math.max(toFiniteNumber(monthlyContribution), 0);
  const safeRate = Math.max(toFiniteNumber(annualRate), 0);
  const totalMonths = Math.max(
    Math.round(Math.max(toFiniteNumber(years), 0) * 12),
    1,
  );
  const monthlyRate = safeRate / 100 / 12;

  let currentBalance = initial;
  let runningContributions = initial;
  let runningInterest = 0;

  const monthlyRecords: Array<{
    month: number;
    openingBalance: number;
    contribution: number;
    interest: number;
    closingBalance: number;
    totalContributions: number;
    totalInterest: number;
  }> = [];

  for (let m = 1; m <= totalMonths; m++) {
    const opening = currentBalance;
    const interest = opening * monthlyRate;
    const contrib = monthlyContrib;
    const closing = opening + interest + contrib;

    runningContributions += contrib;
    runningInterest += interest;
    currentBalance = closing;

    monthlyRecords.push({
      month: m,
      openingBalance: opening,
      contribution: contrib,
      interest,
      closingBalance: closing,
      totalContributions: runningContributions,
      totalInterest: runningInterest,
    });
  }

  const rows: CompoundScheduleRow[] = [];

  if (frequency === "monthly") {
    for (const r of monthlyRecords) {
      rows.push({
        period: r.month,
        label: `Month ${r.month}`,
        openingBalance: r.openingBalance,
        contributions: r.contribution,
        interest: r.interest,
        totalContributions: r.totalContributions,
        totalInterest: r.totalInterest,
        closingBalance: r.closingBalance,
      });
    }
  } else if (frequency === "quarterly") {
    const totalQuarters = Math.ceil(totalMonths / 3);
    for (let q = 1; q <= totalQuarters; q++) {
      const startIdx = (q - 1) * 3;
      const endIdx = Math.min(q * 3, totalMonths);
      const qMonths = monthlyRecords.slice(startIdx, endIdx);

      if (qMonths.length === 0) continue;

      const openingBalance = qMonths[0].openingBalance;
      const contributions = qMonths.reduce(
        (sum, item) => sum + item.contribution,
        0,
      );
      const interest = qMonths.reduce((sum, item) => sum + item.interest, 0);
      const lastMonth = qMonths[qMonths.length - 1];

      rows.push({
        period: q,
        label: `Q${q} (Yr ${Math.ceil((q * 3) / 12)})`,
        openingBalance,
        contributions,
        interest,
        totalContributions: lastMonth.totalContributions,
        totalInterest: lastMonth.totalInterest,
        closingBalance: lastMonth.closingBalance,
      });
    }
  } else {
    const totalYearsCount = Math.ceil(totalMonths / 12);
    for (let yr = 1; yr <= totalYearsCount; yr++) {
      const startIdx = (yr - 1) * 12;
      const endIdx = Math.min(yr * 12, totalMonths);
      const yrMonths = monthlyRecords.slice(startIdx, endIdx);

      if (yrMonths.length === 0) continue;

      const openingBalance = yrMonths[0].openingBalance;
      const contributions = yrMonths.reduce(
        (sum, item) => sum + item.contribution,
        0,
      );
      const interest = yrMonths.reduce((sum, item) => sum + item.interest, 0);
      const lastMonth = yrMonths[yrMonths.length - 1];

      rows.push({
        period: yr,
        label: `Year ${yr}`,
        openingBalance,
        contributions,
        interest,
        totalContributions: lastMonth.totalContributions,
        totalInterest: lastMonth.totalInterest,
        closingBalance: lastMonth.closingBalance,
      });
    }
  }

  const finalRecord = monthlyRecords[monthlyRecords.length - 1] || {
    totalContributions: initial,
    totalInterest: 0,
    closingBalance: initial,
  };

  return {
    rows,
    totalInvested: finalRecord.totalContributions,
    totalInterest: finalRecord.totalInterest,
    finalBalance: finalRecord.closingBalance,
    periodsCount: rows.length,
  };
}
