import React, { useState, useEffect } from 'react';
import {
    getAllGadgets,
    createGadget,
    updateGadget,
    deleteGadget,
    deleteGadgets,
    getGadgetStatistics,
    uploadGadgetImage
} from './api';
import type {
    AdminGadget,
    AdminGadgetStatsResponse,
    GadgetCreateRequest
} from './types';
import type { ApiResponse } from './types';

// 道具类型选项
const GADGET_TYPES = [
    { value: 'LEARNING', label: '学习类', color: 'text-blue-600' },
    { value: 'TRAFFIC', label: '交通类', color: 'text-pink-600' },
    { value: 'LIFE', label: '生活类', color: 'text-green-600' },
    { value: 'PRANK', label: '恶作剧类', color: 'text-yellow-600' },
    { value: 'DEFENSE', label: '防御类', color: 'text-red-600' }
];

// 颜色选项
const COLOR_OPTIONS = [
    'bg-blue-100', 'bg-pink-100', 'bg-green-100', 'bg-yellow-100',
    'bg-red-100', 'bg-purple-100', 'bg-orange-100', 'bg-gray-100',
    'bg-indigo-100', 'bg-teal-100'
];

export function AdminPage() {
    const [gadgets, setGadgets] = useState<AdminGadget[]>([]);
    const [statistics, setStatistics] = useState<AdminGadgetStatsResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingGadget, setEditingGadget] = useState<AdminGadget | null>(null);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [formData, setFormData] = useState<GadgetCreateRequest>({
        name: '',
        emoji: '',
        description: '',
        type: 'LIFE',
        color: 'bg-blue-100'
    });
    const [searchName, setSearchName] = useState('');
    const [filterType, setFilterType] = useState('');

    // 加载道具列表
    const loadGadgets = async () => {
        setLoading(true);
        try {
            const response: ApiResponse<AdminGadget[]> = await getAllGadgets();
            if (response.code === 200) {
                setGadgets(response.data);
            }
        } catch (error) {
            console.error('加载道具列表失败:', error);
            alert('加载道具列表失败');
        } finally {
            setLoading(false);
        }
    };

    // 加载统计信息
    const loadStatistics = async () => {
        try {
            const response: ApiResponse<AdminGadgetStatsResponse> = await getGadgetStatistics();
            if (response.code === 200) {
                setStatistics(response.data);
            }
        } catch (error) {
            console.error('加载统计信息失败:', error);
        }
    };

    useEffect(() => {
        loadGadgets();
        loadStatistics();
    }, []);

    // 处理表单提交
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // 验证表单数据
        if (!formData.name || !formData.description || !formData.type || !formData.color) {
            alert('请填写所有必填字段');
            return;
        }

        setLoading(true);

        try {
            if (editingGadget) {
                // 更新道具
                const submitData = {
                    name: formData.name,
                    emoji: formData.emoji || '',
                    description: formData.description,
                    type: formData.type,
                    color: formData.color
                };
                const response: ApiResponse<string> = await updateGadget(editingGadget.id, submitData);
                if (response.code === 200) {
                    alert('更新成功');
                    setIsModalOpen(false);
                    setEditingGadget(null);
                    resetForm();
                    loadGadgets();
                } else {
                    alert(`更新失败: ${response.message || '未知错误'}`);
                }
            } else {
                // 创建道具
                const response: ApiResponse<string> = await createGadget(formData);
                if (response.code === 200) {
                    alert('创建成功');
                    setIsModalOpen(false);
                    resetForm();
                    loadGadgets();
                    loadStatistics();
                } else {
                    alert(`创建失败: ${response.message || '未知错误'}`);
                }
            }
        } catch (error) {
            console.error('操作失败:', error);
            alert(`${editingGadget ? '更新' : '创建'}失败: ${error instanceof Error ? error.message : '网络错误'}`);
        } finally {
            setLoading(false);
        }
    };

    // 处理删除
    const handleDelete = async (id: number) => {
        if (!confirm('确定要删除这个道具吗？')) return;

        try {
            const response: ApiResponse<string> = await deleteGadget(id);
            if (response.code === 200) {
                alert('删除成功');
                loadGadgets();
                loadStatistics();
            }
        } catch (error) {
            console.error('删除失败:', error);
            alert('删除失败');
        }
    };

    // 批量删除
    const handleBatchDelete = async () => {
        if (selectedIds.length === 0) {
            alert('请先选择要删除的道具');
            return;
        }

        if (!confirm(`确定要删除选中的 ${selectedIds.length} 个道具吗？`)) return;

        try {
            const response: ApiResponse<string> = await deleteGadgets(selectedIds);
            if (response.code === 200) {
                alert('批量删除成功');
                setSelectedIds([]);
                loadGadgets();
                loadStatistics();
            }
        } catch (error) {
            console.error('批量删除失败:', error);
            alert('批量删除失败');
        }
    };

    // 打开编辑模态框
    const openEditModal = (gadget?: AdminGadget) => {
        if (gadget) {
            setEditingGadget(gadget);
            setFormData({
                name: gadget.name,
                emoji: gadget.emoji,
                description: gadget.description,
                type: gadget.type,
                color: gadget.color
            });
        } else {
            resetForm();
        }
        setIsModalOpen(true);
    };

    // 重置表单
    const resetForm = () => {
        setFormData({
            name: '',
            emoji: '',
            description: '',
            type: 'LIFE',
            color: 'bg-blue-100'
        });
        setEditingGadget(null);
    };

    // 处理选择
    const handleSelect = (id: number) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(selectedId => selectedId !== id) : [...prev, id]
        );
    };

    // 处理全选
    const handleSelectAll = () => {
        setSelectedIds(prev =>
            prev.length === filteredGadgets.length ? [] : filteredGadgets.map(g => g.id)
        );
    };

    // 过滤后的道具列表
    const filteredGadgets = gadgets.filter(gadget => {
        const matchesName = !searchName || gadget.name.toLowerCase().includes(searchName.toLowerCase());
        const matchesType = !filterType || gadget.type === filterType;
        return matchesName && matchesType;
    });

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <div className="max-w-7xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold text-gray-800">道具管理</h1>
                        <button
                            onClick={() => openEditModal()}
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                        >
                            新增道具
                        </button>
                    </div>

                    {/* 统计信息 */}
                    {statistics && (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                            <div className="bg-blue-50 p-4 rounded-lg">
                                <div className="text-2xl font-bold text-blue-600">{statistics.total}</div>
                                <div className="text-sm text-gray-600">总数量</div>
                            </div>
                            {GADGET_TYPES.map(type => (
                                <div key={type.value} className={`${type.color} bg-opacity-10 p-4 rounded-lg`}>
                                    <div className={`text-2xl font-bold ${type.color}`}>
                                        {statistics[type.value.toLowerCase() as keyof AdminGadgetStatsResponse] || 0}
                                    </div>
                                    <div className="text-sm text-gray-600">{type.label}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* 搜索和筛选 */}
                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <input
                            type="text"
                            placeholder="搜索道具名称..."
                            value={searchName}
                            onChange={(e) => setSearchName(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">所有类型</option>
                            {GADGET_TYPES.map(type => (
                                <option key={type.value} value={type.value}>{type.label}</option>
                            ))}
                        </select>
                        {selectedIds.length > 0 && (
                            <button
                                onClick={handleBatchDelete}
                                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
                            >
                                批量删除 ({selectedIds.length})
                            </button>
                        )}
                    </div>

                    {/* 道具列表 */}
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="border border-gray-200 px-4 py-3 text-left">
                                        <input
                                            type="checkbox"
                                            checked={selectedIds.length === filteredGadgets.length && filteredGadgets.length > 0}
                                            onChange={handleSelectAll}
                                            className="rounded"
                                        />
                                    </th>
                                    <th className="border border-gray-200 px-4 py-3 text-left">ID</th>
                                    <th className="border border-gray-200 px-4 py-3 text-left">名称</th>
                                    <th className="border border-gray-200 px-4 py-3 text-left">图标</th>
                                    <th className="border border-gray-200 px-4 py-3 text-left">类型</th>
                                    <th className="border border-gray-200 px-4 py-3 text-left">描述</th>
                                    <th className="border border-gray-200 px-4 py-3 text-left">颜色</th>
                                    <th className="border border-gray-200 px-4 py-3 text-left">创建时间</th>
                                    <th className="border border-gray-200 px-4 py-3 text-left">操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredGadgets.map((gadget) => (
                                    <tr key={gadget.id} className="hover:bg-gray-50">
                                        <td className="border border-gray-200 px-4 py-3">
                                            <input
                                                type="checkbox"
                                                checked={selectedIds.includes(gadget.id)}
                                                onChange={() => handleSelect(gadget.id)}
                                                className="rounded"
                                            />
                                        </td>
                                        <td className="border border-gray-200 px-4 py-3">{gadget.id}</td>
                                        <td className="border border-gray-200 px-4 py-3 font-medium">{gadget.name}</td>
                                        <td className="border border-gray-200 px-4 py-3 text-2xl">{gadget.emoji}</td>
                                        <td className="border border-gray-200 px-4 py-3">
                                            <span className={`inline-block px-2 py-1 rounded text-sm ${
                                                GADGET_TYPES.find(t => t.value === gadget.type)?.color || 'text-gray-600'
                                            }`}>
                                                {GADGET_TYPES.find(t => t.value === gadget.type)?.label}
                                            </span>
                                        </td>
                                        <td className="border border-gray-200 px-4 py-3 max-w-xs truncate">
                                            {gadget.description}
                                        </td>
                                        <td className="border border-gray-200 px-4 py-3">
                                            <div className={`w-6 h-6 rounded ${gadget.color}`}></div>
                                        </td>
                                        <td className="border border-gray-200 px-4 py-3 text-sm">
                                            {gadget.createTime ? new Date(gadget.createTime).toLocaleDateString() : '-'}
                                        </td>
                                        <td className="border border-gray-200 px-4 py-3">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => openEditModal(gadget)}
                                                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors"
                                                >
                                                    编辑
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(gadget.id)}
                                                    className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                                                >
                                                    删除
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredGadgets.length === 0 && !loading && (
                        <div className="text-center py-8 text-gray-500">
                            暂无数据
                        </div>
                    )}
                </div>
            </div>

            {/* 编辑模态框 */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => { setIsModalOpen(false); resetForm(); }}>
                    <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative" onClick={(e) => e.stopPropagation()}>
                        {/* 关闭按钮 */}
                        <button
                            onClick={() => {
                                setIsModalOpen(false);
                                resetForm();
                            }}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                            title="关闭"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <h2 className="text-xl font-bold mb-4 pr-8">
                            {editingGadget ? '编辑道具' : '新增道具'}
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        道具名称 *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Emoji图标
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.emoji}
                                        onChange={(e) => setFormData({ ...formData, emoji: e.target.value })}
                                        placeholder="例如: 🚪"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        道具类型 *
                                    </label>
                                    <select
                                        required
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        {GADGET_TYPES.map(type => (
                                            <option key={type.value} value={type.value}>{type.label}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        道具颜色 *
                                    </label>
                                    <div className="grid grid-cols-5 gap-2">
                                        {COLOR_OPTIONS.map(color => (
                                            <div
                                                key={color}
                                                onClick={() => setFormData({ ...formData, color: color })}
                                                className={`h-10 rounded cursor-pointer border-2 ${
                                                    formData.color === color ? 'border-blue-500' : 'border-gray-300'
                                                } ${color}`}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        道具描述 *
                                    </label>
                                    <textarea
                                        required
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsModalOpen(false);
                                        resetForm();
                                    }}
                                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    取消
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors"
                                >
                                    {loading ? '保存中...' : (editingGadget ? '更新' : '创建')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}