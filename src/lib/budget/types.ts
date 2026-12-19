export type TxType = "income" | "expense";

export type Category = {
  id: string;
  name: string;
  type: TxType;
};

export type Transaction = {
  id: string;
  type: TxType;
  amountCents: number;
  categoryId: string;
  note: string;
  date: string;
  /** True when the entry belongs to the month and has no day. */
  monthOnly?: boolean;
};
