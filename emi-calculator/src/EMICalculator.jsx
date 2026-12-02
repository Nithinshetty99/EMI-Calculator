import { useMemo, useState } from "react";
import { calculateEMI, parseNumber, LIMITS } from "./emi.js";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function validate(name, text, unit) {
  const value = parseNumber(text);
  if (text.trim() === "") return { error: "Enter a value." };
  if (Number.isNaN(value)) return { error: "Use numbers only." };

  if (name === "amount") {
    const { min, max } = LIMITS.amount;
    if (value < min || value > max)
      return { error: `Enter an amount between ${inr.format(min)} and ${inr.format(max)}.` };
  }
  if (name === "rate") {
    const { min, max } = LIMITS.rate;
    if (value < min || value > max) return { error: `Enter a rate between ${min}% and ${max}%.` };
  }
  if (name === "tenure") {
    const months = unit === "years" ? value * 12 : value;
    if (!Number.isInteger(months)) return { error: "Tenure must be a whole number of months." };
    const { min, max } = LIMITS.months;
    if (months < min || months > max)
      return {
        error:
          unit === "years"
            ? `Enter a tenure between 1 and ${max / 12} years.`
            : `Enter a tenure between ${min} and ${max} months.`,
      };
    return { value: months };
  }
  return { value };
}

function Field({ id, label, hint, prefix, suffix, value, onChange, onBlur, error, children }) {
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="control">
        {prefix && <span className="affix" aria-hidden="true">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-msg`}
        />
        {suffix && <span className="affix" aria-hidden="true">{suffix}</span>}
        {children}
      </div>
      <p id={`${id}-msg`} className={error ? "msg error" : "msg"} role={error ? "alert" : undefined}>
        {error || hint}
      </p>
    </div>
  );
}

export default function EMICalculator() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("5");
  const [unit, setUnit] = useState("years");
  const [touched, setTouched] = useState({});

  const touch = (name) => () => setTouched((t) => ({ ...t, [name]: true }));

  const a = validate("amount", amount, unit);
  const r = validate("rate", rate, unit);
  const t = validate("tenure", tenure, unit);
  const allValid = !a.error && !r.error && !t.error;

  const result = useMemo(
    () => (allValid ? calculateEMI(a.value, r.value, t.value) : null),
    [allValid, a.value, r.value, t.value]
  );

  const interestShare = result ? (result.totalInterest / result.totalPayment) * 100 : 0;

  return (
    <section className="emi" aria-labelledby="emi-title">
      <form className="emi-inputs" onSubmit={(e) => e.preventDefault()} noValidate>
        <h1 id="emi-title">Loan EMI calculator</h1>

        <Field
          id="amount"
          label="Loan amount"
          prefix="₹"
          hint="₹10,000 to ₹10 crore"
          value={amount}
          onChange={setAmount}
          onBlur={touch("amount")}
          error={touched.amount && a.error}
        />
        <Field
          id="rate"
          label="Interest rate (per year)"
          suffix="%"
          hint="1% to 40%"
          value={rate}
          onChange={setRate}
          onBlur={touch("rate")}
          error={touched.rate && r.error}
        />
        <Field
          id="tenure"
          label="Loan tenure"
          hint={unit === "years" ? "Up to 30 years" : "Up to 360 months"}
          value={tenure}
          onChange={setTenure}
          onBlur={touch("tenure")}
          error={touched.tenure && t.error}
        >
          <div className="unit" role="group" aria-label="Tenure unit">
            {["years", "months"].map((u) => (
              <button
                key={u}
                type="button"
                aria-pressed={unit === u}
                onClick={() => setUnit(u)}
              >
                {u === "years" ? "Yr" : "Mo"}
              </button>
            ))}
          </div>
        </Field>
      </form>

      <div className="emi-result" aria-live="polite">
        {result ? (
          <>
            <p className="label">Monthly EMI</p>
            <p className="big">{inr.format(result.emi)}</p>

            <div
              className="split"
              role="img"
              aria-label={`${(100 - interestShare).toFixed(0)}% principal, ${interestShare.toFixed(0)}% interest`}
            >
              <span className="principal" style={{ width: `${100 - interestShare}%` }} />
              <span className="interest" style={{ width: `${interestShare}%` }} />
            </div>

            <dl>
              <div>
                <dt><i className="dot principal" /> Principal</dt>
                <dd>{inr.format(a.value)}</dd>
              </div>
              <div>
                <dt><i className="dot interest" /> Total interest</dt>
                <dd>{inr.format(result.totalInterest)}</dd>
              </div>
              <div className="total">
                <dt>Total payable</dt>
                <dd>{inr.format(result.totalPayment)}</dd>
              </div>
            </dl>
          </>
        ) : (
          <p className="empty">Fix the highlighted fields to see your EMI.</p>
        )}
      </div>
    </section>
  );
}
