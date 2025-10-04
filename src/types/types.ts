import { LucideProps } from 'lucide-react';

export interface MembershipPlan {
    id: number;
    name: string;
    price: number;
    validity: number;
    description: string;
    purchases: number;
    rating: number;
    reviewCount: number;
}

export interface Feature {
    name: string;
    icon: React.FC<LucideProps>;
    description: string;
}

export interface ProfileData {
    fullName: string;
    password?: string;
}
