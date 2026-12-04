// Payment methods the customer can choose. No payment details are ever stored or shown on the website:
// the shop sends them to each customer by e-mail after the order, because they change.
export const PAY_METHODS = ['bank', 'card', 'applepay', 'googlepay', 'crypto'] as const;
export type PayMethod = (typeof PAY_METHODS)[number];
export const asPayMethod = (v: unknown): PayMethod | '' => (PAY_METHODS.includes(v as PayMethod) ? (v as PayMethod) : '');
