import { useMemo, useState } from "react";
import { Calculator, IndianRupee, Percent, CalendarDays, RotateCcw, Info } from "lucide-react";
import { Field } from "./components/Field";
import { calculateEMI } from "./utils/calculateEMI";

const currency = new Intl.NumberFormat("en-IN", {
   style: "currency",
   currency: "INR",
   maximumFractionDigits: 0,
});

export default function App() {
   const [amount, setAmount] = useState("1000000");
   const [rate, setRate] = useState("8.5");
   const [years, setYears] = useState("20");

   const errors = {
      amount: amount === "" || Number(amount) <= 0 ? "Enter a loan amount greater than 0." : Number(amount) > 1000000000 ? "Amount must be ₹1,00,00,00,000 or less." : "",
      rate: rate === "" || Number(rate) < 0 ? "Enter an interest rate of 0% or more." : Number(rate) > 50 ? "Interest rate must be 50% or less." : "",
      years: years === "" || Number(years) <= 0 ? "Enter a tenure greater than 0." : Number(years) > 40 ? "Tenure must be 40 years or less." : "",
   };

   const result = useMemo(() => {
      if (errors.amount || errors.rate || errors.years) return null;
      return calculateEMI(Number(amount), Number(rate), Number(years) * 12);
   }, [amount, rate, years, errors.amount, errors.rate, errors.years]);

   const principal = Number(amount) || 0;
   const total = result?.totalPayment || 0;
   const interestShare = total > 0 ? (result.totalInterest / total) * 100 : 0;

   function reset() {
      setAmount("1000000");
      setRate("8.5");
      setYears("20");
   }

   return (
      <main className="page-shell">
         <header className="topbar">
            <a className="brand" href="#" aria-label="EMI calculator home">
               <span className="brand-icon">
                  <Calculator size={19} />
               </span>
               <span>
                  fin<span className="brand-accent">calc</span>
               </span>
            </a>
            <span className="topbar-note">PERSONAL FINANCE TOOL</span>
         </header>

         <section className="intro">
            <div className="eyebrow">
               <span /> SIMPLE. CLEAR. INSTANT.
            </div>
            <h1>
               Loan EMI <span>Calculator</span>
            </h1>
            <p>Plan your repayments with confidence. Adjust the details below to see your monthly EMI and total interest.</p>
         </section>

         <section className="calculator-card" aria-label="Loan EMI calculator">
            <div className="form-panel">
               <div className="panel-title">
                  <div>
                     <h2>Loan details</h2>
                     <p>Enter your loan information</p>
                  </div>
                  <button className="reset-button" type="button" onClick={reset}>
                     <RotateCcw size={14} /> Reset
                  </button>
               </div>

               <Field label="Loan amount" icon={IndianRupee} value={amount} onChange={setAmount} min="1" max="1000000000" step="1000" hint="How much do you want to borrow?" error={errors.amount} />
               <Field
                  label="Annual interest rate"
                  icon={Percent}
                  value={rate}
                  onChange={setRate}
                  min="0"
                  max="50"
                  step="0.05"
                  suffix="% p.a."
                  hint="Your lender's yearly interest rate"
                  error={errors.rate}
               />
               <Field label="Loan tenure" icon={CalendarDays} value={years} onChange={setYears} min="1" max="40" step="1" suffix="years" hint="Repayment period (1–40 years)" error={errors.years} />

               <div className="assumption">
                  <Info size={15} /> Calculations assume a fixed interest rate and monthly repayments.
               </div>
            </div>

            <div className="result-panel">
               <div className="result-kicker">YOUR MONTHLY REPAYMENT</div>
               <div className="emi-value">{result ? currency.format(result.emi) : "—"}</div>
               <p className="result-caption">Estimated monthly EMI</p>

               <div className="result-divider" />
               <div className="breakdown-row">
                  <span>Principal amount</span>
                  <strong>{currency.format(principal)}</strong>
               </div>
               <div className="breakdown-row">
                  <span>Total interest</span>
                  <strong>{result ? currency.format(result.totalInterest) : "—"}</strong>
               </div>
               <div className="breakdown-row total-row">
                  <span>Total payment</span>
                  <strong>{result ? currency.format(result.totalPayment) : "—"}</strong>
               </div>

               <div className="visual-breakdown">
                  <div className="bar-labels">
                     <span>Payment breakdown</span>
                     <span>{result ? `${interestShare.toFixed(1)}% interest` : "—"}</span>
                  </div>
                  <div className="progress-track">
                     <div className="principal-bar" style={{ width: `${result ? 100 - interestShare : 0}%` }} />
                     <div className="interest-bar" style={{ width: `${result ? interestShare : 0}%` }} />
                  </div>
                  <div className="legend">
                     <span>
                        <i className="dot principal-dot" /> Principal
                     </span>
                     <span>
                        <i className="dot interest-dot" /> Interest
                     </span>
                  </div>
               </div>
               <div className="result-footnote">This is an estimate. Actual figures may vary by lender, fees, and repayment terms.</div>
            </div>
         </section>
         <footer>
            Built for smarter borrowing <span>·</span> Loan EMI Calculator
         </footer>
      </main>
   );
}
