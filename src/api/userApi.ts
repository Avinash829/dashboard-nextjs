// src/api/userApi.ts
import { User } from "../components/User/UserData";

const mockUsers: User[] = [
    { id: 1, username: "john_doe", email: "john@example.com", sites: 5 },
    { id: 2, username: "jane_smith", email: "jane@example.com", sites: 12 },
    { id: 3, username: "alice_w", email: "alice@example.com", sites: 7 },
    { id: 4, username: "mark_dev", email: "mark@example.com", sites: 2 },
    { id: 5, username: "emma_c", email: "emma@example.com", sites: 15 },
    { id: 6, username: "ryan_k", email: "ryan@example.com", sites: 9 },
    { id: 7, username: "sarah_p", email: "sarah@example.com", sites: 3 },
    { id: 8, username: "tom_admin", email: "tom@example.com", sites: 20 },
    { id: 9, username: "lucas_b", email: "lucas@example.com", sites: 11 },
    { id: 10, username: "mia_k", email: "mia@example.com", sites: 8 },
    { id: 11, username: "noah_r", email: "noah@example.com", sites: 6 },
    { id: 12, username: "olivia_m", email: "olivia@example.com", sites: 18 },
    { id: 13, username: "liam_t", email: "liam@example.com", sites: 10 },
    { id: 14, username: "ava_s", email: "ava@example.com", sites: 4 },
    { id: 15, username: "ethan_w", email: "ethan@example.com", sites: 16 },
    { id: 16, username: "sophia_h", email: "sophia@example.com", sites: 13 },
    { id: 17, username: "mason_j", email: "mason@example.com", sites: 9 },
    { id: 18, username: "isabella_v", email: "isabella@example.com", sites: 5 },
    { id: 19, username: "logan_k", email: "logan@example.com", sites: 7 },
    { id: 20, username: "amelia_p", email: "amelia@example.com", sites: 14 },
    { id: 21, username: "james_l", email: "james@example.com", sites: 2 },
    { id: 22, username: "harper_c", email: "harper@example.com", sites: 11 },
    { id: 23, username: "benjamin_n", email: "benjamin@example.com", sites: 8 },
    { id: 24, username: "ella_d", email: "ella@example.com", sites: 19 },
    { id: 25, username: "elijah_f", email: "elijah@example.com", sites: 12 },
    { id: 26, username: "scarlett_g", email: "scarlett@example.com", sites: 3 },
    { id: 27, username: "alexander_z", email: "alexander@example.com", sites: 15 },
    { id: 28, username: "chloe_x", email: "chloe@example.com", sites: 6 },
    { id: 29, username: "william_y", email: "william@example.com", sites: 20 },
    { id: 30, username: "grace_u", email: "grace@example.com", sites: 17 },
    { id: 31, username: "henry_o", email: "henry@example.com", sites: 10 },
    { id: 32, username: "victoria_b", email: "victoria@example.com", sites: 5 },
    { id: 33, username: "daniel_p", email: "daniel@example.com", sites: 8 },
    { id: 34, username: "zoe_v", email: "zoe@example.com", sites: 13 },
    { id: 35, username: "michael_q", email: "michael@example.com", sites: 7 },
    { id: 36, username: "lily_n", email: "lily@example.com", sites: 18 },
    { id: 37, username: "jacob_m", email: "jacob@example.com", sites: 11 },
    { id: 38, username: "aria_h", email: "aria@example.com", sites: 4 },
    { id: 39, username: "david_f", email: "david@example.com", sites: 16 },
    { id: 40, username: "sofia_g", email: "sofia@example.com", sites: 14 },
    { id: 41, username: "jackson_d", email: "jackson@example.com", sites: 9 },
    { id: 42, username: "camila_t", email: "camila@example.com", sites: 6 },
    { id: 43, username: "sebastian_r", email: "sebastian@example.com", sites: 19 },
    { id: 44, username: "madison_w", email: "madison@example.com", sites: 12 },
    { id: 45, username: "carter_s", email: "carter@example.com", sites: 5 },
    { id: 46, username: "penelope_a", email: "penelope@example.com", sites: 7 },
    { id: 47, username: "owen_j", email: "owen@example.com", sites: 15 },
    { id: 48, username: "layla_k", email: "layla@example.com", sites: 8 },
    { id: 49, username: "matthew_c", email: "matthew@example.com", sites: 20 },
    { id: 50, username: "nora_l", email: "nora@example.com", sites: 9 },
];

export const userApi = {
    getUsers: async (): Promise<User[]> => {
        return new Promise((resolve) => {
            setTimeout(() => resolve(mockUsers), 800);
        });
    },

    addUser: async (user: Omit<User, "id">): Promise<User> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const newUser = { ...user, id: Math.floor(Math.random() * 10000) };
                mockUsers.push(newUser);
                resolve(newUser);
            }, 800);
        });
    },

    updateUser: async (user: User): Promise<User> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const index = mockUsers.findIndex((u) => u.id === user.id);
                if (index !== -1) mockUsers[index] = user;
                resolve(user);
            }, 800);
        });
    },

    deleteUser: async (id: number): Promise<{ id: number }> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const index = mockUsers.findIndex((u) => u.id === id);
                if (index !== -1) mockUsers.splice(index, 1);
                resolve({ id });
            }, 800);
        });
    },
};
