export interface Transactions {
    id: string;
    title : string;
    amount: number;
    category: 'food' | 'rent' | 'salary' | 'entertainment' | 'other';
    type: 'income' | 'expense';
    createdAt: string;  
    date : string;
}

export interface menuItems {
    name : string;
    href: string;
    icon: React.ReactNode;
}

export interface categorySelect {
    category : string[]; 
}
