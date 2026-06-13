export type Category = 'Books' | 'Gadgets' | 'Accessories' | 'Other';
export type Status = 'Lost' | 'Found';

export interface Item {
  id: string;
  title: string;
  description: string;
  category: Category;
  status: Status;
  contact: string;
  createdAt: number;
  resolved: boolean;
  authorId: string;
}
