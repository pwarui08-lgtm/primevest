export function isLivePaymentsEnabled() {
  return process.env.LIVE_PAYMENTS_ENABLED === "true";
}
