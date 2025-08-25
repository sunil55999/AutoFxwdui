/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect, useRef } from 'react';
import {
  Home as HomeIcon,
  ArrowLeftRight,
  Rocket,
  Settings,
  ArrowLeft,
  Search,
  Plus,
  Filter,
  User,
  Pause,
  Play,
  Trash2,
  ChevronRight,
  Lock,
  Download,
  LogOut,
  CheckCircle2,
  AlertTriangle,
  Info,
  XCircle,
  Check,
  Bitcoin,
  Copy,
  Clock,
  QrCode,
  ChevronDown,
  Upload,
  UserCircle2,
  Bot,
  Bell,
  HelpCircle,
  Mail,
  MessageSquare,
  Send,
  FileText,
  Shield
} from 'lucide-react';
import clsx from 'clsx';


// --- MOCK DATA ---
const mockPairs = [
    { id: 1, name: 'ETH/USDT Main', source: 'TG Channel A', destination: 'Discord #signals', botTokenId: '5f...d4', status: 'paused' },
    { id: 2, name: 'BTC/BUSD Alpha', source: 'API Endpoint X', destination: 'TG Channel B', botTokenId: '8a...c9', status: 'active' },
    { id: 3, name: 'SOL/USDT Scalp', source: 'Discord #scalps', destination: 'TG VIP', botTokenId: '3e...b1', status: 'paused' }
];

const mockNotifications = [
    { id: 1, type: 'success', title: 'Payment Successful', message: 'Your plan has been upgraded to Premium', time: '5 min ago' },
    { id: 2, type: 'warning', title: 'Signal Failed', message: 'Failed to forward message to Channel A', time: '12 min ago' },
    { id: 3, type: 'info', title: 'New Update Available', message: 'Version 2.1.0 with new features is ready', time: '1 hour ago' },
    { id: 4, type: 'error', title: 'Connection Lost', message: 'Unable to connect to Telegram servers', time: '2 hours ago' },
    { id: 5, type: 'success', title: 'Filter Updated', message: 'Keyword filter has been successfully updated', time: '3 hours ago' },
];

const mockBotTokens = [
    { id: 1, name: 'Main Forwarder Bot', token: '1234567890:ABC-DEF1234ghIkl-zyx57W2v1u123ew11', status: 'active' },
    { id: 2, name: 'Test Signals Bot', token: '0987654321:ZYX-WVU5432srQpo-nmk98X3w2v245fd22', status: 'inactive' },
];

// --- HELPER & GENERIC COMPONENTS ---

const ScreenHeader = ({ title, onBack, children }: { title: string; onBack?: () => void; children?: React.ReactNode }) => (
    <div className="flex items-center justify-between p-4 bg-[#161B22] border-b border-[#30363D]">
        <div className="flex items-center">
            {onBack && (
                <button onClick={onBack} className="mr-4 text-gray-400 hover:text-white">
                    <ArrowLeft size={24} />
                </button>
            )}
            <h1 className="text-xl font-bold">{title}</h1>
        </div>
        <div>{children}</div>
    </div>
);

const BottomNav = ({ activeScreen, navigate }: { activeScreen: string, navigate: (screen: string) => void }) => {
    const navItems = [
        { id: 'dashboard', label: 'Home', icon: HomeIcon },
        { id: 'pairs', label: 'Pairs', icon: ArrowLeftRight },
        { id: 'upgrade', label: 'Upgrade', icon: Rocket },
        { id: 'profile', label: 'Profile', icon: User },
    ];
    return (
        <nav className="flex justify-around p-2 bg-[#161B22] border-t border-[#30363D]">
            {navItems.map(item => (
                <button key={item.id} onClick={() => navigate(item.id)} className={`flex flex-col items-center w-1/4 p-1 rounded-lg ${activeScreen === item.id ? 'text-green-400' : 'text-gray-400'}`}>
                    <item.icon size={24} />
                    <span className="text-xs mt-1">{item.label}</span>
                </button>
            ))}
        </nav>
    );
};

const ToggleSwitch = ({ enabled, setEnabled }: { enabled: boolean, setEnabled: (enabled: boolean) => void }) => {
    return (
        <button
            onClick={() => setEnabled(!enabled)}
            className={clsx('relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out',
                enabled ? 'bg-green-500' : 'bg-gray-600'
            )}
        >
            <span
                className={clsx('pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
                    enabled ? 'translate-x-5' : 'translate-x-0'
                )}
            />
        </button>
    );
};

// --- SCREEN COMPONENTS ---

const DashboardScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
    const stats = [
        { value: '12', label: 'Pairs', icon: ArrowLeftRight },
        { value: '5', label: 'BOT Token', icon: Bot },
        { value: '3', label: 'Settings', icon: Settings },
    ];
    const recentActivity = [
        { event: 'Message Sent', user: 'User ID: 123456789', time: '2024-03-15 10:30:15' },
        { event: 'Command Used', user: 'User ID: 987654321', time: '2024-03-15 10:28:45' },
        { event: 'New User Joined', user: 'User ID: 555555555', time: '2024-03-15 09:05:12' },
        { event: 'Message Sent', user: 'User ID: 123456789', time: '2024-03-15 08:45:33' },
    ];
    return (
        <div className="p-4 space-y-6">
            <ScreenHeader title="Dashboard">
                 <button onClick={() => navigate('notifications')}><Bell className="text-gray-400" /></button>
            </ScreenHeader>
            <div className="relative p-4 rounded-lg bg-[#21262D] overflow-hidden">
                <div className="z-10 relative">
                    <p className="font-semibold text-gray-300">Current Plan</p>
                    <h2 className="text-2xl font-bold text-white mb-2">Premium</h2>
                    <p className="text-sm text-gray-400 mb-4">Unlock exclusive features and benefits.</p>
                    <button onClick={() => navigate('upgrade')} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm">
                        Upgrade
                    </button>
                </div>
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-green-500/20 rounded-full blur-2xl"></div>
            </div>

            <div>
                <h3 className="font-bold text-lg mb-2">Statistics</h3>
                <div className="grid grid-cols-3 gap-4">
                    {stats.map(stat => (
                        <div key={stat.label} className="bg-[#21262D] p-4 rounded-lg text-center">
                            <stat.icon className="mx-auto text-green-400 mb-2" size={24}/>
                            <p className="text-xl font-bold">{stat.value}</p>
                            <p className="text-xs text-gray-400">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
            
            <div>
                 <h3 className="font-bold text-lg mb-2">Quick Navigation</h3>
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => navigate('pairs')} className="bg-[#21262D] p-4 rounded-lg flex items-center justify-center gap-2">
                        <ArrowLeftRight size={20}/> <span>Pairs</span>
                    </button>
                    <button className="bg-[#21262D] p-4 rounded-lg flex items-center justify-center gap-2">
                        <Bot size={20}/> <span>BOT Manager</span>
                    </button>
                </div>
            </div>

            <div>
                <h3 className="font-bold text-lg mb-2">Recent Activity</h3>
                <div className="space-y-3">
                    {recentActivity.map((activity, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-700 rounded-full"><Info size={16} className="text-green-400"/></div>
                                <div>
                                    <p className="font-semibold">{activity.event}</p>
                                    <p className="text-xs text-gray-400">{activity.user}</p>
                                </div>
                            </div>
                            <p className="text-xs text-gray-500">{activity.time.split(' ')[1]}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const ConfirmationDialog = ({ isOpen, onConfirm, onCancel, title, message }: { isOpen: boolean; onConfirm: () => void; onCancel: () => void; title: string; message: string; }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-[#21262D] rounded-lg p-6 w-full max-w-sm text-center border border-[#30363D]">
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm text-gray-400 mb-6">{message}</p>
                <div className="flex justify-center gap-4">
                    <button 
                        onClick={onCancel}
                        className="w-full py-2 px-4 rounded-lg bg-gray-600 hover:bg-gray-700 text-white font-semibold"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={onConfirm}
                        className="w-full py-2 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

const PairsScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
    const [pairs, setPairs] = useState(mockPairs);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [pairToDelete, setPairToDelete] = useState<number | null>(null);

    const toggleStatus = (id: number) => {
        setPairs(pairs.map(p => p.id === id ? { ...p, status: p.status === 'active' ? 'paused' : 'active' } : p));
    };

    const handleDeleteRequest = (id: number) => {
        setPairToDelete(id);
        setShowDeleteConfirm(true);
    };
    
    const confirmDelete = () => {
        if (pairToDelete !== null) {
            setPairs(pairs.filter(p => p.id !== pairToDelete));
        }
        setShowDeleteConfirm(false);
        setPairToDelete(null);
    };

    const cancelDelete = () => {
        setShowDeleteConfirm(false);
        setPairToDelete(null);
    };

    return (
        <div className="flex flex-col h-full">
            <ScreenHeader title="Manage Pairs" />
            <div className="p-4 space-y-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <input type="text" placeholder="Search pairs..." className="w-full bg-[#21262D] border border-[#30363D] rounded-lg pl-10 pr-4 py-2" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => navigate('addPair')} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2">
                        <Plus size={20} /> Add Pair
                    </button>
                    <button onClick={() => navigate('filterSettings')} className="bg-[#21262D] border border-[#30363D] font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2">
                        <Filter size={20} /> Filter
                    </button>
                </div>
                 <div className="flex bg-[#21262D] rounded-lg p-1">
                    <button className="w-1/2 py-2 text-center text-sm font-semibold bg-green-500 text-white rounded-md">Pairs</button>
                    <button className="w-1/2 py-2 text-center text-sm font-semibold text-gray-400">Bridge Mode Pairs</button>
                </div>
            </div>
            <div className="flex-grow p-4 space-y-4 overflow-y-auto">
                {pairs.map(pair => (
                    <div 
                        key={pair.id} 
                        className="bg-[#21262D] p-4 rounded-lg cursor-pointer hover:bg-[#30363D] transition-colors duration-200"
                        onClick={() => navigate('filterSettings')}
                    >
                        <h3 className="font-bold text-lg">{pair.name}</h3>
                        <p className="text-sm text-gray-400">Source: {pair.source}</p>
                        <p className="text-sm text-gray-400">Destination: {pair.destination}</p>
                        <p className="text-xs text-gray-500 mt-1">Bot Token ID: {pair.botTokenId}</p>
                        <div className="flex gap-2 mt-4">
                            <button 
                                onClick={(e) => { e.stopPropagation(); toggleStatus(pair.id); }} 
                                className={`w-full py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 ${pair.status === 'active' ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'}`}>
                                {pair.status === 'active' ? <><Pause size={16}/> Pause</> : <><Play size={16}/> Resume</>}
                            </button>
                            <button 
                                onClick={(e) => { e.stopPropagation(); handleDeleteRequest(pair.id); }}
                                className="w-full py-2 rounded-lg text-sm font-bold bg-red-600 hover:bg-red-700 flex items-center justify-center gap-2"
                            >
                                <Trash2 size={16}/> Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <ConfirmationDialog 
                isOpen={showDeleteConfirm}
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
                title="Confirm Deletion"
                message="Are you sure you want to delete this pair? This action cannot be undone."
            />
        </div>
    );
};

const AddPairScreen = ({ goBack }: { goBack: () => void }) => (
    <div>
        <ScreenHeader title="Add Pairs" onBack={goBack} />
        <div className="p-4 space-y-6">
            <div className="bg-[#21262D] p-4 rounded-lg space-y-4">
                 <SelectInput label="Source" options={['Select Source', 'Channel A', 'Channel B']} />
                 <SelectInput label="Destination" options={['Select Destination', 'Discord #signals', 'TG VIP']} />
                 <SelectInput label="Session" options={['Select Session', 'Session 1', 'Session 2']} />
            </div>
            <div className="bg-[#21262D] p-4 rounded-lg space-y-4">
                <SelectInput label="Bot ID" options={['Select Bot ID', 'Bot 1', 'Bot 2']} />
            </div>
             <div className="bg-[#21262D] p-4 rounded-lg space-y-4">
                <div className="flex justify-between items-center">
                    <label className="font-bold">Topic ID</label>
                    <ToggleSwitch enabled={true} setEnabled={()=>{}} />
                </div>
                <div className="relative">
                    <input type="text" placeholder="Enter Source Topic ID" className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg pr-20 pl-4 py-2" />
                    <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-md px-4 py-1 text-sm">Add</button>
                </div>
                 <SelectInput options={['Select Destination', 'Destination A', 'Destination B']} />
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg">Save Pair</button>
        </div>
    </div>
);

const SelectInput = ({ label, options }: { label?: string, options: string[] }) => (
    <div>
        {label && <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>}
        <div className="relative">
            <select className="w-full appearance-none bg-[#0D1117] border border-[#30363D] rounded-lg pl-4 pr-10 py-2">
                {options.map(o => <option key={o}>{o}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
        </div>
    </div>
);

const UpgradeScreen = ({ goBack, navigate }: { goBack: () => void, navigate: (screen: string) => void }) => {
    const plans = [
        { name: 'Free', price: '0', features: ['Up to 5 Pairs', '1 Session'], lacking: ['No Filters / Advanced Options'], current: true },
        { name: 'Pro', price: '9.99', features: ['Unlimited Pairs', '1 Session', 'Advanced Filters'], popular: true, details: '- Header/Footer Remover\n- Block URL & Image Block\n- Word Blacklist/Whitelist' },
        { name: 'Premium', price: '19.99', features: ['Unlimited Pairs', 'Up to 3 Sessions', 'Bridge Mode Access', 'All Advanced Filters'], ctaColor: 'bg-teal-400 hover:bg-teal-500' },
    ];
    return (
        <div>
            <ScreenHeader title="Upgrade Plan" onBack={goBack}>
                <p className="text-sm text-center text-gray-400">Choose the plan that's right for you.</p>
            </ScreenHeader>
            <div className="p-4 space-y-4">
                {plans.map(plan => (
                    <div key={plan.name} className={`p-4 rounded-lg border ${plan.popular ? 'border-blue-500' : 'border-[#30363D]'} bg-[#21262D] relative`}>
                        {plan.popular && <div className="absolute top-0 right-4 -translate-y-1/2 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>}
                        <div className="flex justify-between items-baseline mb-4">
                            <h3 className="text-2xl font-bold">{plan.name}</h3>
                            <div><span className="text-3xl font-bold">${plan.price}</span><span className="text-gray-400">/mo</span></div>
                        </div>
                        <ul className="space-y-2 text-sm mb-6">
                            {plan.features.map(f => <li key={f} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-400"/> {f}</li>)}
                            {plan.lacking && <li className="flex items-center gap-2"><XCircle size={16} className="text-red-500"/> {plan.lacking[0]}</li>}
                            {plan.details && <p className="text-xs text-gray-400 whitespace-pre-line pl-6">{plan.details}</p>}
                        </ul>
                        <button onClick={() => !plan.current && navigate('checkout')} className={`w-full py-3 rounded-lg font-bold ${plan.current ? 'bg-[#30363D] text-gray-400 cursor-default' : plan.ctaColor || 'bg-blue-600 hover:bg-blue-700'}`}>
                            {plan.current ? 'Current Plan' : `Upgrade to ${plan.name}`}
                        </button>
                    </div>
                ))}
            </div>
            <p className="text-xs text-center text-gray-500 p-4">You can cancel your subscription at any time.</p>
        </div>
    );
};

const FilterSettingsScreen = ({ goBack }: { goBack: () => void }) => {
    const [toggles, setToggles] = useState({
        headerFooter: true, mention: false, url: true, image: false, watermark: true,
        customHeader: false, customDelay: false, blacklist: true, whitelist: false
    });
    const setToggle = (key: string) => setToggles(prev => ({...prev, [key]: !prev[key]}));

    return (
        <div>
            <ScreenHeader title="Filter Settings" onBack={goBack} />
            <div className="p-4 space-y-4 text-sm">
                <FilterSection title="Header/Footer Remover" toggleKey="headerFooter" toggles={toggles} setToggle={setToggle}>
                    <DeletableInput placeholder="Header text" />
                    <DeletableInput placeholder="Footer text" />
                    <button className="w-full bg-blue-600 text-white rounded-lg py-2 text-sm flex items-center justify-center gap-2"><Plus size={16}/> Add New</button>
                </FilterSection>
                <FilterSection title="Mention Removal" toggleKey="mention" toggles={toggles} setToggle={setToggle} />
                <FilterSection title="URL Blocking" toggleKey="url" toggles={toggles} setToggle={setToggle} />
                <FilterSection title="Image Blocking" toggleKey="image" toggles={toggles} setToggle={setToggle}>
                    <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center text-gray-400">
                        <Upload className="mx-auto mb-2" />
                        <p>Drag & drop image</p>
                        <p className="text-xs">or click to browse</p>
                    </div>
                    <div className="flex gap-2">
                        <div className="w-1/2 h-20 bg-gray-700 rounded-lg"></div>
                        <div className="w-1/2 h-20 bg-gray-700 rounded-lg"></div>
                    </div>
                </FilterSection>
                 <FilterSection title="Watermark" toggleKey="watermark" toggles={toggles} setToggle={setToggle}>
                    <DeletableInput placeholder="Watermark text" isInput={false} />
                    <button className="w-full bg-blue-600 text-white rounded-lg py-2 text-sm flex items-center justify-center gap-2"><Plus size={16}/> Add New</button>
                </FilterSection>
                <FilterSection title="Add Custom Header/Footer" toggleKey="customHeader" toggles={toggles} setToggle={setToggle}>
                    <AddableInput placeholder="Header text" />
                    <AddableInput placeholder="Footer text" />
                </FilterSection>
                <FilterSection title="Custom Delay" toggleKey="customDelay" toggles={toggles} setToggle={setToggle}>
                    <AddableInput placeholder="Enter Seconds" />
                </FilterSection>
                <FilterSection title="Blacklist" toggleKey="blacklist" toggles={toggles} setToggle={setToggle}>
                    <DeletableInput placeholder="badword1" isInput={false}/>
                    <DeletableInput placeholder="another-word" isInput={false}/>
                    <AddableInput placeholder="Add to blacklist" />
                </FilterSection>
                <FilterSection title="Whitelist" toggleKey="whitelist" toggles={toggles} setToggle={setToggle}>
                    <DeletableInput placeholder="safeword" isInput={false}/>
                    <AddableInput placeholder="Add to whitelist" />
                </FilterSection>
            </div>
        </div>
    );
}

const FilterSection = ({ title, toggleKey, toggles, setToggle, children }: { title: string; toggleKey: string; toggles: any; setToggle: (key: any) => void; children?: React.ReactNode; }) => (
    <div className="bg-[#21262D] p-4 rounded-lg space-y-3">
        <div className="flex justify-between items-center">
            <h3 className="font-bold text-base">{title}</h3>
            <ToggleSwitch enabled={toggles[toggleKey]} setEnabled={() => setToggle(toggleKey)} />
        </div>
        {toggles[toggleKey] && children && <div className="space-y-3 pt-2">{children}</div>}
    </div>
);

const DeletableInput = ({ placeholder, isInput = true }: { placeholder: string; isInput?: boolean }) => (
    <div className="relative">
        { isInput ?
            <input type="text" placeholder={placeholder} className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg pl-4 pr-10 py-2"/> :
            <div className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg pl-4 pr-10 py-2 text-gray-300">{placeholder}</div>
        }
        <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-red-600 text-white rounded-md w-7 h-7 flex items-center justify-center"><Trash2 size={16}/></button>
    </div>
);

const AddableInput = ({ placeholder }: { placeholder: string }) => (
     <div className="relative">
        <input type="text" placeholder={placeholder} className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg pl-4 pr-10 py-2" />
        <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-md w-7 h-7 flex items-center justify-center"><Plus size={16}/></button>
    </div>
);

const ProfileScreen = ({ navigate }: { navigate: (screen: string) => void }) => {
    const [activeTab, setActiveTab] = useState('sessions');
    const [botTokens, setBotTokens] = useState(mockBotTokens);

    const maskToken = (token: string) => `${token.substring(0, 14)}...${token.substring(token.length - 4)}`;

    return (
        <div className="p-4 space-y-6">
            <div className="flex items-center gap-4">
                <img src="https://i.pravatar.cc/64" alt="Sarah Johnson" className="w-16 h-16 rounded-full"/>
                <div>
                    <div className="flex items-center gap-2">
                        <h2 className="text-xl font-bold">Sarah Johnson</h2>
                        <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-0.5 rounded-md">Pro</span>
                    </div>
                    <p className="text-sm text-gray-400">@sarahj</p>
                    <p className="text-xs text-gray-500">Renews Feb 15, 2025</p>
                </div>
                <button onClick={() => navigate('upgrade')} className="ml-auto bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg text-sm">Upgrade</button>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center p-4 bg-[#21262D] rounded-lg">
                <div><p className="text-2xl font-bold">1,247</p><p className="text-xs text-gray-400">Messages Forwarded</p></div>
                <div><p className="text-2xl font-bold">8</p><p className="text-xs text-gray-400">Active Pairs</p></div>
                <div><p className="text-2xl font-bold">98.5%</p><p className="text-xs text-gray-400">Success Rate</p></div>
            </div>
            
            <div className="bg-[#21262D] p-4 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-lg">{activeTab === 'sessions' ? 'Sessions' : 'Bot Tokens'}</h3>
                     <button onClick={() => navigate(activeTab === 'sessions' ? 'addSession' : 'addBotToken')} className="bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded-lg flex items-center justify-center gap-1 text-sm"><Plus size={16} /> {activeTab === 'sessions' ? 'Add Session' : 'Add Bot Token'}</button>
                </div>
                 <div className="flex bg-[#0D1117] rounded-lg p-1 mb-4">
                    <button onClick={() => setActiveTab('sessions')} className={`w-1/2 py-2 text-center text-sm font-semibold rounded-md transition-colors ${activeTab === 'sessions' ? 'bg-green-500 text-white' : 'text-gray-400 hover:bg-[#21262D]'}`}>Sessions</button>
                    <button onClick={() => setActiveTab('botToken')} className={`w-1/2 py-2 text-center text-sm font-semibold rounded-md transition-colors ${activeTab === 'botToken' ? 'bg-green-500 text-white' : 'text-gray-400 hover:bg-[#21262D]'}`}>Bot Token</button>
                </div>
                {activeTab === 'sessions' ? (
                     <div className="space-y-3">
                        <div className="flex justify-between items-center"><p>Personal Bot <span className="text-gray-400 text-sm">+1 (555) 123-4567</span></p><span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">Active</span></div>
                        <div className="flex justify-between items-center"><p>Work Assistant <span className="text-gray-400 text-sm">+1 (555) 987-6543</span></p><span className="text-xs bg-gray-500/20 text-gray-300 px-2 py-1 rounded-full">Inactive</span></div>
                        <div className="flex justify-between items-center"><p>Family Group <span className="text-gray-400 text-sm">+1 (555) 456-7890</span></p><span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">Active</span></div>
                        <button className="w-full mt-4 text-center text-green-400 text-sm font-semibold">View All Sessions</button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {botTokens.length === 0 ? (
                             <p className="text-center text-gray-500 py-4">No bot tokens added yet.</p>
                        ) : (
                            botTokens.map(token => (
                                <div key={token.id} className="flex justify-between items-center py-1">
                                    <div>
                                        <p>{token.name}</p>
                                        <p className="text-gray-400 text-sm font-mono">{maskToken(token.token)}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`text-xs px-2 py-1 rounded-full ${token.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-gray-500/20 text-gray-300'}`}>{token.status}</span>
                                        <button onClick={() => setBotTokens(botTokens.filter(t => t.id !== token.id))} className="text-red-500 hover:text-red-400"><Trash2 size={16}/></button>
                                    </div>
                                </div>
                            ))
                        )}
                        {botTokens.length > 0 && <button className="w-full mt-4 text-center text-green-400 text-sm font-semibold">View All Tokens</button>}
                    </div>
                )}
            </div>
            
            <div className="bg-[#21262D] p-4 rounded-lg space-y-2">
                <h3 className="font-bold text-lg mb-2">Settings & Actions</h3>
                <button onClick={() => navigate('filterSettings')} className="flex justify-between items-center w-full py-2"><span className="flex items-center gap-3"><Lock size={20}/> Privacy Settings</span><ChevronRight /></button>
                <button onClick={() => navigate('helpSupport')} className="flex justify-between items-center w-full py-2"><span className="flex items-center gap-3"><HelpCircle size={20}/> Help & Support</span><ChevronRight /></button>
            </div>

            <button className="w-full bg-red-600/80 hover:bg-red-600/100 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2">
                <LogOut size={20} /> Sign Out
            </button>
        </div>
    );
};

const NotificationsScreen = ({ goBack }: { goBack: () => void }) => {
    const icons: { [key: string]: React.ReactNode } = {
        success: <CheckCircle2 className="text-green-400"/>,
        warning: <AlertTriangle className="text-yellow-400"/>,
        info: <Info className="text-blue-400"/>,
        error: <XCircle className="text-red-400"/>,
    }
    return (
        <div>
            <ScreenHeader title="Notifications" onBack={goBack}>
                <button className="text-sm text-blue-400">Clear All</button>
            </ScreenHeader>
            <div className="p-4 space-y-3">
                {mockNotifications.map(n => (
                    <div key={n.id} className="bg-[#21262D] p-4 rounded-lg flex items-start gap-4">
                        <div className={`p-2 rounded-full bg-gray-800`}>{icons[n.type]}</div>
                        <div className="flex-grow">
                            <h4 className="font-bold">{n.title}</h4>
                            <p className="text-sm text-gray-400">{n.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{n.time}</p>
                        </div>
                        <button><Trash2 size={18} className="text-red-500"/></button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CheckoutScreen = ({ goBack, navigate }: { goBack: () => void, navigate: (screen: string) => void }) => {
    const [planType, setPlanType] = useState('monthly');
    return (
        <div>
            <ScreenHeader title="Checkout" onBack={goBack} />
            <div className="p-4 space-y-6">
                <div className="bg-[#21262D] p-4 rounded-lg relative">
                    <span className="absolute top-4 right-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">Popular</span>
                    <h3 className="text-xl font-bold mb-2">Pro Plan</h3>
                    <ul className="space-y-1 text-sm mb-4">
                        <li className="flex items-center gap-2"><Check className="text-green-400"/> Unlimited message forwarding</li>
                        <li className="flex items-center gap-2"><Check className="text-green-400"/> Advanced filters</li>
                        <li className="flex items-center gap-2"><Check className="text-green-400"/> Priority support</li>
                    </ul>
                    <div className="flex bg-[#0D1117] rounded-lg p-1 mb-4">
                        <button onClick={() => setPlanType('monthly')} className={`w-1/2 py-2 text-center text-sm font-semibold rounded-md ${planType === 'monthly' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}>Monthly</button>
                        <button onClick={() => setPlanType('yearly')} className={`w-1/2 py-2 text-center text-sm font-semibold rounded-md ${planType === 'yearly' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}>Yearly</button>
                    </div>
                    <p className="text-3xl font-bold">$9.99<span className="text-base font-normal text-gray-400">/month</span></p>
                </div>
                <div>
                    <h4 className="font-bold mb-2">Select Payment Method</h4>
                    <div className="space-y-3">
                        <button onClick={() => navigate('cryptoPayment')} className="w-full flex items-center justify-between p-4 bg-[#21262D] rounded-lg border border-blue-500">
                            <div className="flex items-center gap-3">
                                <Bitcoin className="text-yellow-400"/>
                                <div>
                                    <p className="font-bold text-left">Cryptocurrency</p>
                                    <p className="text-sm text-gray-400 text-left">Pay with crypto wallet</p>
                                </div>
                            </div>
                            <ChevronRight/>
                        </button>
                        <button onClick={() => navigate('paypalCheckout')} className="w-full flex items-center justify-between p-4 bg-[#21262D] rounded-lg">
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#009cde" d="M3.3,1.9h8.3c4.8,0,8.2,2.3,7.9,6.4c-0.2,3.3-2.8,5.1-6.1,5.1H9.4v3.3H5.9V1.9H3.3z M9.4,10.2h1.4 c1.8,0,2.8-0.8,2.9-2.6c0.1-1.6-0.9-2.5-2.6-2.5H9.4V10.2z"></path><path fill="#002f86" d="M12.9,1.9h3.3l-3.3,11.5h-3.4L12.9,1.9z"></path><path fill="#012169" d="M17.4,1.9h3.3L17.5,15c-0.8,2.5,0.7,4.1,3,4.1c1.9,0,3.3-1.2,3.3-1.2l-0.6,2.2c0,0-1.6,1.4-3.9,1.4 c-3.3,0-5.3-2-4.5-5.6L17.4,1.9z"></path></svg>
                                <div>
                                    <p className="font-bold text-left">PayPal</p>
                                    <p className="text-sm text-gray-400 text-left">Pay with PayPal account</p>
                                </div>
                            </div>
                            <ChevronRight/>
                        </button>
                    </div>
                </div>
                <div className="bg-[#21262D] p-4 rounded-lg space-y-2 text-sm">
                    <div className="flex justify-between"><p>Subtotal</p><p>$9.99</p></div>
                    <div className="flex justify-between"><p>Tax</p><p>$0.00</p></div>
                    <hr className="border-gray-600"/>
                    <div className="flex justify-between font-bold text-base"><p>Total</p><p>$9.99</p></div>
                </div>
                 <button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg">Pay Now</button>
            </div>
        </div>
    );
};

const CryptoPaymentScreen = ({ goBack }: { goBack: () => void }) => (
    <div>
        <ScreenHeader title="Crypto Payment" onBack={goBack} />
        <div className="p-4 space-y-6">
            <div className="bg-[#21262D] p-4 rounded-lg text-center">
                <p className="text-3xl font-mono font-bold">14:07</p>
                <p className="text-sm text-gray-400">Payment expires in</p>
            </div>
            <div className="bg-[#21262D] p-4 rounded-lg">
                <h4 className="font-bold mb-3 text-center">Select Network</h4>
                <div className="grid grid-cols-3 gap-3">
                    <button className="flex flex-col items-center gap-2 p-2 rounded-lg bg-blue-500 text-white"><span className="w-5 h-5 rounded-full bg-white/20"></span>Ethereum</button>
                    <button className="flex flex-col items-center gap-2 p-2 rounded-lg bg-[#0D1117]"><span className="w-5 h-5 rounded-full bg-yellow-500"></span>BSC</button>
                    <button className="flex flex-col items-center gap-2 p-2 rounded-lg bg-[#0D1117]"><span className="w-5 h-5 rounded-full bg-purple-500"></span>Polygon</button>
                </div>
            </div>
            <div className="bg-[#21262D] p-4 rounded-lg text-center">
                <QrCode className="mx-auto w-32 h-32 p-2 bg-white text-black rounded-lg" />
                <p className="text-xs text-gray-400 mt-2">Scan QR code or copy address</p>
                <p className="font-semibold mt-4">Wallet Address</p>
                <div className="relative mt-1">
                    <input type="text" readOnly value="0x742d35Cc6634C0532925a3b844Bc454e4438f44e" className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg pl-4 pr-10 py-2 font-mono text-sm" />
                    <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-md w-8 h-7 flex items-center justify-center"><Copy size={16}/></button>
                </div>
                <p className="font-semibold mt-4">Amount</p>
                <p className="text-xl font-bold font-mono">0.0034 ETH</p>
                <p className="text-sm text-gray-400">≈ $9.99 USD</p>
            </div>
             <div className="bg-[#21262D] p-4 rounded-lg text-center flex flex-col items-center gap-2">
                <Clock className="text-yellow-400" />
                <p className="font-bold">Awaiting Payment</p>
                <p className="text-sm text-gray-400">Send the exact amount to complete your purchase</p>
            </div>
        </div>
    </div>
);

const PayPalCheckoutScreen = ({ goBack }: { goBack: () => void }) => (
    <div>
        <ScreenHeader title="PayPal Checkout" onBack={goBack} />
        <div className="p-4 space-y-6">
            <div className="bg-[#21262D] p-4 rounded-lg space-y-2 text-sm">
                <h4 className="font-bold text-base mb-2">Order Summary</h4>
                <div className="flex justify-between"><p>Pro Plan (Monthly)</p><p>$9.99</p></div>
                <div className="flex justify-between"><p>Tax</p><p>$0.00</p></div>
                <hr className="border-gray-600 my-2"/>
                <div className="flex justify-between font-bold text-base"><p>Total</p><p>$9.99</p></div>
            </div>
            <button className="w-full bg-[#0070ba] hover:bg-[#005ea6] text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2">
                 <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="white" d="M3.3,1.9h8.3c4.8,0,8.2,2.3,7.9,6.4c-0.2,3.3-2.8,5.1-6.1,5.1H9.4v3.3H5.9V1.9H3.3z M9.4,10.2h1.4 c1.8,0,2.8-0.8,2.9-2.6c0.1-1.6-0.9-2.5-2.6-2.5H9.4V10.2z"></path><path fill="#002f86" d="M12.9,1.9h3.3l-3.3,11.5h-3.4L12.9,1.9z"></path><path fill="#002f86" d="M17.4,1.9h3.3L17.5,15c-0.8,2.5,0.7,4.1,3,4.1c1.9,0,3.3-1.2,3.3-1.2l-0.6,2.2c0,0-1.6,1.4-3.9,1.4 c-3.3,0-5.3-2-4.5-5.6L17.4,1.9z"></path></svg>
                Checkout with PayPal
            </button>
            <p className="text-center text-xs text-gray-400">You'll be redirected to PayPal to complete your payment securely</p>
        </div>
    </div>
);

const AddSessionScreen = ({ navigate, goBack }: { navigate: (screen: string) => void, goBack: () => void }) => {
    const [countryCode, setCountryCode] = useState('+1');
    const [phoneNumber, setPhoneNumber] = useState('');

    return (
        <div className="flex flex-col h-full bg-[#0D1117]">
            <ScreenHeader title="Add Session" onBack={goBack} />
            <div className="flex-grow flex flex-col p-4 bg-gradient-to-b from-[#161B22] to-[#0D1117]">
                <div className="flex-grow flex flex-col items-center justify-center space-y-6">
                    <div className="w-full max-w-sm bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-[0_0_20px_rgba(100,100,255,0.1)]">
                        <div className="space-y-6">
                            <div className="flex gap-2">
                                <div className="relative w-1/3">
                                    <select 
                                        value={countryCode}
                                        onChange={(e) => setCountryCode(e.target.value)}
                                        className="w-full appearance-none bg-[#0D1117] border border-[#30363D] rounded-lg pl-3 pr-8 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option>+1</option>
                                        <option>+44</option>
                                        <option>+91</option>
                                        <option>+49</option>
                                        <option>+86</option>
                                    </select>
                                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
                                </div>
                                <input
                                    type="tel"
                                    placeholder="Phone number"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    className="w-2/3 bg-[#0D1117] border border-[#30363D] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <button 
                                onClick={() => navigate('verifyOTP')}
                                className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.5),inset_0_0_5px_rgba(255,255,255,0.2)] hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
                            >
                                Send OTP
                            </button>
                        </div>
                    </div>
                    <p className="text-gray-400 text-sm">Step 1 of 2</p>
                </div>
                <p className="text-xs text-gray-500 text-center max-w-xs mx-auto pb-4">
                    Your credentials are encrypted and never shared.
                </p>
            </div>
        </div>
    );
};

const VerifyOTPScreen = ({ goBack }: { goBack: () => void }) => {
    const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        inputRefs.current[0]?.focus();
    }, []);
    
    const handleChange = (element: HTMLInputElement, index: number) => {
        if (isNaN(Number(element.value))) return false;
        
        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        if (element.value && element.nextSibling instanceof HTMLInputElement) {
            element.nextSibling.focus();
        }
    };
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = () => {
        const enteredOtp = otp.join('');
        if (enteredOtp === "123456") { // Mock verification
            setStatus('success');
        } else {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 2500);
        }
    };
    
    const getGlowStyle = () => {
        switch(status) {
            case 'success': return 'border-green-400 shadow-[0_0_25px_rgba(74,222,128,0.7)]';
            case 'error': return 'border-red-500 shadow-[0_0_25px_rgba(239,68,68,0.7)]';
            default: return 'border-white/10 shadow-[0_0_20px_rgba(100,100,255,0.1)]';
        }
    }

    return (
        <div className="flex flex-col h-full bg-[#0D1117]">
            <ScreenHeader title="Verify OTP" onBack={goBack} />
             <div className="flex-grow flex flex-col p-4 bg-gradient-to-b from-[#161B22] to-[#0D1117]">
                <div className="flex-grow flex flex-col items-center justify-center space-y-6">
                    <div className={clsx("w-full max-w-sm bg-white/5 backdrop-blur-xl rounded-2xl p-8 border transition-all duration-300", getGlowStyle())}>
                        {status === 'success' ? (
                            <div className="text-center space-y-4">
                                <CheckCircle2 size={48} className="mx-auto text-green-400"/>
                                <h3 className="font-bold text-lg">Session Connected Successfully ✅</h3>
                            </div>
                        ) : (
                            <div className="space-y-6 text-center">
                                <h3 className="font-bold">Enter Verification Code</h3>
                                 <div className="flex justify-center gap-2">
                                    {otp.map((data, index) => (
                                        <input
                                            key={index}
                                            type="text"
                                            maxLength={1}
                                            value={data}
                                            onChange={e => handleChange(e.target, index)}
                                            onKeyDown={e => handleKeyDown(e, index)}
                                            ref={el => { inputRefs.current[index] = el; }}
                                            className="w-10 h-12 text-center text-xl font-bold bg-[#0D1117] border border-[#30363D] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    ))}
                                </div>
                                {status === 'error' && <p className="text-red-500 text-sm h-5">Invalid OTP, try again ❌</p>}
                                {status === 'idle' && <div className="h-5"></div>}
                                <button 
                                    onClick={handleVerify}
                                    className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(74,222,128,0.5),inset_0_0_5px_rgba(255,255,255,0.2)] hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
                                >
                                    Verify & Connect
                                </button>
                            </div>
                        )}
                    </div>
                     <p className="text-gray-400 text-sm">Step 2 of 2</p>
                </div>
                <p className="text-xs text-gray-500 text-center max-w-xs mx-auto pb-4">
                    Your credentials are encrypted and never shared.
                </p>
            </div>
        </div>
    );
};

const AddBotTokenScreen = ({ goBack }: { goBack: () => void }) => {
    const [tokenName, setTokenName] = useState('');
    const [tokenValue, setTokenValue] = useState('');
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [error, setError] = useState('');

    const handleSave = () => {
        setError('');
        if (!tokenName.trim()) {
            setStatus('error');
            setError('Token Name cannot be empty.');
            setTimeout(() => setStatus('idle'), 2500);
            return;
        }
        // Basic Telegram bot token format validation
        if (!/^\d+:[A-Za-z0-9\-_]+$/.test(tokenValue)) {
            setStatus('error');
            setError('Invalid token format.');
            setTimeout(() => setStatus('idle'), 2500);
            return;
        }
        setStatus('success');
        // In a real app, you would save the token and likely navigate back
    };

    const getGlowStyle = () => {
        switch(status) {
            case 'success': return 'border-green-400 shadow-[0_0_25px_rgba(74,222,128,0.7)]';
            case 'error': return 'border-red-500 shadow-[0_0_25px_rgba(239,68,68,0.7)]';
            default: return 'border-white/10 shadow-[0_0_20px_rgba(100,100,255,0.1)]';
        }
    }

    return (
        <div className="flex flex-col h-full bg-[#0D1117]">
            <ScreenHeader title="Add Bot Token" onBack={goBack} />
            <div className="flex-grow flex flex-col p-4 bg-gradient-to-b from-[#161B22] to-[#0D1117]">
                <div className="flex-grow flex flex-col items-center justify-center space-y-6">
                    <div className={clsx("w-full max-w-sm bg-white/5 backdrop-blur-xl rounded-2xl p-8 border transition-all duration-300", getGlowStyle())}>
                        {status === 'success' ? (
                            <div className="text-center space-y-4">
                                <CheckCircle2 size={48} className="mx-auto text-green-400"/>
                                <h3 className="font-bold text-lg">Token Saved Successfully ✅</h3>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <input
                                    type="text"
                                    placeholder="Bot Token Name"
                                    value={tokenName}
                                    onChange={(e) => setTokenName(e.target.value)}
                                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <input
                                    type="text"
                                    placeholder="Bot Token Value"
                                    value={tokenValue}
                                    onChange={(e) => setTokenValue(e.target.value)}
                                    className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                {status === 'error' && <p className="text-red-500 text-sm h-5 text-center">{error}</p>}
                                {status === 'idle' && <div className="h-5"></div>}
                                <button
                                    onClick={handleSave}
                                    className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.5),inset_0_0_5px_rgba(255,255,255,0.2)] hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
                                >
                                    Save Token
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const AccordionItem = ({ title, children, isOpen, onClick }: { title: string; children: React.ReactNode; isOpen: boolean; onClick: () => void; }) => (
    <div className="border-b border-white/10">
        <button
            onClick={onClick}
            className="w-full flex justify-between items-center text-left py-4 px-2"
        >
            <span className="font-semibold">{title}</span>
            <ChevronDown
                size={20}
                className={clsx("transform transition-transform duration-300", isOpen && "rotate-180")}
            />
        </button>
        <div
            className={clsx(
                "overflow-hidden transition-all duration-300 ease-in-out",
                isOpen ? "max-h-96" : "max-h-0"
            )}
        >
            <div className="p-2 pb-4 text-gray-400 text-sm">{children}</div>
        </div>
    </div>
);

const HelpSupportScreen = ({ goBack }: { goBack: () => void }) => {
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const faqs = [
        { q: "How do I add a new bot token?", a: "Navigate to the Profile screen, select the 'Bot Token' tab, and click 'Add Bot Token'. Fill in the required details and save." },
        { q: "How can I upgrade my plan?", a: "Go to the 'Upgrade' tab from the bottom navigation. Choose your desired plan and proceed to checkout." },
        { q: "Why is my session showing as inactive?", a: "An inactive session might mean your Telegram account has been logged out. Try adding a new session or re-verifying your existing one." },
        { q: "What is 'Bridge Mode'?", a: "Bridge Mode is a premium feature that allows for two-way communication between your paired sources and destinations, creating a seamless chat bridge." },
        { q: "Can I cancel my subscription at any time?", a: "Yes, you can cancel your subscription at any time from your profile settings. Your plan will remain active until the end of the current billing cycle." },
    ];
    
    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Basic validation
        if (form.name && form.email && form.subject && form.message) {
            setIsSubmitting(true);
            setTimeout(() => { // Simulate API call
                setIsSubmitting(false);
                setShowSuccessModal(true);
                setForm({ name: '', email: '', subject: '', message: '' });
            }, 1500);
        }
    };
    
    return (
        <div className="flex flex-col h-full bg-[#0D1117]">
            <ScreenHeader title="Help & Support" onBack={goBack} />
            <div className="flex-grow p-4 space-y-6 overflow-y-auto bg-gradient-to-b from-[#161B22] to-[#0D1117]">
                
                <div className="text-center">
                    <h2 className="text-2xl font-bold">Help & Support</h2>
                    <p className="text-gray-400">Find answers or contact us anytime.</p>
                </div>
                
                <div className="w-full bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-[0_0_20px_rgba(100,100,255,0.1)]">
                    <h3 className="text-lg font-bold mb-2">Frequently Asked Questions</h3>
                    {faqs.map((faq, index) => (
                        <AccordionItem
                            key={index}
                            title={faq.q}
                            isOpen={openFaq === index}
                            onClick={() => setOpenFaq(openFaq === index ? null : index)}
                        >
                            <p>{faq.a}</p>
                        </AccordionItem>
                    ))}
                </div>

                <div className="w-full bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-[0_0_20px_rgba(100,255,100,0.1)] space-y-3">
                     <h3 className="text-lg font-bold mb-2 text-center">Contact Support</h3>
                     <a href="mailto:support@forwarder.app" className="w-full flex items-center justify-center gap-2 bg-blue-600/80 text-white font-bold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.5)] hover:bg-blue-600 transition-all transform hover:scale-105">
                        <Mail size={20} /> Email Support
                     </a>
                     <button className="w-full flex items-center justify-center gap-2 bg-green-600/80 text-white font-bold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(74,222,128,0.5)] hover:bg-green-600 transition-all transform hover:scale-105">
                        <MessageSquare size={20} /> Live Chat
                     </button>
                     <a href="https://t.me/support" target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 bg-sky-500/80 text-white font-bold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(14,165,233,0.5)] hover:bg-sky-500 transition-all transform hover:scale-105">
                        <Send size={20} /> Telegram Support
                     </a>
                </div>
                
                 <div className="w-full bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-[0_0_20px_rgba(200,100,255,0.1)]">
                    <h3 className="text-lg font-bold mb-4 text-center">Submit a Ticket</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input type="text" name="name" value={form.name} onChange={handleFormChange} placeholder="Your Name" required className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                        <input type="email" name="email" value={form.email} onChange={handleFormChange} placeholder="Your Email" required className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                        <input type="text" name="subject" value={form.subject} onChange={handleFormChange} placeholder="Subject" required className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                        <textarea name="message" value={form.message} onChange={handleFormChange} placeholder="Describe your issue..." rows={4} required className="w-full bg-[#0D1117] border border-[#30363D] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                        <button type="submit" disabled={isSubmitting} className="w-full bg-purple-600/80 text-white font-bold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.5)] hover:bg-purple-600 transition-all transform hover:scale-105 disabled:bg-gray-500 disabled:scale-100 disabled:shadow-none">
                            {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
                        </button>
                    </form>
                </div>

                <div className="text-center text-gray-500 text-xs pt-4">
                    <p className="mb-2">We’re here 24/7 to help you.</p>
                    <div className="flex justify-center items-center gap-4">
                        <a href="#" className="flex items-center gap-1 hover:text-gray-300"><FileText size={14} /> Terms of Service</a>
                        <a href="#" className="flex items-center gap-1 hover:text-gray-300"><Shield size={14} /> Privacy Policy</a>
                    </div>
                </div>
            </div>
            
            {showSuccessModal && (
                 <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                    <div className="bg-[#161B22] rounded-2xl p-8 w-full max-w-sm text-center border border-green-500/50 shadow-[0_0_25px_rgba(74,222,128,0.4)]">
                        <CheckCircle2 size={48} className="mx-auto text-green-400 mb-4"/>
                        <h3 className="text-xl font-bold mb-2">Ticket Submitted!</h3>
                        <p className="text-sm text-gray-400 mb-6">Our support team has received your request and will get back to you shortly.</p>
                        <button 
                            onClick={() => setShowSuccessModal(false)}
                            className="w-full py-2 px-4 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold"
                        >
                            Got it!
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};


// --- MAIN APP COMPONENT (ROUTER) ---

export default function Home() {
    const [screen, setScreen] = useState('dashboard');
    const [history, setHistory] = useState(['dashboard']);

    const navigate = (newScreen: string) => {
        const newHistory = [...history, newScreen];
        setHistory(newHistory);
        setScreen(newScreen);
    };

    const goBack = () => {
        if (history.length > 1) {
            const newHistory = history.slice(0, -1);
            setHistory(newHistory);
            setScreen(newHistory[newHistory.length - 1]);
        }
    };

    const renderScreen = () => {
        switch (screen) {
            case 'dashboard': return <DashboardScreen navigate={navigate} />;
            case 'pairs': return <PairsScreen navigate={navigate} />;
            case 'addPair': return <AddPairScreen goBack={goBack} />;
            case 'upgrade': return <UpgradeScreen navigate={navigate} goBack={goBack} />;
            case 'profile': return <ProfileScreen navigate={navigate} />;
            case 'filterSettings': return <FilterSettingsScreen goBack={goBack} />;
            case 'notifications': return <NotificationsScreen goBack={goBack} />;
            case 'checkout': return <CheckoutScreen navigate={navigate} goBack={goBack} />;
            case 'cryptoPayment': return <CryptoPaymentScreen goBack={goBack} />;
            case 'paypalCheckout': return <PayPalCheckoutScreen goBack={goBack} />;
            case 'addSession': return <AddSessionScreen navigate={navigate} goBack={goBack} />;
            case 'verifyOTP': return <VerifyOTPScreen goBack={goBack} />;
            case 'addBotToken': return <AddBotTokenScreen goBack={goBack} />;
            case 'helpSupport': return <HelpSupportScreen goBack={goBack} />;
            default: return <DashboardScreen navigate={navigate} />;
        }
    };
    
    const showBottomNav = ['dashboard', 'pairs', 'upgrade', 'profile'].includes(screen);

    return (
        <div className="bg-[#0D1117] min-h-screen font-sans">
            <div className="max-w-md mx-auto bg-[#161B22] min-h-screen flex flex-col">
                <main className="flex-grow overflow-y-auto">
                    {renderScreen()}
                </main>
                {showBottomNav && <BottomNav activeScreen={screen} navigate={navigate} />}
            </div>
        </div>
    );
}