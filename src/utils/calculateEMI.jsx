export function calculateEMI(principal, annualRate, tenureMonths) {
   if (!principal || !tenureMonths) return { emi: 0, totalPayment: 0, totalInterest: 0 };

   const monthlyRate = annualRate / 12 / 100;
   const emi = monthlyRate === 0 ? principal / tenureMonths : (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);

   const totalPayment = emi * tenureMonths;
   return { emi, totalPayment, totalInterest: totalPayment - principal };
}
