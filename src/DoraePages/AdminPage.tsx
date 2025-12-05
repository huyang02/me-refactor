import React, { useState, useEffect, useMemo } from 'react';
import {
    Search,
    Plus,
    Trash2,
    Save,
    X,
    LayoutGrid,
    List,
    BookOpen,
    Car,
    Coffee,
    Ghost,
    Shield,
    Sparkles,
    ChevronRight,
    Bell,
    LogOut
} from 'lucide-react';
import {
    getAllGadgets,
    createGadget,
    updateGadget,
    deleteGadget,
    getGadgetStatistics,
} from './api';
import type {
    AdminGadget,
    AdminGadgetStatsResponse
} from './types';
import type { ApiResponse } from './types';

// 道具类型选项
const GADGET_TYPES = [
    { value: 'LEARNING', label: '学习类', icon: <BookOpen size={16} />, color: 'text-blue-500', bg: 'bg-blue-50 border-blue-200' },
    { value: 'TRAFFIC', label: '交通类', icon: <Car size={16} />, color: 'text-pink-500', bg: 'bg-pink-50 border-pink-200' },
    { value: 'LIFE', label: '生活类', icon: <Coffee size={16} />, color: 'text-green-500', bg: 'bg-green-50 border-green-200' },
    { value: 'PRANK', label: '恶作剧', icon: <Ghost size={16} />, color: 'text-yellow-600', bg: 'bg-yellow-50 border-yellow-200' },
    { value: 'DEFENSE', label: '防御类', icon: <Shield size={16} />, color: 'text-red-500', bg: 'bg-red-50 border-red-200' }
] as const;

// 颜色映射
const COLOR_MAP: Record<string, string> = {
    'bg-blue-100': 'bg-blue-100 text-blue-600 ring-blue-200',
    'bg-pink-100': 'bg-pink-100 text-pink-600 ring-pink-200',
    'bg-green-100': 'bg-emerald-100 text-emerald-600 ring-emerald-200',
    'bg-yellow-100': 'bg-yellow-100 text-yellow-600 ring-yellow-200',
    'bg-red-100': 'bg-rose-100 text-rose-600 ring-rose-200',
    'bg-purple-100': 'bg-purple-100 text-purple-600 ring-purple-200',
    'bg-orange-100': 'bg-orange-100 text-orange-600 ring-orange-200',
    'bg-gray-100': 'bg-slate-200 text-slate-600 ring-slate-300',
    'bg-indigo-100': 'bg-indigo-100 text-indigo-600 ring-indigo-200',
    'bg-teal-100': 'bg-teal-100 text-teal-600 ring-teal-200'
};

// 颜色选项
const COLOR_OPTIONS = [
    'bg-blue-100', 'bg-pink-100', 'bg-green-100', 'bg-yellow-100',
    'bg-red-100', 'bg-purple-100', 'bg-orange-100', 'bg-gray-100',
    'bg-indigo-100', 'bg-teal-100'
];

interface AdminPageProps {
    onLogout: () => void;
}

export function AdminPage({ onLogout }: AdminPageProps) {
    // State
    const [gadgets, setGadgets] = useState<AdminGadget[]>([]);
    const [statistics, setStatistics] = useState<AdminGadgetStatsResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState<string>('ALL');
    const [activeGadget, setActiveGadget] = useState<AdminGadget | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // 加载数据
    const loadData = async () => {
        setLoading(true);
        try {
            const [gadgetsResponse, statsResponse] = await Promise.all([
                getAllGadgets() as Promise<ApiResponse<AdminGadget[]>>,
                getGadgetStatistics() as Promise<ApiResponse<AdminGadgetStatsResponse>>
            ]);

            if (gadgetsResponse.code === 200) {
                setGadgets(gadgetsResponse.data);
            }
            if (statsResponse.code === 200) {
                setStatistics(statsResponse.data);
            }
        } catch (error) {
            console.error('加载数据失败:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Derived State
    const filteredGadgets = useMemo(() => {
        return gadgets.filter(g => {
            const matchSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              g.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchType = filterType === 'ALL' || g.type === filterType;
            return matchSearch && matchType;
        });
    }, [gadgets, searchQuery, filterType]);

    // 获取当前编辑的道具
    const currentEditGadget = useMemo(() => {
        if (isCreating) {
            return {
                id: 0,
                name: '',
                emoji: '',
                description: '',
                type: 'LIFE',
                color: 'bg-blue-100',
                createTime: new Date().toISOString().split('T')[0]
            } as AdminGadget;
        }
        return gadgets.find(g => g.id === activeGadget?.id) || null;
    }, [activeGadget, isCreating, gadgets]);

    // Handlers
    const handleSave = async (gadget: AdminGadget) => {
        setLoading(true);
        try {
            if (isCreating) {
                const response: ApiResponse<string> = await createGadget({
                    name: gadget.name,
                    emoji: gadget.emoji,
                    description: gadget.description,
                    type: gadget.type,
                    color: gadget.color
                });
                if (response.code === 200) {
                    await loadData();
                    closePanel();
                }
            } else {
                const response: ApiResponse<string> = await updateGadget(gadget.id, {
                    name: gadget.name,
                    emoji: gadget.emoji,
                    description: gadget.description,
                    type: gadget.type,
                    color: gadget.color
                });
                if (response.code === 200) {
                    await loadData();
                    closePanel();
                }
            }
        } catch (error) {
            console.error('保存失败:', error);
            alert(`${isCreating ? '创建' : '更新'}失败`);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('真的要丢掉这个道具吗？')) return;

        setLoading(true);
        try {
            const response: ApiResponse<string> = await deleteGadget(id);
            if (response.code === 200) {
                await loadData();
                if (activeGadget?.id === id) closePanel();
            }
        } catch (error) {
            console.error('删除失败:', error);
            alert('删除失败');
        } finally {
            setLoading(false);
        }
    };

    
    const openEditPanel = (gadget?: AdminGadget) => {
        if (gadget) {
            setActiveGadget(gadget);
            setIsCreating(false);
        } else {
            setActiveGadget(null);
            setIsCreating(true);
        }
    };

    const closePanel = () => {
        setActiveGadget(null);
        setIsCreating(false);
    };

    
    // 获取类型样式
    const getTypeStyle = (typeKey: string) => {
        return GADGET_TYPES.find(t => t.value === typeKey) || GADGET_TYPES[2];
    };

    return (
        <div className="flex h-screen bg-slate-50 font-sans selection:bg-blue-200 overflow-hidden relative">

            {/* 梦幻背景装饰 */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50 via-white to-cyan-100"></div>
            <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-3xl"></div>

            {/* 主内容区 - 移除 marginRight 挤压效果 */}
            <main className="flex-1 flex flex-col z-10 w-full">

                {/* 顶部导航栏 - 移除 sticky 和 fixed，改为普通布局，避免重叠 */}
                <header className="h-24 px-8 flex items-center justify-between bg-white/60 backdrop-blur-md border-b border-blue-100/50 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 ring-4 ring-white">
                            <Bell className="text-white fill-white animate-bounce-slow" size={24} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                                道具管理后台 <Sparkles className="text-yellow-400 fill-yellow-400" size={18} />
                            </h1>
                            <p className="text-xs text-blue-500 font-medium ml-0.5">DORAEMON ADMIN PANEL</p>
                        </div>
                        {statistics && (
                            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 px-4 py-2 rounded-2xl border border-blue-200 shadow-sm hidden md:block">
                                <span className="text-lg font-bold text-blue-600">{statistics.total}</span>
                                <span className="text-sm text-gray-600 ml-1">总数量</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {/* 搜索框 */}
                        <div className="relative group transition-all duration-300">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            <div className="relative bg-white rounded-full flex items-center shadow-sm border border-blue-100 group-focus-within:border-blue-400 group-focus-within:ring-2 group-focus-within:ring-blue-100 transition-all">
                                <Search className="ml-4 text-blue-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="搜索神奇道具..."
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    className="pl-3 pr-6 py-2.5 bg-transparent text-sm w-48 md:w-64 focus:w-80 outline-none text-slate-700 placeholder:text-blue-300/70 transition-all rounded-full"
                                />
                            </div>
                        </div>

                        {/* 视图切换 */}
                        <div className="hidden md:flex bg-white p-1 rounded-full border border-blue-100 shadow-sm">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded-full transition-all ${viewMode === 'grid' ? 'bg-blue-50 text-blue-600 shadow-inner' : 'text-slate-400 hover:text-blue-500'}`}
                            >
                                <LayoutGrid size={18} />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-2 rounded-full transition-all ${viewMode === 'list' ? 'bg-blue-50 text-blue-600 shadow-inner' : 'text-slate-400 hover:text-blue-500'}`}
                            >
                                <List size={18} />
                            </button>
                        </div>

                        <button
                            onClick={() => openEditPanel()}
                            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                        >
                            <Plus size={18} strokeWidth={3} />
                            <span className="hidden md:inline">新增道具</span>
                        </button>

                        {/* 退出登录按钮 */}
                        <button
                            onClick={onLogout}
                            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-red-500/30 hover:shadow-red-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                        >
                            <LogOut size={18} strokeWidth={3} />
                            <span className="hidden md:inline">退出</span>
                        </button>
                    </div>
                </header>

                {/* 过滤器 Tabs */}
                <div className="px-8 py-6 flex gap-3 overflow-x-auto no-scrollbar z-10 shrink-0">
                    <button
                        onClick={() => setFilterType('ALL')}
                        className={`px-5 py-2 rounded-2xl text-sm font-bold border transition-all shadow-sm whitespace-nowrap ${filterType === 'ALL' ? 'bg-white text-blue-600 border-blue-200 shadow-blue-200/50 ring-2 ring-blue-100' : 'bg-white/50 text-slate-500 border-transparent hover:bg-white hover:text-blue-500'}`}
                    >
                        全部道具
                    </button>
                    {GADGET_TYPES.map(t => (
                        <button
                            key={t.value}
                            onClick={() => setFilterType(t.value)}
                            className={`px-5 py-2 rounded-2xl text-sm font-bold border transition-all flex items-center gap-2 shadow-sm whitespace-nowrap ${filterType === t.value ? 'bg-white ring-2 ring-blue-50 shadow-md scale-105 ' + t.color + ' ' + t.bg.split(' ')[1] : 'bg-white/50 text-slate-500 border-transparent hover:bg-white hover:text-slate-700'}`}
                        >
                            <span className={filterType === t.value ? '' : 'opacity-50'}>{t.icon}</span>
                            {t.label}
                        </button>
                    ))}

                                    </div>

                {/* 内容区域 */}
                <div className="flex-1 overflow-y-auto px-8 pb-32">
                    {loading && filteredGadgets.length === 0 ? (
                        <div className="flex items-center justify-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                        </div>
                    ) : filteredGadgets.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-96 text-slate-400">
                            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6 animate-pulse">
                                <Search size={48} className="text-blue-200" />
                            </div>
                            <p className="text-lg font-medium text-blue-300">哎呀，找不到这个道具呢...</p>
                        </div>
                    ) : (
                        <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-3"}>
                            {filteredGadgets.map(gadget => {
                                const typeInfo = getTypeStyle(gadget.type);
                                const colorStyle = COLOR_MAP[gadget.color] || COLOR_MAP['bg-blue-100'];
                                return (
                                    <div
                                        key={gadget.id}
                                        onClick={() => openEditPanel(gadget)}
                                        className={`
                                            group relative cursor-pointer bg-white rounded-3xl transition-all duration-300 overflow-hidden border
                                            ${activeGadget?.id === gadget.id
                                                ? 'border-blue-400 shadow-[0_0_40px_-10px_rgba(59,130,246,0.4)] ring-4 ring-blue-50'
                                                : 'border-white/60 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.2)] hover:border-blue-200 hover:-translate-y-1'
                                            }
                                        `}
                                    >
                                        <div className={viewMode === 'grid' ? "p-6 flex flex-col h-full" : "p-4 px-6 flex items-center gap-6"}>

                                            
                                            {/* 闪亮的 Emoji 背景 */}
                                            <div className="relative shrink-0">
                                                <div className={`
                                                    w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-inner
                                                    ${colorStyle.split(' ')[0]}
                                                    group-hover:scale-110 transition-transform duration-300 ease-spring
                                                `}>
                                                    {gadget.emoji}
                                                </div>
                                            </div>

                                            {/* 文本信息 */}
                                            <div className={`${viewMode === 'grid' ? 'mt-5' : 'flex-1 flex justify-between items-center'}`}>
                                                <div>
                                                    <h3 className={`font-bold text-lg text-slate-800 group-hover:text-blue-600 transition-colors mb-1`}>
                                                        {gadget.name}
                                                    </h3>
                                                    <p className={`text-sm text-slate-500 leading-relaxed ${viewMode === 'list' ? 'max-w-xl line-clamp-1' : 'line-clamp-2'}`}>
                                                        {gadget.description}
                                                    </p>
                                                </div>

                                                {/* 标签 */}
                                                <div className={viewMode === 'list' ? 'flex items-center gap-4' : 'mt-5 pt-4 border-t border-slate-100 flex justify-between items-center'}>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${typeInfo.bg} ${typeInfo.color} flex items-center gap-1.5`}>
                                                        {typeInfo.icon}
                                                        {typeInfo.label}
                                                    </span>

                                                    {viewMode === 'grid' && (
                                                        <span className="text-[10px] font-mono text-slate-300">#{gadget.id.toString().padStart(3, '0')}</span>
                                                    )}
                                                </div>
                                            </div>

                                            {viewMode === 'list' && (
                                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                                                    <ChevronRight size={18} />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>

            {/* 全局模糊遮罩 (Mask) - 只要有 activeGadget 或 isCreating 就显示 */}
            {currentEditGadget && (
                <div 
                    className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity duration-300" 
                    onClick={closePanel}
                />
            )}

            {/* 右侧编辑面板 (Overlay) - 独立于 Main，位于 Z-50 */}
            <aside
                className={`
                    fixed top-4 right-4 bottom-4 w-[450px] bg-white/95 backdrop-blur-2xl rounded-[32px] shadow-2xl z-50 border border-white/50
                    transform transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex flex-col overflow-hidden ring-1 ring-black/5
                    ${currentEditGadget ? 'translate-x-0 opacity-100' : 'translate-x-[120%] opacity-0'}
                `}
            >
                {currentEditGadget && (
                    <EditPanel
                        key={currentEditGadget.id || 'new'}
                        gadget={currentEditGadget}
                        isCreating={isCreating}
                        onClose={closePanel}
                        onSave={handleSave}
                        onDelete={() => handleDelete(currentEditGadget.id)}
                        loading={loading}
                    />
                )}
            </aside>

        </div>
    );
}

// 编辑面板组件
function EditPanel({ gadget, isCreating, onClose, onSave, onDelete, loading }: any) {
    const [form, setForm] = useState(gadget);

    const handleChange = (key: string, value: any) => {
        setForm({ ...form, [key]: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(form);
    };

    return (
        <>
            {/* 面板头部 */}
            <div className="h-20 flex items-center justify-between px-8 bg-gradient-to-r from-blue-50/80 to-white/80 border-b border-blue-100/50 shrink-0">
                <div>
                    <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                        {isCreating ? '✨ 新增道具' : '🛠️ 编辑道具'}
                    </h2>
                </div>
                <div className="flex items-center gap-3">
                    {!isCreating && (
                        <button
                            onClick={onDelete}
                            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                            title="删除"
                        >
                            <Trash2 size={16} />
                        </button>
                    )}
                    
                    {/* 明确的关闭按钮 */}
                    <button
                        onClick={onClose}
                        className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors"
                        title="关闭"
                    >
                        <X size={20} strokeWidth={2.5} />
                    </button>
                </div>
            </div>

            {/* 面板内容 */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
                <div className="p-8 space-y-8">

                    {/* 1. Emoji & 名称 */}
                    <div className="flex gap-5">
                        <div className="w-24 shrink-0">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block">外观</label>
                            <div className="relative group">
                                <input
                                    type="text"
                                    value={form.emoji}
                                    onChange={e => handleChange('emoji', e.target.value)}
                                    className="w-full h-24 bg-white border-2 border-blue-100 rounded-3xl text-center text-5xl focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
                                    placeholder="?"
                                />
                                <div className="absolute inset-0 rounded-3xl ring-2 ring-blue-400 opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none"></div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block">名称</label>
                            <input
                                type="text"
                                value={form.name}
                                onChange={e => handleChange('name', e.target.value)}
                                required
                                className="w-full h-24 bg-white border-2 border-blue-100 rounded-3xl px-6 text-xl font-bold text-slate-700 placeholder-slate-300 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
                                placeholder="给它起个名字..."
                            />
                        </div>
                    </div>

                    {/* 2. 类型选择 */}
                    <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 block">功能类型</label>
                        <div className="grid grid-cols-2 gap-3">
                            {GADGET_TYPES.map(type => (
                                <button
                                    key={type.value}
                                    type="button"
                                    onClick={() => handleChange('type', type.value)}
                                    className={`
                                        flex items-center gap-3 px-4 py-3 rounded-2xl border-2 text-sm font-bold transition-all relative overflow-hidden
                                        ${form.type === type.value
                                            ? `${type.bg.replace('50', '100')} ${type.color.replace('text-', 'border-')} shadow-sm`
                                            : 'bg-white border-slate-100 text-slate-500 hover:border-blue-200 hover:bg-blue-50/50'}
                                    `}
                                >
                                    <div className={`relative z-10 p-1.5 rounded-lg ${form.type === type.value ? 'bg-white/60' : 'bg-slate-100'}`}>
                                        {type.icon}
                                    </div>
                                    <span className="relative z-10">{type.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 3. 颜色光晕 */}
                    <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 block">能量光环</label>
                        <div className="flex flex-wrap gap-4 bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
                            {COLOR_OPTIONS.map(color => (
                                <button
                                    key={color}
                                    type="button"
                                    onClick={() => handleChange('color', color)}
                                    className={`
                                        w-10 h-10 rounded-2xl transition-all relative flex items-center justify-center
                                        ${COLOR_MAP[color].split(' ')[0]}
                                        ${form.color === color ? 'scale-110 shadow-md ring-2 ring-offset-2 ring-blue-400' : 'hover:scale-105 hover:shadow-sm opacity-70 hover:opacity-100'}
                                    `}
                                >
                                    {form.color === color && <div className="w-2 h-2 bg-current rounded-full opacity-50"></div>}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 4. 详细描述 */}
                    <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 block">使用说明书</label>
                        <textarea
                            rows={5}
                            value={form.description}
                            onChange={e => handleChange('description', e.target.value)}
                            required
                            className="w-full bg-blue-50/30 border-2 border-blue-100/50 rounded-3xl p-5 text-sm font-medium text-slate-600 placeholder-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all resize-none leading-relaxed"
                            placeholder="这个道具有什么神奇的效果？"
                        />
                    </div>
                </div>

                {/* 底部按钮 */}
                <div className="p-6 border-t border-blue-100/50 bg-white/50 backdrop-blur-sm sticky bottom-0">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:from-slate-400 disabled:to-slate-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all disabled:shadow-none"
                    >
                        <Save size={20} />
                        {loading ? '保存中...' : (isCreating ? '创建道具' : '保存修改')}
                    </button>
                </div>
            </form>
        </>
    );
}