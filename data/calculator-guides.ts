import { calculateLoan, estimateApr, formatDuration } from "@/lib/loan-math";
import { formatCurrency, formatPercent } from "@/lib/format";
import type { GuidePage, Source } from "@/types/content";

/*
 * Step-by-step guides to using the site's calculators (listed at /guides).
 * Every worked number is computed with the calculator's own functions and the
 * calculators' default example values, so the text always matches the tools.
 */

const CFPB_LOANS: Source = {
  title: "Consumer tools: loans, credit and mortgages",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/",
};
const CFPB_MORTGAGES: Source = {
  title: "Mortgages: tools and answers",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/mortgages/",
};
const CFPB_AUTO: Source = {
  title: "Auto loans: tools and answers",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/auto-loans/",
};
const STUDENTAID_REPAY: Source = {
  title: "Repaying your federal student loans",
  publisher: "Federal Student Aid, U.S. Department of Education",
  url: "https://studentaid.gov/manage-loans/repayment",
};
const REG_Z: Source = {
  title: "Regulation Z (Truth in Lending), 12 CFR Part 1026",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/rules-policy/regulations/1026/",
};

const $ = formatCurrency;
const pct = (n: number) => formatPercent(n);

// Loan calculator default: 25,000 at 7.5% for 5 years.
const general = calculateLoan(25_000, 7.5, 60);
const general3y = calculateLoan(25_000, 7.5, 36);

// Mortgage default: 400,000 home, 80,000 down, 6.5%, 30 years.
const mortgage30 = calculateLoan(320_000, 6.5, 360);
const mortgage15 = calculateLoan(320_000, 6.5, 180);
const mortgageLessDown = calculateLoan(360_000, 6.5, 360);

// Auto default: 35,000 vehicle, 5,000 down and trade-in, 7%, 60 months.
const auto48 = calculateLoan(30_000, 7, 48);
const auto60 = calculateLoan(30_000, 7, 60);
const auto72 = calculateLoan(30_000, 7, 72);

// Personal default: 15,000 at 12% for 36 months with a 3% fee.
const personal = calculateLoan(15_000, 12, 36);
const personalFee = 15_000 * 0.03;
const personalApr = estimateApr(15_000, 12, 36, personalFee);

// Student default: 30,000 at 6% for 10 years, then with 100 extra a month.
const student = calculateLoan(30_000, 6, 120);
const studentExtra = calculateLoan(30_000, 6, 120, 100);

// Comparing offers: same 20,000 over 4 years.
const offerA = calculateLoan(20_000, 8.9, 48);
const offerB = calculateLoan(20_000, 7.9, 48);
const offerBFee = 20_000 * 0.04;
const offerBApr = estimateApr(20_000, 7.9, 48, offerBFee);
const offerC = calculateLoan(20_000, 8.9, 60);

export const calculatorGuides: GuidePage[] = [
  {
    slug: "how-to-use-the-loan-calculator",
    title: "How to Use the Loan Calculator",
    metaTitle: "How to Use the Loan Calculator: Step-by-Step Guide",
    metaDescription:
      "A step-by-step guide to the LoanCalm loan calculator: what to enter for loan amount, interest rate and term, how extra payments work, and how to read the results and amortization schedule.",
    intro:
      "The loan calculator works out the monthly payment, total interest and full repayment schedule for any fixed-rate loan. This guide walks through each field, then shows how to read every number in the results.",
    sections: [
      {
        heading: "Step 1: Enter the loan amount",
        paragraphs: [
          "Type the amount you plan to borrow. This is the principal: the money the lender pays out, not the total you will repay. Commas are optional, so 25000 and 25,000 both work.",
          "If you are buying something with a deposit, enter only the part you will finance. The mortgage and auto calculators have a separate down payment field that does this subtraction for you.",
        ],
      },
      {
        heading: "Step 2: Enter the annual interest rate",
        paragraphs: [
          "Use the yearly interest rate from your loan offer, as a percentage. For 7.5%, type 7.5. Enter 0 for an interest-free loan and the calculator simply divides the amount by the number of payments.",
          "Use the interest rate, not the APR. The APR includes fees, so entering it here would overstate your payment. If you only have an APR, the result is a rough upper estimate.",
        ],
      },
      {
        heading: "Step 3: Choose the loan term",
        paragraphs: [
          "Enter how long you have to repay the loan and pick Years or Months. Car and personal loans are usually quoted in months (36, 48, 60), mortgages and student loans in years.",
          `A shorter term means a higher payment but less interest. With ${$(25_000)} at 7.5%, a 5-year term costs ${$(general.scheduledPayment)} a month and ${$(general.totalInterest)} in interest, while 3 years costs ${$(general3y.scheduledPayment)} a month but only ${$(general3y.totalInterest)} in interest.`,
        ],
      },
      {
        heading: "Step 4 (optional): Add an extra monthly payment",
        paragraphs: [
          "Open “Extra monthly payment” to enter an amount you plan to pay on top of the required payment each month. The calculator applies it to principal, so the loan ends sooner and costs less interest.",
          "When you add an extra payment, a note under the results shows how much interest you save and how much sooner the loan is paid off. Check with your lender that extra payments go to principal and that there is no prepayment penalty.",
        ],
      },
      {
        heading: "Step 5: Read the results",
        paragraphs: [
          "Results update as you type, and “Calculate loan” also checks every field and shows any errors. “Reset” restores the example values.",
          `With the example values of ${$(25_000)} at 7.5% for 5 years, you will see:`,
        ],
        list: [
          `Monthly payment: ${$(general.scheduledPayment)}, the amount due each month.`,
          `Amount borrowed: ${$(25_000)}, the principal you entered.`,
          `Total interest: ${$(general.totalInterest)}, what the loan costs you over its life.`,
          `Total payments: ${$(general.totalPaid)}, principal plus interest.`,
          `Payoff duration: ${formatDuration(general.payoffMonths)}, which gets shorter when you add extra payments.`,
          "A bar showing what share of everything you pay is principal and what share is interest.",
        ],
      },
      {
        heading: "Step 6: Check the method and the schedule",
        paragraphs: [
          "Open “How this was calculated” to see the formula, the monthly rate and the number of payments used, so you can check the result yourself.",
          "Select “View amortization schedule” to see every payment split into interest and principal, with the remaining balance after each one. Switch to the yearly view for a shorter summary. Early payments are mostly interest; later payments are mostly principal.",
        ],
      },
      {
        heading: "Calculators for other loans and countries",
        paragraphs: [
          "The mortgage, auto, personal and student loan calculators use the same math with fields suited to each loan, such as a down payment or an origination fee. Each one has its own guide on this page.",
          "If you borrow in Europe, choose your country at the top of the home page. Country calculators use the local currency and let you choose how often you repay: monthly, fortnightly, weekly or quarterly.",
        ],
      },
    ],
    relatedCalculators: ["/"],
    sources: [CFPB_LOANS, REG_Z],
    published: "2026-12-21",
    updated: "2026-12-21",
  },
  {
    slug: "how-to-use-the-mortgage-calculator",
    title: "How to Use the Mortgage Loan Calculator",
    metaTitle: "How to Use the Mortgage Calculator: Home Price, Down Payment and Term",
    metaDescription:
      "How to use the LoanCalm mortgage calculator: enter the home price, down payment, rate and term, read the monthly principal and interest, and compare 15-year and 30-year mortgages.",
    intro:
      "The mortgage calculator estimates the principal and interest part of a fixed-rate mortgage payment. Enter the home price and your down payment, and it works out the loan amount for you.",
    sections: [
      {
        heading: "What to enter",
        paragraphs: ["The calculator asks for four things:"],
        list: [
          "Home price: the purchase price of the home.",
          "Down payment: the cash you put down. The calculator subtracts it from the price to get the amount you borrow. Leave it blank for none.",
          "Interest rate: the annual rate on your mortgage offer, not the APR.",
          "Loan term: usually 30 or 15 years.",
        ],
      },
      {
        heading: "Reading the result",
        paragraphs: [
          `With the example values, a ${$(400_000)} home with ${$(80_000)} down at 6.5% for 30 years, you borrow ${$(320_000)} and the monthly payment is ${$(mortgage30.scheduledPayment)}. Over 30 years you would pay ${$(mortgage30.totalInterest)} in interest.`,
          "The results also show your down payment as a percentage of the price. Many conventional loans require private mortgage insurance (PMI) when you put down less than 20%.",
        ],
      },
      {
        heading: "What the payment leaves out",
        paragraphs: [
          "The result is principal and interest only. Your actual monthly housing payment is usually higher, because lenders often collect these through escrow:",
        ],
        list: [
          "Property tax",
          "Homeowners insurance",
          "Mortgage insurance (PMI) if your down payment is under 20%",
          "HOA or condo dues, paid separately",
        ],
      },
      {
        heading: "Compare a 15-year and a 30-year mortgage",
        paragraphs: [
          `Change the term to see the trade-off. On the same ${$(320_000)} loan at 6.5%, a 15-year term costs ${$(mortgage15.scheduledPayment)} a month and ${$(mortgage15.totalInterest)} in total interest, against ${$(mortgage30.scheduledPayment)} a month and ${$(mortgage30.totalInterest)} for 30 years.`,
          "In practice, 15-year mortgages often come with a lower rate too, so enter the rate from each offer rather than reusing one rate.",
        ],
      },
      {
        heading: "Test a different down payment",
        paragraphs: [
          `Lower the down payment to ${$(40_000)} and the loan rises to ${$(360_000)}, with a monthly payment of ${$(mortgageLessDown.scheduledPayment)}. Running a few amounts shows how much cash up front changes the monthly cost.`,
          "Open “Extra monthly payment” to see how paying a little more each month shortens a 30-year mortgage, then use the amortization schedule to see the balance year by year.",
        ],
      },
    ],
    relatedCalculators: ["/mortgage-loan-calculator"],
    sources: [CFPB_MORTGAGES, REG_Z],
    published: "2026-12-21",
    updated: "2026-12-21",
  },
  {
    slug: "how-to-use-the-auto-loan-calculator",
    title: "How to Use the Auto Loan Calculator",
    metaTitle: "How to Use the Auto Loan Calculator: Price, Trade-In and Term",
    metaDescription:
      "How to use the LoanCalm auto loan calculator: what to include in the vehicle price, how to enter a trade-in, and how 48, 60 and 72-month car loan terms change your payment and interest.",
    intro:
      "The auto loan calculator estimates your monthly car payment. The two fields people most often get wrong are the vehicle price and the trade-in, so this guide starts there.",
    sections: [
      {
        heading: "Vehicle price: include what you finance",
        paragraphs: [
          "Enter the price including any sales tax, registration and dealer fees that you will roll into the loan. If you pay those in cash, leave them out.",
        ],
      },
      {
        heading: "Down payment and trade-in",
        paragraphs: [
          "Enter your cash down payment plus the trade-in value of your current car. If you still owe money on the trade-in, subtract what you owe. If you owe more than the car is worth, the difference usually gets added to the new loan, so enter it as a larger vehicle price instead.",
          `With the example values, a ${$(35_000)} vehicle with ${$(5_000)} down, you finance ${$(30_000)}.`,
        ],
      },
      {
        heading: "Rate and term",
        paragraphs: [
          "Enter the annual interest rate from the dealer or lender and the term in months. Dealers often quote the payment first; ask for the rate and the term too, so you can check the payment here.",
        ],
      },
      {
        heading: "Compare 48, 60 and 72 months",
        paragraphs: [`On ${$(30_000)} at 7%, the term changes the cost like this:`],
        list: [
          `48 months: ${$(auto48.scheduledPayment)} a month, ${$(auto48.totalInterest)} in interest`,
          `60 months: ${$(auto60.scheduledPayment)} a month, ${$(auto60.totalInterest)} in interest`,
          `72 months: ${$(auto72.scheduledPayment)} a month, ${$(auto72.totalInterest)} in interest`,
        ],
      },
      {
        heading: "Watch the balance against the car’s value",
        paragraphs: [
          "Cars lose value fastest in the first years. Open the amortization schedule to see your remaining balance by month or year. On a long term with a small down payment, you may owe more than the car is worth for a while, which matters if you sell or trade it in early.",
          "The payment excludes insurance, maintenance and any add-ons you did not include in the price.",
        ],
      },
    ],
    relatedCalculators: ["/auto-loan-calculator"],
    sources: [CFPB_AUTO],
    published: "2026-12-21",
    updated: "2026-12-21",
  },
  {
    slug: "how-to-use-the-personal-loan-calculator",
    title: "How to Use the Personal Loan Calculator",
    metaTitle: "How to Use the Personal Loan Calculator: Fees and Estimated APR",
    metaDescription:
      "How to use the LoanCalm personal loan calculator: enter the loan amount, rate, term and origination fee, and read the monthly payment, total cost and estimated APR.",
    intro:
      "The personal loan calculator works like the main loan calculator with one addition: an origination fee field. Enter the fee and it estimates the APR, which is the better number for comparing offers.",
    sections: [
      {
        heading: "What to enter",
        list: [
          "Loan amount: the amount on the loan offer, before any fee is taken off.",
          "Interest rate: the annual rate on the offer.",
          "Loan term: personal loans are usually 24 to 60 months.",
          "Origination fee (optional): the upfront fee as a percentage of the loan.",
        ],
        paragraphs: ["The calculator has four fields:"],
      },
      {
        heading: "How the fee is handled",
        paragraphs: [
          `Most lenders deduct the origination fee from the money they send you. On a ${$(15_000)} loan with a 3% fee, you repay ${$(15_000)} but receive ${$(15_000 - personalFee)}. The monthly payment is the same either way: ${$(personal.scheduledPayment)} at 12% over 36 months.`,
        ],
      },
      {
        heading: "Reading the estimated APR",
        paragraphs: [
          `Because you receive less than you repay, the true yearly cost is higher than the interest rate. In this example the estimated APR is ${pct(personalApr)}, against a 12% interest rate. Open “How this was calculated” to see the fee amount and the cash you actually receive.`,
          "Use the APR to compare offers with different fees. A loan with a lower rate but a high fee can cost more than one with a slightly higher rate and no fee.",
        ],
      },
      {
        heading: "Things the calculator leaves out",
        paragraphs: [
          "Late fees and optional add-ons such as payment protection insurance are not included. If an offer bundles insurance into the payment, ask for the price without it so you can compare like with like.",
        ],
      },
    ],
    relatedCalculators: ["/personal-loan-calculator"],
    sources: [REG_Z, CFPB_LOANS],
    published: "2026-12-21",
    updated: "2026-12-21",
  },
  {
    slug: "how-to-use-the-student-loan-calculator",
    title: "How to Use the Student Loan Calculator",
    metaTitle: "How to Use the Student Loan Calculator: Balance, Term and Extra Payments",
    metaDescription:
      "How to use the LoanCalm student loan calculator: which balance to enter, how the 10-year standard term works, and how extra payments shorten repayment and cut interest.",
    intro:
      "The student loan calculator estimates a fixed monthly payment for a student loan, like a standard repayment plan. Here is what to enter and what the result does and does not cover.",
    sections: [
      {
        heading: "Which balance to enter",
        paragraphs: [
          "Enter the balance when repayment starts. If interest built up while you were in school or during a grace period and was added to the balance, include it. Your loan servicer’s statement shows the current balance.",
          "If you have several loans at different rates, run each one separately, or use the weighted average rate for a rough combined figure.",
        ],
      },
      {
        heading: "Rate and term",
        paragraphs: [
          `Enter the loan’s annual interest rate and the repayment term. The example uses 10 years, the length of the federal standard plan. ${$(30_000)} at 6% over 10 years costs ${$(student.scheduledPayment)} a month and ${$(student.totalInterest)} in interest.`,
        ],
      },
      {
        heading: "See the effect of paying extra",
        paragraphs: [
          `Open “Extra monthly payment” and enter, for example, ${$(100)}. The loan is then paid off in ${formatDuration(studentExtra.payoffMonths)} instead of 10 years, saving about ${$(studentExtra.interestSaved)} in interest.`,
          "Ask your servicer to apply extra payments to principal on the loan with the highest rate, rather than counting them as early payment of future bills.",
        ],
      },
      {
        heading: "What the calculator does not model",
        paragraphs: [
          "It assumes a fixed rate and level payments. Income-driven repayment plans, deferment, forbearance and loan forgiveness are not modeled, because those payments depend on your income and the plan’s rules. Use the Federal Student Aid loan simulator for those.",
        ],
      },
    ],
    relatedCalculators: ["/student-loan-calculator"],
    sources: [STUDENTAID_REPAY],
    published: "2026-12-21",
    updated: "2026-12-21",
  },
  {
    slug: "how-to-compare-loan-offers",
    title: "How to Compare Loan Offers With a Loan Calculator",
    metaTitle: "How to Compare Loan Offers With a Loan Calculator",
    metaDescription:
      "A simple method for comparing loan offers with a calculator: use the same amount and term, compare the APR and total cost, not just the monthly payment, with a worked example.",
    intro:
      "A calculator makes loan offers easy to compare, as long as you compare them the same way. This guide shows a simple method and a worked example with three offers.",
    sections: [
      {
        heading: "Use the same amount and term",
        paragraphs: [
          "Run every offer with the same loan amount and the same term. If one lender quotes 48 months and another 60, the longer loan will look cheaper per month even when it costs more overall.",
        ],
      },
      {
        heading: "Compare three numbers",
        list: [
          "Monthly payment: can you afford it comfortably?",
          "Total interest and total payments: what does the loan cost overall?",
          "APR: the yearly cost including fees, which the personal loan calculator estimates when you enter a fee.",
        ],
        paragraphs: ["For each offer, note:"],
      },
      {
        heading: "A worked example",
        paragraphs: [`Three offers for ${$(20_000)}:`],
        list: [
          `Offer A: 8.9% for 48 months, no fee. ${$(offerA.scheduledPayment)} a month, ${$(offerA.totalInterest)} in interest.`,
          `Offer B: 7.9% for 48 months with a 4% fee. ${$(offerB.scheduledPayment)} a month, ${$(offerB.totalInterest)} in interest, plus a ${$(offerBFee)} fee. Estimated APR ${pct(offerBApr)}.`,
          `Offer C: 8.9% for 60 months, no fee. ${$(offerC.scheduledPayment)} a month, ${$(offerC.totalInterest)} in interest.`,
        ],
      },
      {
        heading: "What the example shows",
        paragraphs: [
          `Offer B has the lowest rate, but once the fee is counted its interest and fee together come to ${$(offerB.totalInterest + offerBFee)}, against ${$(offerA.totalInterest)} for Offer A. Offer C has the lowest monthly payment only because it lasts a year longer, and it costs the most interest.`,
          "So compare offers on APR and total cost, then check that the monthly payment fits your budget.",
        ],
      },
      {
        heading: "Before you sign",
        list: [
          "Ask for the APR and all fees in writing. In the US, lenders must disclose the APR and finance charge under the Truth in Lending Act.",
          "Check for prepayment penalties if you plan to pay extra or pay off early.",
          "Confirm whether the rate is fixed. These calculators assume a fixed rate.",
        ],
        paragraphs: [],
      },
    ],
    relatedCalculators: ["/", "/personal-loan-calculator"],
    sources: [REG_Z, CFPB_LOANS],
    published: "2026-12-21",
    updated: "2026-12-21",
  },
];

export function getCalculatorGuide(slug: string) {
  return calculatorGuides.find((guide) => guide.slug === slug);
}
