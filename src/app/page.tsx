// "use client";
// import React from 'react';
// import {
//     LayoutDashboard, Users, Gem, Settings, Search, Bell, UserCircle, PlusCircle,
//     Edit, Trash2, Star, X, Globe, Hammer, ShieldCheck, RefreshCw, LogOut,
//     Loader2, type LucideProps
// } from 'lucide-react';
// import Cookies from 'js-cookie';

// // --- TYPE DEFINITIONS ---
// interface MembershipPlan {
//     id: number;
//     name: string;
//     purchases: number;
//     rating: number;
//     reviewCount: number;
// }

// interface Feature {
//     name: string;
//     icon: React.FC<LucideProps>;
//     description: string;
// }

// interface ProfileData {
//     fullName: string;
//     password?: string;
// }

// // --- API Service ---
// const api = {
//     login: async (email: string, password: string): Promise<{ token: string }> => {
//         console.log('API CALL: Logging in...');
//         return new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 if (email === 'admin@webvius.com' && password === 'password') {
//                     console.log('API RESPONSE: Login successful.');
//                     resolve({ token: 'your_secure_token_here' });
//                 } else {
//                     console.log('API RESPONSE: Login failed.');
//                     reject(new Error('Invalid credentials from server.'));
//                 }
//             }, 1000);
//         });
//     },
//     getMemberships: async (): Promise<MembershipPlan[]> => {
//         console.log('API CALL: Fetching memberships...');
//         return new Promise((resolve) => {
//             setTimeout(() => {
//                 console.log('API RESPONSE: Memberships fetched.');
//                 resolve([
//                     { id: 1, name: 'Basic Plan', purchases: 782, rating: 4.5, reviewCount: 120 },
//                     { id: 2, name: 'Pro Plan', purchases: 475, rating: 4.8, reviewCount: 250 },
//                     { id: 3, name: 'Enterprise Plan', purchases: 120, rating: 5.0, reviewCount: 80 },
//                 ]);
//             }, 1500);
//         });
//     },
//     addMembership: async (planData: Omit<MembershipPlan, 'id'>): Promise<MembershipPlan> => {
//         console.log('API CALL: Adding membership...', planData);
//         return new Promise((resolve) => {
//             setTimeout(() => {
//                 const newPlan = { ...planData, id: Date.now() };
//                 console.log('API RESPONSE: Membership added.', newPlan);
//                 resolve(newPlan);
//             }, 1000);
//         });
//     },
//     updateMembership: async (planData: MembershipPlan): Promise<MembershipPlan> => {
//         console.log('API CALL: Updating membership...', planData);
//         return new Promise((resolve) => {
//             setTimeout(() => {
//                 console.log('API RESPONSE: Membership updated.', planData);
//                 resolve(planData);
//             }, 1000);
//         });
//     },
//     deleteMembership: async (planId: number): Promise<{ id: number }> => {
//         console.log('API CALL: Deleting membership...', planId);
//         return new Promise((resolve) => {
//             setTimeout(() => {
//                 console.log('API RESPONSE: Membership deleted.', planId);
//                 resolve({ id: planId });
//             }, 1000);
//         });
//     },
//     updateProfile: async (profileData: ProfileData): Promise<{ message: string }> => {
//         console.log('API CALL: Updating profile...', profileData);
//         return new Promise((resolve) => {
//             setTimeout(() => {
//                 console.log('API RESPONSE: Profile updated.');
//                 resolve({ message: 'Profile updated successfully!' });
//             }, 1500);
//         });
//     }
// };

// // --- COMPONENT PROPS ---
// interface LoginPageProps { onLogin: () => void; }
// interface SidebarProps { active: string; setActive: React.Dispatch<React.SetStateAction<string>>; onLogout: () => void; }
// interface StarRatingProps { rating: number; }
// interface MembershipModalProps { onSave: (plan: MembershipPlan | Omit<MembershipPlan, 'id'>) => Promise<void>; onClose: () => void; plan: MembershipPlan | null; }
// interface ConfirmDeleteModalProps { onConfirm: () => void; onCancel: () => void; isLoading: boolean; }
// interface MainContentProps { activePage: string; }
// interface AdminPanelLayoutProps { onLogout: () => void; }


// const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
//     const [email, setEmail] = React.useState('admin@webvius.com');
//     const [password, setPassword] = React.useState('password');
//     const [error, setError] = React.useState('');
//     const [isLoading, setIsLoading] = React.useState(false);

//     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         setError('');
//         setIsLoading(true);
//         try {
//             await api.login(email, password);
//             onLogin();
//         } catch (err: any) {
//             setError(err.message);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     return (
//         <div className="relative flex items-center justify-center min-h-screen bg-[#111111] text-white font-sans overflow-hidden">
//             {/* Subtle Gradient Background */}
//             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.05)_0%,_rgba(17,17,17,0)_70%)]"></div>

//             <div className="relative w-full max-w-md p-8 space-y-8 bg-[linear-gradient(180deg,_rgba(255,255,255,0.06)_0%,_rgba(255,255,255,0))] rounded-xl border border-gray-800">
//                 <div className="text-center">
//                     <h1 className="text-3xl font-bold text-white mb-2">Webvius</h1>
//                     <p className="text-gray-400">Admin Panel Login</p>
//                 </div>
//                 <form className="space-y-6" onSubmit={handleSubmit}>
//                     <div>
//                         <label className="text-sm font-medium text-gray-400">Email Address</label>
//                         <input
//                             type="email"
//                             value={email}
//                             onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
//                             className="mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//                             required
//                         />
//                     </div>
//                     <div>
//                         <label className="text-sm font-medium text-gray-400">Password</label>
//                         <input
//                             type="password"
//                             value={password}
//                             onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
//                             className="mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//                             required
//                         />
//                     </div>
//                     {error && <p className="text-sm text-red-500 text-center">{error}</p>}
//                     <button type="submit" className="w-full px-6 py-3 rounded-lg bg-fuchsia-500 text-white font-semibold hover:bg-fuchsia-600 transition-colors flex items-center justify-center" disabled={isLoading}>
//                         {isLoading ? <Loader2 className="animate-spin" /> : 'Login'}
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// };

// const Sidebar: React.FC<SidebarProps> = ({ active, setActive, onLogout }) => {
//     const navItems = [
//         { icon: LayoutDashboard, label: 'Dashboard' },
//         { icon: Users, label: 'Membership' },
//         { icon: Gem, label: 'Features' },
//         { icon: Settings, label: 'Settings' },
//     ];

//     return (
//         <div className="w-64 bg-black p-6 flex flex-col justify-between h-screen fixed z-10">
//             <div>
//                 <div className="mb-12">
//                     <h1 className="text-2xl font-bold text-white">Webvius</h1>
//                 </div>
//                 <nav className="flex flex-col gap-4">
//                     {navItems.map((item) => (
//                         <button
//                             key={item.label}
//                             onClick={() => setActive(item.label)}
//                             className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${active === item.label
//                                 ? 'bg-fuchsia-500 text-white'
//                                 : 'text-gray-400 hover:bg-gray-800 hover:text-white'
//                                 }`}
//                         >
//                             <item.icon size={20} />
//                             <span>{item.label}</span>
//                         </button>
//                     ))}
//                 </nav>
//             </div>
//             <div>
//                 <button onClick={onLogout} className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-lg text-red-500 hover:bg-red-900/20 transition-colors duration-200">
//                     <LogOut size={20} />
//                     <span>Logout</span>
//                 </button>
//             </div>
//         </div>
//     );
// };

// const StarRating: React.FC<StarRatingProps> = ({ rating }) => {
//     const totalStars = 5;
//     const filledStars = Math.round(rating);
//     return (
//         <div className="flex items-center">
//             {[...Array(totalStars)].map((_, index) => (
//                 <Star
//                     key={index}
//                     size={16}
//                     className={index < filledStars ? 'text-yellow-400 fill-current' : 'text-gray-600'}
//                 />
//             ))}
//         </div>
//     );
// };

// const MembershipModal: React.FC<MembershipModalProps> = ({ onSave, onClose, plan }) => {
//     const [planName, setPlanName] = React.useState('');
//     const [isLoading, setIsLoading] = React.useState(false);
//     const isEditing = !!plan;

//     React.useEffect(() => {
//         if (isEditing) setPlanName(plan.name);
//         else setPlanName('');
//     }, [plan, isEditing]);

//     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         if (!planName.trim()) return;
//         setIsLoading(true);
//         const newPlanData = {
//             name: planName,
//             purchases: isEditing ? plan.purchases : 0,
//             rating: isEditing ? plan.rating : 0,
//             reviewCount: isEditing ? plan.reviewCount : 0,
//         };
//         await onSave(isEditing ? { ...plan, ...newPlanData } : newPlanData);
//         setIsLoading(false);
//     };

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
//             <div className="bg-[#1a1a1a] p-8 rounded-xl border border-gray-700 w-full max-w-md relative">
//                 <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white"><X size={24} /></button>
//                 <h2 className="text-2xl font-bold mb-6">{isEditing ? 'Update Membership' : 'Add New Membership'}</h2>
//                 <form onSubmit={handleSubmit}>
//                     <div className="mb-4">
//                         <label htmlFor="planName" className="block text-sm font-medium text-gray-400 mb-2">Plan Name</label>
//                         <input
//                             type="text"
//                             id="planName"
//                             value={planName}
//                             onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPlanName(e.target.value)}
//                             className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//                             required
//                         />
//                     </div>
//                     <div className="flex justify-end gap-4 mt-8">
//                         <button type="button" onClick={onClose} className="px-6 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors">Cancel</button>
//                         <button type="submit" className="px-6 py-2 rounded-lg bg-fuchsia-500 text-white font-semibold hover:bg-fuchsia-600 transition-colors flex items-center justify-center w-32" disabled={isLoading}>
//                             {isLoading ? <Loader2 className="animate-spin" /> : (isEditing ? 'Save Changes' : 'Add Plan')}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({ onConfirm, onCancel, isLoading }) => {
//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
//             <div className="bg-[#1a1a1a] p-8 rounded-xl border border-gray-700 w-full max-w-sm">
//                 <h2 className="text-xl font-bold mb-4">Are you sure?</h2>
//                 <p className="text-gray-400 mb-6">This will permanently delete the membership plan.</p>
//                 <div className="flex justify-end gap-4">
//                     <button onClick={onCancel} className="px-6 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors">Cancel</button>
//                     <button onClick={onConfirm} className="px-6 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors flex items-center justify-center w-24" disabled={isLoading}>
//                         {isLoading ? <Loader2 className="animate-spin" /> : 'Delete'}
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// const SettingsPage: React.FC = () => {
//     const [fullName, setFullName] = React.useState('Admin');
//     const [password, setPassword] = React.useState('');
//     const [isLoading, setIsLoading] = React.useState(false);
//     const [message, setMessage] = React.useState('');

//     const handleProfileUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         setIsLoading(true);
//         setMessage('');
//         try {
//             const response = await api.updateProfile({ fullName, password });
//             setMessage(response.message);
//             setPassword('');
//         } catch (err) {
//             setMessage('Failed to update profile.');
//         } finally {
//             setIsLoading(false);
//             setTimeout(() => setMessage(''), 3000);
//         }
//     };

//     return (
//         <div className="space-y-8 max-w-4xl mx-auto">
//             <div className="bg-black p-8 rounded-xl border border-gray-800">
//                 <h3 className="text-xl font-bold mb-6">Profile Settings</h3>
//                 <form onSubmit={handleProfileUpdate} className="space-y-6">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div>
//                             <label className="text-sm text-gray-400">Full Name</label>
//                             <input
//                                 type="text"
//                                 value={fullName}
//                                 onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFullName(e.target.value)}
//                                 className="mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//                             />
//                         </div>
//                         <div>
//                             <label className="text-sm text-gray-400">Email Address</label>
//                             <input type="email" value="admin@webvius.com" className="mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-lg py-2 px-4 text-gray-500 cursor-not-allowed" readOnly />
//                         </div>
//                     </div>
//                     <div>
//                         <label className="text-sm text-gray-400">New Password</label>
//                         <input
//                             type="password"
//                             placeholder="••••••••"
//                             value={password}
//                             onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
//                             className="mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//                         />
//                         <p className="text-xs text-gray-500 mt-1">Leave blank to keep current password.</p>
//                     </div>
//                     <div className="flex justify-end items-center pt-2 gap-4">
//                         {message && <p className="text-sm text-green-500">{message}</p>}
//                         <button type="submit" className="px-6 py-2 rounded-lg bg-fuchsia-500 text-white font-semibold hover:bg-fuchsia-600 transition-colors flex items-center justify-center w-36" disabled={isLoading}>
//                             {isLoading ? <Loader2 className="animate-spin" /> : 'Update Profile'}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// interface ModalState {
//     type: 'add' | 'edit' | 'delete' | null;
//     data: MembershipPlan | null;
//     isLoading: boolean;
// }

// const MainContent: React.FC<MainContentProps> = ({ activePage }) => {
//     const [memberships, setMemberships] = React.useState<MembershipPlan[]>([]);
//     const [isLoading, setIsLoading] = React.useState(true);
//     const [error, setError] = React.useState<string | null>(null);
//     const [modalState, setModalState] = React.useState<ModalState>({ type: null, data: null, isLoading: false });
//     const [searchQuery, setSearchQuery] = React.useState('');

//     const featuresList: Feature[] = [
//         { name: 'SEO Based Sites', icon: Globe, description: 'Automatically optimize your websites for search engines with our built-in SEO tools, improving visibility and driving organic traffic.' },
//         { name: 'Build Site', icon: Hammer, description: 'Create stunning, responsive websites in minutes with our intuitive drag-and-drop builder. No coding required.' },
//         { name: 'Manage WP Admin Panel', icon: ShieldCheck, description: 'Access and manage all your WordPress admin panels from a single, unified dashboard for ultimate convenience.' },
//         { name: 'Updates', icon: RefreshCw, description: 'Keep your sites secure and up-to-date with automated core, theme, and plugin updates, managed effortlessly.' },
//     ];

//     React.useEffect(() => {
//         if (activePage === 'Membership') {
//             const fetchMemberships = async () => {
//                 try {
//                     setIsLoading(true);
//                     setError(null);
//                     const data = await api.getMemberships();
//                     setMemberships(data);
//                 } catch (err) {
//                     setError('Failed to load membership data.');
//                 } finally {
//                     setIsLoading(false);
//                 }
//             };
//             fetchMemberships();
//         }
//     }, [activePage]);

//     const filteredMemberships = memberships.filter(plan =>
//         plan.name.toLowerCase().includes(searchQuery.toLowerCase())
//     );

//     const filteredFeatures = featuresList.filter(feature =>
//         feature.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         feature.description.toLowerCase().includes(searchQuery.toLowerCase())
//     );

//     const handleSaveMembership = async (planData: MembershipPlan | Omit<MembershipPlan, 'id'>) => {
//         setModalState(prev => ({ ...prev, isLoading: true }));
//         try {
//             if (modalState.type === 'add') {
//                 const newPlan = await api.addMembership(planData as Omit<MembershipPlan, 'id'>);
//                 setMemberships(prev => [...prev, newPlan]);
//             } else if (modalState.type === 'edit') {
//                 const updatedPlan = await api.updateMembership(planData as MembershipPlan);
//                 setMemberships(prev => prev.map(p => p.id === updatedPlan.id ? updatedPlan : p));
//             }
//             setModalState({ type: null, data: null, isLoading: false });
//         } catch (err) {
//             console.error("Failed to save membership:", err);
//             setModalState(prev => ({ ...prev, isLoading: false }));
//         }
//     };

//     const handleDeleteConfirm = async () => {
//         if (!modalState.data) return;
//         setModalState(prev => ({ ...prev, isLoading: true }));
//         try {
//             await api.deleteMembership(modalState.data.id);
//             setMemberships(prev => prev.filter(p => p.id !== modalState.data!.id));
//             setModalState({ type: null, data: null, isLoading: false });
//         } catch (err) {
//             console.error("Failed to delete membership:", err);
//             setModalState(prev => ({ ...prev, isLoading: false }));
//         }
//     };

//     return (
//         <div className="flex-1 ml-64 bg-transparent text-white p-8">
//             {(modalState.type === 'add' || modalState.type === 'edit') &&
//                 <MembershipModal
//                     onSave={handleSaveMembership}
//                     onClose={() => setModalState({ type: null, data: null, isLoading: false })}
//                     plan={modalState.data}
//                 />
//             }
//             {modalState.type === 'delete' &&
//                 <ConfirmDeleteModal
//                     onConfirm={handleDeleteConfirm}
//                     onCancel={() => setModalState({ type: null, data: null, isLoading: false })}
//                     isLoading={modalState.isLoading}
//                 />
//             }

//             <header className="flex justify-between items-center mb-10">
//                 <div className="relative w-full max-w-md">
//                     <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
//                     <input
//                         type="text"
//                         placeholder="Search..."
//                         value={searchQuery}
//                         onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
//                         className="w-full bg-black border border-gray-800 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
//                     />
//                 </div>
//                 <div className="flex items-center gap-6">
//                     <button className="text-gray-400 hover:text-white"><Bell size={24} /></button>
//                     <div className="flex items-center gap-3">
//                         <UserCircle size={32} className="text-gray-500" />
//                         <div>
//                             <p className="font-semibold">Admin</p>
//                             <p className="text-xs text-gray-500">admin@webvius.com</p>
//                         </div>
//                     </div>
//                 </div>
//             </header>

//             <div>
//                 <h2 className="text-3xl font-bold mb-6">{activePage}</h2>
//                 {activePage === 'Dashboard' && (
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                         <div className="bg-black p-6 rounded-xl border border-gray-800"><h3 className="text-lg font-semibold text-gray-400 mb-2">Current Users</h3><p className="text-4xl font-bold">1,257</p></div>
//                         <div className="bg-black p-6 rounded-xl border border-gray-800"><h3 className="text-lg font-semibold text-gray-400 mb-2">Active Sites</h3><p className="text-4xl font-bold">3,489</p></div>
//                         <div className="bg-black p-6 rounded-xl border border-gray-800"><h3 className="text-lg font-semibold text-gray-400 mb-2">Server Status</h3><p className="text-4xl font-bold text-green-500">Online</p></div>
//                     </div>
//                 )}
//                 {activePage === 'Membership' && (
//                     <div>
//                         <div className="flex justify-end mb-6">
//                             <button onClick={() => setModalState({ type: 'add', data: null, isLoading: false })} className="flex items-center gap-2 bg-fuchsia-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-fuchsia-600 transition-colors"><PlusCircle size={20} />Add Membership</button>
//                         </div>
//                         <div className="bg-black p-6 rounded-xl border border-gray-800">
//                             {isLoading ? <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin text-fuchsia-500" size={48} /></div> :
//                                 error ? <p className="text-center text-red-500">{error}</p> :
//                                     <div className="space-y-4">
//                                         {filteredMemberships.map((plan) => (
//                                             <div key={plan.id} className="flex justify-between items-center p-4 bg-[#1a1a1a] rounded-lg border border-gray-700">
//                                                 <div className="flex-1">
//                                                     <h3 className="text-xl font-bold">{plan.name}</h3>
//                                                     <p className="text-gray-400 mt-1">Purchases: <span className="text-white font-semibold">{plan.purchases.toLocaleString()}</span></p>
//                                                     <div className="flex items-center gap-2 mt-2"><StarRating rating={plan.rating} /><span className="text-sm text-gray-500">({plan.reviewCount} reviews)</span></div>
//                                                 </div>
//                                                 <div className="flex items-center gap-4">
//                                                     <button onClick={() => setModalState({ type: 'edit', data: plan, isLoading: false })} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"><Edit size={18} />Update</button>
//                                                     <button onClick={() => setModalState({ type: 'delete', data: plan, isLoading: false })} className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors"><Trash2 size={18} />Delete</button>
//                                                 </div>
//                                             </div>
//                                         ))}
//                                         {filteredMemberships.length === 0 && !isLoading && <p className="text-center text-gray-500 py-8">No membership plans found.</p>}
//                                     </div>}
//                         </div>
//                     </div>
//                 )}
//                 {activePage === 'Features' && (
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         {filteredFeatures.map((feature) => (
//                             <div key={feature.name} className="bg-black p-6 rounded-xl border border-gray-800 flex items-start gap-4">
//                                 <feature.icon className="text-fuchsia-500 mt-1 flex-shrink-0" size={24} />
//                                 <div><h3 className="text-xl font-bold">{feature.name}</h3><p className="text-gray-400 mt-2">{feature.description}</p></div>
//                             </div>
//                         ))}
//                         {filteredFeatures.length === 0 && <p className="text-center text-gray-500 col-span-2 py-8">No features found.</p>}
//                     </div>
//                 )}
//                 {activePage === 'Settings' && <SettingsPage />}
//             </div>
//         </div>
//     );
// };

// const AdminPanelLayout: React.FC<AdminPanelLayoutProps> = ({ onLogout }) => {
//     const [active, setActive] = React.useState('Dashboard');
//     return (
//         <div className="relative min-h-screen font-sans bg-[#111111] overflow-hidden">
//             {/* Subtle Gradient Background */}
//             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.05)_0%,_rgba(17,17,17,0)_70%)]"></div>

//             <div className="relative flex w-full">
//                 <Sidebar active={active} setActive={setActive} onLogout={onLogout} />
//                 <MainContent activePage={active} />
//             </div>
//         </div>
//     );
// };

// const App: React.FC = () => {
//     const [isAuthenticated, setIsAuthenticated] = React.useState(false);

//     React.useEffect(() => {
//         const token = Cookies.get('auth_token');
//         if (token) {
//             setIsAuthenticated(true);
//         }
//     }, []);

//     const handleLogin = () => {
//         Cookies.set('auth_token', 'your_secure_token_here', { expires: 1 });
//         setIsAuthenticated(true);
//     };

//     const handleLogout = () => {
//         Cookies.remove('auth_token');
//         setIsAuthenticated(false);
//     };

//     return isAuthenticated ? <AdminPanelLayout onLogout={handleLogout} /> : <LoginPage onLogin={handleLogin} />;
// };

// export default App;






"use client";
import React from 'react';
import Cookies from 'js-cookie';
import LoginPage from '../components/Login/LoginPage';
import AdminPanelLayout from '../components/Layout/AdminPanelLayout';

const Pages: React.FC = () => {
    const [isHydrated, setIsHydrated] = React.useState(false);
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);

    React.useEffect(() => {
        setIsHydrated(true);
        const token = Cookies.get('auth_token');
        if (token) setIsAuthenticated(true);
    }, []);

    if (!isHydrated) return null;

    const handleLogin = () => {
        Cookies.set('auth_token', 'your_secure_token_here', { expires: 1 });
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        Cookies.remove('auth_token');
        setIsAuthenticated(false);
    };

    return isAuthenticated
        ? <AdminPanelLayout onLogout={handleLogout} />
        : <LoginPage onLogin={handleLogin} />;
};

export default Pages;
