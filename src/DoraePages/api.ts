// API 服务层
import type { ApiResponse, LoginResponse, WorryResponse, HistoryListResponse, GadgetCollectionResponse } from './types';

const BASE_URL = 'http://localhost:8080';

// 获取 token
const getToken = (): string | null => {
    return localStorage.getItem('doraemon_token');
};

// 通用请求方法
async function request<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    const token = getToken();
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string>),
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

// 用户登录/注册
export async function login(username: string): Promise<ApiResponse<LoginResponse>> {
    return request<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username }),
    });
}

// 退出登录
export async function logout(): Promise<ApiResponse<null>> {
    return request<null>('/auth/logout', {
        method: 'POST',
    });
}


// 提交烦恼
export async function submitWorry(
    content: string,
    forceGadgetName?: string
): Promise<ApiResponse<WorryResponse>> {
    return request<WorryResponse>('/worries', {
        method: 'POST',
        body: JSON.stringify({ content, forceGadgetName }),
    });
}

// 更换道具
export async function regenerateGadget(recordId: string): Promise<ApiResponse<WorryResponse>> {
    return request<WorryResponse>(`/worries/${recordId}/regenerate`, {
        method: 'POST',
    });
}

// 获取历史记录
export async function getWorryHistory(
    page: number = 1,
    pageSize: number = 20,
    gadgetName?: string
): Promise<ApiResponse<HistoryListResponse>> {
    const params = new URLSearchParams({
        page: page.toString(),
        pageSize: pageSize.toString(),
    });

    if (gadgetName) {
        params.append('gadgetName', gadgetName);
    }

    return request<HistoryListResponse>(`/worries?${params.toString()}`);
}

// 删除记录
export async function deleteWorry(recordId: string): Promise<ApiResponse<null>> {
    return request<null>(`/worries/${recordId}`, {
        method: 'DELETE',
    });
}

// 获取道具图鉴
export async function getGadgetCollection(): Promise<ApiResponse<GadgetCollectionResponse>> {
    return request<GadgetCollectionResponse>('/gadgets/collection');
}

// 搜索道具使用情况
export async function searchGadgetUsage(
    keyword?: string,
    page: number = 1,
    pageSize: number = 20
): Promise<ApiResponse<HistoryListResponse>> {
    const params = new URLSearchParams({
        page: page.toString(),
        pageSize: pageSize.toString(),
    });

    if (keyword && keyword.trim()) {
        params.append('keyword', keyword.trim());
    }

    return request<HistoryListResponse>(`/worries/search?${params.toString()}`);
}

// 修改烦恼记录
export async function updateWorryRecord(
    recordId: string,
    newContent: string
): Promise<ApiResponse<WorryResponse>> {
    return request<WorryResponse>(`/worries/${recordId}`, {
        method: 'PUT',
        body: JSON.stringify({ newContent }),
    });
}

// 生成语音

// 生成周报
export async function generateWeeklyReport(): Promise<ApiResponse<{ reportContent: string; generatedAt: string }>> {
    return request<{ reportContent: string; generatedAt: string }>('/reports/weekly', {
        method: 'POST',
    });
}
