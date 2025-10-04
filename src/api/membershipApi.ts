import { MembershipPlan } from "../types/types";

let memberships: MembershipPlan[] = [
    {
        id: 1,
        name: "Basic Plan",
        price: 9.99,
        validity: 30,
        description: "Basic membership with limited features.",
        purchases: 120,
        rating: 4.2,
        reviewCount: 15,
    },
    {
        id: 2,
        name: "Pro Plan",
        price: 29.99,
        validity: 90,
        description: "Pro membership with all advanced features.",
        purchases: 85,
        rating: 4.8,
        reviewCount: 40,
    },
];

export const membershipApi = {
    getMemberships: async (): Promise<MembershipPlan[]> => {
        return new Promise((resolve) => setTimeout(() => resolve([...memberships]), 800));
    },

    addMembership: async (plan: Omit<MembershipPlan, "id">): Promise<MembershipPlan> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newPlan = { ...plan, id: Math.floor(Math.random() * 10000) };
                memberships.push(newPlan);
                resolve(newPlan);
            }, 800);
        });
    },

    updateMembership: async (plan: MembershipPlan): Promise<MembershipPlan> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                memberships = memberships.map((p) => (p.id === plan.id ? plan : p));
                resolve(plan);
            }, 800);
        });
    },

    deleteMembership: async (id: number): Promise<{ id: number }> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                memberships = memberships.filter((p) => p.id !== id);
                resolve({ id });
            }, 800);
        });
    },
};
