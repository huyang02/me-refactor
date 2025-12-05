import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Trash2, 
  Save, 
  X, 
  LayoutGrid, 
  List, 
  Zap, 
  Box, 
  BookOpen, 
  Car, 
  Coffee, 
  Ghost, 
  Shield, 
  Sparkles,
  ChevronRight,
  Bell
} from 'lucide-react';

// --- 类型定义 ---
interface AdminGadget {
    id: number;
    name: string;
    emoji: string;
    description: string;
    type: 'LEARNING' | 'TRAFFIC' | 'LIFE' | 'PRANK' | 'DEFENSE';
    color: string;
    createTime?: string;
}

// --- 模拟数据 ---
const MOCK_DATA: AdminGadget[] = [
    { id: 1, name: '任意门', emoji: '🚪', description: '打开门就可以去任何想去的地方，跨越空间的限制。', type: 'TRAFFIC', color: 'bg-pink-100', createTime: '2112-09-03' },
    { id: 2, name: '竹蜻蜓', emoji: '🚁', description: '戴在头上就可以在空中自由飞翔，续航8小时。', type: 'TRAFFIC', color: 'bg-yellow-100', createTime: '2112-09-04' },
    { id: 3, name: '记忆面包', emoji: '🍞', description: '印在书上吃下去就能记住内容，考试神器。', type: 'LEARNING', color: 'bg-green-100', createTime: '2112-09-05' },
    { id: 4, name: '空气炮', emoji: '💨', description: '套在手上可以发射空气冲击波，虽然威力不大但能击退敌人。', type: 'DEFENSE', color: 'bg-gray-100', createTime: '2112-09-06' },
    { id: 5, name: '时间包袱皮', emoji: '🕰️', description: '红色面让时间倒流，蓝色面让时间前进。', type: 'LIFE', color: 'bg-red-100', createTime: '2112-09-07' },
    { id: 6, name: '翻译蒟蒻', emoji: '🍮', description: '吃下去就能听懂任何语言，包括外星语。', type: 'LEARNING', color: 'bg-indigo-100', createTime: '2112-09-08' },
];

// --- 常量配置 ---
const GADGET_TYPES = [
    { value: 'LEARNING', label: '学习类', icon: <BookOpen size={16} />, color: 'text-blue-500', bg: 'bg-blue-50 border-blue-200' },
    { value: 'TRAFFIC', label: '交通类', icon: <Car size={16} />, color: 'text-pink-500', bg: 'bg-pink-50 border-pink-200' },
    { value: 'LIFE', label: '生活类', icon: <Coffee size={16} />, color: 'text-green-500', bg: 'bg-green-50 border-green-200' },
    { value: 'PRANK', label: '恶作剧', icon: <Ghost size={16} />, color: 'text-yellow-600', bg: 'bg-yellow-50 border-yellow-200' },
    { value: 'DEFENSE', label: '防御类', icon: <Shield size={16} />, color: 'text-red-500', bg: 'bg-red-50 border-red-200' }
] as const;

// 颜色映射：清新的马卡龙色系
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
};

// --- 组件 ---

export default function DoraemonGadgetCenter() {
    // State
    const [gadgets, setGadgets] = useState<AdminGadget[]>(MOCK_DATA);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState<string>('ALL');
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    
    // Derived State
    const activeGadget = useMemo(() => {
        if (isCreating) {
            return { id: 0, name: '', emoji: '', description: '', type: 'LIFE', color: 'bg-blue-100' } as AdminGadget;
        }
        return gadgets.find(g => g.id === selectedId) || null;
    }, [selectedId, isCreating, gadgets]);

    const filteredGadgets = gadgets.filter(g => {
        const matchSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          g.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchType = filterType === 'ALL' || g.type === filterType;
        return matchSearch && matchType;
    });

    // Handlers
    const handleSave = (gadget: AdminGadget) => {
        if (isCreating) {
            const newGadget = { ...gadget, id: Date.now(), createTime: new Date().toISOString().split('T')[0] };
            setGadgets([newGadget, ...gadgets]);
        } else {
            setGadgets(gadgets.map(g => g.id === gadget.id ? gadget : g));
        }
        closePanel();
    };

    const handleDelete = (id: number) => {
        if (window.confirm('真的要丢掉这个道具吗？')) {
            setGadgets(gadgets.filter(g => g.id !== id));
            if (selectedId === id) closePanel();
        }
    };

    const closePanel = () => {
        setSelectedId(null);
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

            {/* 主内容区 */}
            <main className={`flex-1 flex flex-col transition-all duration-500 ease-out z-10 ${activeGadget ? 'mr-[450px]' : ''}`}>
                
                {/* 顶部导航栏 */}
                <header className="h-24 px-8 flex items-center justify-between bg-white/60 backdrop-blur-md sticky top-0 z-20 border-b border-blue-100/50">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 ring-4 ring-white">
                            <Bell className="text-white fill-white animate-bounce-slow" size={24} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                                四次元道具库 <Sparkles className="text-yellow-400 fill-yellow-400" size={18} />
                            </h1>
                            <p className="text-xs text-blue-500 font-medium ml-0.5">DORAEMON SECRET GADGETS</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* 搜索框 (胶囊形状) */}
                        <div className="relative group transition-all duration-300">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            <div className="relative bg-white rounded-full flex items-center shadow-sm border border-blue-100 group-focus-within:border-blue-400 group-focus-within:ring-2 group-focus-within:ring-blue-100 transition-all">
                                <Search className="ml-4 text-blue-400" size={18} />
                                <input 
                                    type="text" 
                                    placeholder="寻找神奇道具..." 
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    className="pl-3 pr-6 py-2.5 bg-transparent text-sm w-64 focus:w-80 outline-none text-slate-700 placeholder:text-blue-300/70 transition-all rounded-full"
                                />
                            </div>
                        </div>

                        {/* 视图切换 */}
                        <div className="flex bg-white p-1 rounded-full border border-blue-100 shadow-sm">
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
                            onClick={() => { setIsCreating(true); setSelectedId(null); }}
                            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                        >
                            <Plus size={18} strokeWidth={3} />
                            <span>变出新道具</span>
                        </button>
                    </div>
                </header>

                {/* 过滤器 Tabs (悬浮风格) */}
                <div className="px-8 py-6 flex gap-3 overflow-x-auto no-scrollbar z-10">
                    <button 
                        onClick={() => setFilterType('ALL')}
                        className={`px-5 py-2 rounded-2xl text-sm font-bold border transition-all shadow-sm ${filterType === 'ALL' ? 'bg-white text-blue-600 border-blue-200 shadow-blue-200/50 ring-2 ring-blue-100' : 'bg-white/50 text-slate-500 border-transparent hover:bg-white hover:text-blue-500'}`}
                    >
                        全部道具
                    </button>
                    {GADGET_TYPES.map(t => (
                        <button
                            key={t.value}
                            onClick={() => setFilterType(t.value)}
                            className={`px-5 py-2 rounded-2xl text-sm font-bold border transition-all flex items-center gap-2 shadow-sm ${filterType === t.value ? 'bg-white ring-2 ring-blue-50 shadow-md scale-105 ' + t.color + ' ' + t.bg.split(' ')[1] : 'bg-white/50 text-slate-500 border-transparent hover:bg-white hover:text-slate-700'}`}
                        >
                            <span className={filterType === t.value ? '' : 'opacity-50'}>{t.icon}</span>
                            {t.label}
                        </button>
                    ))}
                </div>

                {/* 内容区域 */}
                <div className="flex-1 overflow-y-auto px-8 pb-32">
                    {filteredGadgets.length === 0 ? (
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
                                        onClick={() => { setSelectedId(gadget.id); setIsCreating(false); }}
                                        className={`
                                            group relative cursor-pointer bg-white rounded-3xl transition-all duration-300 overflow-hidden border
                                            ${selectedId === gadget.id 
                                                ? 'border-blue-400 shadow-[0_0_40px_-10px_rgba(59,130,246,0.4)] scale-[1.02] ring-4 ring-blue-50' 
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
                                                {/* 状态指示灯 */}
                                                <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${typeInfo.bg.split(' ')[0].replace('50', '400')}`}></div>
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

            {/* 3. 右侧编辑面板 (未来感白板) */}
            <aside 
                className={`
                    fixed top-4 right-4 bottom-4 w-[430px] bg-white/90 backdrop-blur-2xl rounded-[32px] shadow-2xl z-30 border border-white/50
                    transform transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex flex-col overflow-hidden ring-1 ring-black/5
                    ${activeGadget ? 'translate-x-0 opacity-100' : 'translate-x-[110%] opacity-0'}
                `}
            >
                {activeGadget && (
                    <EditPanel 
                        key={activeGadget.id || 'new'}
                        gadget={activeGadget}
                        isCreating={isCreating}
                        onClose={closePanel}
                        onSave={handleSave}
                        onDelete={() => handleDelete(activeGadget.id)}
                    />
                )}
            </aside>

            {/* 移动端遮罩 */}
            {activeGadget && (
                <div className="fixed inset-0 bg-blue-900/20 backdrop-blur-[2px] z-20 lg:hidden" onClick={closePanel} />
            )}
        </div>
    );
}

// --- 子组件：编辑面板 ---
function EditPanel({ gadget, isCreating, onClose, onSave, onDelete }: any) {
    const [form, setForm] = useState(gadget);
    
    // 颜色选项
    const COLOR_OPTIONS = [
        'bg-blue-100', 'bg-pink-100', 'bg-green-100', 'bg-yellow-100',
        'bg-red-100', 'bg-purple-100', 'bg-orange-100', 'bg-gray-100'
    ];

    const handleChange = (key: string, value: any) => {
        setForm({ ...form, [key]: value });
    };

    return (
        <>
            {/* 面板头部 */}
            <div className="h-20 flex items-center justify-between px-8 bg-gradient-to-r from-blue-50/50 to-white border-b border-blue-100/50 shrink-0">
                <div>
                    <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                        {isCreating ? '✨ 变出道具' : '🛠️ 改造道具'}
                    </h2>
                </div>
                <div className="flex items-center gap-2">
                    {!isCreating && (
                        <button 
                            onClick={onDelete}
                            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                            title="丢弃"
                        >
                            <Trash2 size={18} />
                        </button>
                    )}
                    <button 
                        onClick={onClose}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>
            </div>

            {/* 面板内容 */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                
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
                        className="w-full bg-blue-50/30 border-2 border-blue-100/50 rounded-3xl p-5 text-sm font-medium text-slate-600 placeholder-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all resize-none leading-relaxed"
                        placeholder="这个道具有什么神奇的效果？(注意：请勿用于恶作剧...)"
                    />
                </div>
            </div>

            {/* 底部按钮 */}
            <div className="p-6 border-t border-blue-100/50 bg-white/50 backdrop-blur-sm sticky bottom-0">
                <button 
                    onClick={() => onSave(form)}
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all"
                >
                    <Save size={20} />
                    {isCreating ? '放入百宝袋' : '保存修改'}
                </button>
            </div>
        </>
    );
}