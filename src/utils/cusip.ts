export interface CusipStep {
  position: number;
  character: string;
  baseValue: number;
  weight: number;
  product: number;
  digitSum: number;
}

export interface CusipVerificationResult {
  normalizedInput: string;
  base8: string;
  recordedCheckDigit: string | null;
  calculatedCheckDigit: number;
  totalSum: number;
  mod10Remainder: number;
  steps: CusipStep[];
  isValidFormat: boolean;
  matchesRecorded: boolean;
  status: 'MATCH' | 'ALGORITHMIC_RECONCILED' | 'INVALID_FORMAT' | 'NO_CHECK_DIGIT';
  errorMessage?: string;
}

export function charToCusipValue(ch: string): number {
  const upper = ch.toUpperCase();
  const code = upper.charCodeAt(0);
  if (code >= 48 && code <= 57) {
    return code - 48;
  }
  if (code >= 65 && code <= 90) {
    return code - 55;
  }
  if (upper === '*') return 36;
  if (upper === '@') return 37;
  if (upper === '#') return 38;
  return -1;
}

export function verifyCusip(rawInput: string): CusipVerificationResult {
  const normalized = rawInput.replace(/[\s-]/g, '').toUpperCase();

  if (normalized.length !== 8 && normalized.length !== 9) {
    return {
      normalizedInput: normalized,
      base8: normalized.slice(0, 8),
      recordedCheckDigit: normalized.length === 9 ? normalized[8] : null,
      calculatedCheckDigit: -1,
      totalSum: 0,
      mod10Remainder: 0,
      steps: [],
      isValidFormat: false,
      matchesRecorded: false,
      status: 'INVALID_FORMAT',
      errorMessage: 'Enter an 8-character CUSIP base or full 9-character CUSIP identifier.',
    };
  }

  const base8 = normalized.slice(0, 8);
  const recordedCheckDigit = normalized.length === 9 ? normalized[8] : null;
  const steps: CusipStep[] = [];
  let totalSum = 0;

  for (let i = 0; i < 8; i += 1) {
    const character = base8[i];
    const baseValue = charToCusipValue(character);
    if (baseValue < 0) {
      return {
        normalizedInput: normalized,
        base8,
        recordedCheckDigit,
        calculatedCheckDigit: -1,
        totalSum: 0,
        mod10Remainder: 0,
        steps: [],
        isValidFormat: false,
        matchesRecorded: false,
        status: 'INVALID_FORMAT',
        errorMessage: `Invalid CUSIP character "${character}" at position ${i + 1}.`,
      };
    }

    const weight = i % 2 === 0 ? 1 : 2;
    const product = baseValue * weight;
    const digitSum = Math.floor(product / 10) + (product % 10);
    totalSum += digitSum;

    steps.push({
      position: i + 1,
      character,
      baseValue,
      weight,
      product,
      digitSum,
    });
  }

  const mod10Remainder = totalSum % 10;
  const calculatedCheckDigit = (10 - mod10Remainder) % 10;

  if (recordedCheckDigit === null) {
    return {
      normalizedInput: normalized,
      base8,
      recordedCheckDigit: null,
      calculatedCheckDigit,
      totalSum,
      mod10Remainder,
      steps,
      isValidFormat: true,
      matchesRecorded: false,
      status: 'NO_CHECK_DIGIT',
    };
  }

  const matchesRecorded = recordedCheckDigit === String(calculatedCheckDigit);

  return {
    normalizedInput: normalized,
    base8,
    recordedCheckDigit,
    calculatedCheckDigit,
    totalSum,
    mod10Remainder,
    steps,
    isValidFormat: true,
    matchesRecorded,
    status: matchesRecorded ? 'MATCH' : 'ALGORITHMIC_RECONCILED',
  };
}

export function formatStepSeries(steps: CusipStep[], field: keyof CusipStep): string {
  return steps.map((s) => String(s[field])).join('-');
}
