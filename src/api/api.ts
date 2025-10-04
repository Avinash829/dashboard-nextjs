import { MembershipPlan, ProfileData } from '../types/types';

export const api = {
    login: async (email: string, password: string): Promise<{ token: string }> => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === 'admin@webvius.com' && password === 'password') {
                    resolve({ token: 'your_secure_token_here' });
                } else {
                    reject(new Error('Invalid credentials from server.'));
                }
            }, 1000);
        });
    },
    getMemberships: async (): Promise<MembershipPlan[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                        id: 1,
                        name: 'Basic Plan',
                        purchases: 782,
                        rating: 4.5,
                        reviewCount: 120,
                        price: 9.99,
                        validity: 30,
                        description: 'Basic access to essential features for personal use.',
                    },
                    {
                        id: 2,
                        name: 'Pro Plan',
                        purchases: 475,
                        rating: 4.8,
                        reviewCount: 250,
                        price: 29.99,
                        validity: 90,
                        description: 'Advanced features for growing businesses and teams.',
                    },
                    {
                        id: 3,
                        name: 'Enterprise Plan',
                        purchases: 120,
                        rating: 5.0,
                        reviewCount: 80,
                        price: 99.99,
                        validity: 365,
                        description: 'Full access with priority support and enterprise-grade features.',
                    },
                ]);
            }, 1500);

        });
    },
    addMembership: async (planData: Omit<MembershipPlan, 'id'>): Promise<MembershipPlan> => {
        return new Promise((resolve) => {
            setTimeout(() => resolve({ ...planData, id: Date.now() }), 1000);
        });
    },
    updateMembership: async (planData: MembershipPlan): Promise<MembershipPlan> => {
        return new Promise((resolve) => setTimeout(() => resolve(planData), 1000));
    },
    deleteMembership: async (planId: number): Promise<{ id: number }> => {
        return new Promise((resolve) => setTimeout(() => resolve({ id: planId }), 1000));
    },
    updateProfile: async (profileData: ProfileData): Promise<{ message: string }> => {
        return new Promise((resolve) => setTimeout(() => resolve({ message: 'Profile updated successfully!' }), 1500));
    },
};
