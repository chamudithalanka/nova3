export interface LinenType {
  id: string;
  name: string;
  colorClass: string; // Tailwind bg color class for the badge
}

export interface Transaction {
  id: string;
  linenTypeId: string;
  amount: number; // Positive for ADD, Negative for REMOVE
  timestamp: number;
}

export interface DailyStats {
  totalIn: number;
  totalOut: number;
  balance: number;
  transactions: number[]; // Just the amounts for display, e.g., [10, 20, -5]
}
