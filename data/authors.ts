export interface Author {
  name: string;
  role: string;
  /** Path under /public to a square portrait. Without it the profile shows initials. */
  portrait?: string;
  about: string[];
  expertise: { icon: "calculator" | "percent" | "house" | "book"; label: string }[];
  editorialApproach: string;
}

export const emmaCarter: Author = {
  name: "Emma Carter",
  role: "Finance & Loan Content Writer",
  // Add a real photo at public/images/authors/emma-carter.webp and set:
  // portrait: "/images/authors/emma-carter.webp",
  about: [
    "Hi, I'm Emma Carter, a finance content writer at LoanCalm. I specialize in loan calculations, interest rates, and personal finance, with a focus on creating clear and practical guides that help readers make informed borrowing decisions.",
    "My goal is to simplify complex loan topics and provide reliable, easy-to-understand information for students, homebuyers, and anyone planning a loan.",
  ],
  expertise: [
    { icon: "calculator", label: "Loan Calculations" },
    { icon: "percent", label: "Interest Rates" },
    { icon: "house", label: "Mortgage Planning" },
    { icon: "book", label: "Personal Finance Guides" },
  ],
  editorialApproach:
    "I focus on accuracy, clarity, and practical examples to make financial topics simple, helpful, and trustworthy for every reader.",
};
