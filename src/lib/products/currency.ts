const kesFormatter = new Intl.NumberFormat("en-KE", {
  style: "currency",
  currency: "KES",
  maximumFractionDigits: 2,
});

export function formatKesMinorUnits(minorUnits: number | null) {
  if (minorUnits === null || !Number.isSafeInteger(minorUnits)) {
    return "Not specified";
  }

  return kesFormatter.format(minorUnits / 100);
}

export function parseKesMinorUnits(value: string) {
  const match = /^(0|[1-9]\d{0,11})(?:\.(\d{1,2}))?$/.exec(value.trim());
  if (!match) {
    return null;
  }

  const wholeShillings = Number(match[1]);
  const cents = Number((match[2] ?? "").padEnd(2, "0"));
  const minorUnits = wholeShillings * 100 + cents;

  return Number.isSafeInteger(minorUnits) ? minorUnits : null;
}
