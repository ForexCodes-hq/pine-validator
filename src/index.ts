// @forexcodes/pine-validator — public entry point.
// Deterministic, dependency-free static analysis for TradingView Pine Script v6.
export { validate, looksLikePine } from "./validator.js";
export type { Finding, Result, Severity, Code } from "./validator.js";
