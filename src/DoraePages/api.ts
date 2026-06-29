// API 服务层
import type {
    ApiResponse,
    LoginResponse,
    WorryResponse,
    HistoryListResponse,
    GadgetCollectionResponse,
    AdminGadget,
    AdminGadgetStatsResponse
} from './types';

// API 基础地址：由 Vite 环境变量自动切换
// - 开发（npm run dev）：读取 .env.development → http://localhost:8080
// - 生产（npm run build）：读取 .env.production → /api
// 这样本地调试和部署都不用手动改这个地址
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// 获取普通用户 token
const getToken = (): string | null => {
    return localStorage.getItem('doraemon_token');
};

// 获取管理员 token
const getAdminToken = (): string | null => {
    return localStorage.getItem('admin_token');
};

// 通用请求方法
async function request<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    // 优先使用普通用户token，如果没有则使用管理员token
    const token = getToken() || getAdminToken();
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

// 管理员专用请求方法
async function adminRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    const token = getAdminToken();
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

// ===== 用户铜锣烧管理接口 =====

// 给自己增加铜锣烧
export async function addDorayaki(count: number): Promise<ApiResponse<string>> {
    return request<string>(`/user/dorayaki/add?count=${count}`, {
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

// ===== 管理员登录接口 =====

// 管理员登录
export async function adminLogin(username: string, password: string): Promise<ApiResponse<LoginResponse>> {
    return request<LoginResponse>('/admin/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
    });
}

// 管理员登出
export async function adminLogout(): Promise<ApiResponse<string>> {
    return adminRequest<string>('/admin/logout', {
        method: 'POST',
    });
}

// 生成语音

// 生成周报
export async function generateWeeklyReport(): Promise<ApiResponse<{ reportContent: string; generatedAt: string }>> {
    return request<{ reportContent: string; generatedAt: string }>('/reports/weekly', {
        method: 'POST',
    });
}

// ===== 管理员道具管理接口 =====

// 获取所有道具
export async function getAllGadgets(): Promise<ApiResponse<AdminGadget[]>> {
    return adminRequest<AdminGadget[]>('/admin/gadgets');
}

// 根据ID获取道具
export async function getGadgetById(id: number): Promise<ApiResponse<AdminGadget>> {
    return adminRequest<AdminGadget>(`/admin/gadgets/${id}`);
}

// 分页查询道具
export async function getGadgetsByPage(
    name?: string,
    type?: string
): Promise<ApiResponse<AdminGadget[]>> {
    const params = new URLSearchParams();

    if (name) {
        params.append('name', name);
    }
    if (type) {
        params.append('type', type);
    }

    const queryString = params.toString();
    const endpoint = queryString ? `/admin/gadgets/page?${queryString}` : '/admin/gadgets/page';

    return adminRequest<AdminGadget[]>(endpoint);
}

// 根据类型查询道具
export async function getGadgetsByType(type: string): Promise<ApiResponse<AdminGadget[]>> {
    return adminRequest<AdminGadget[]>(`/admin/gadgets/type/${type}`);
}

// 新增道具
export async function createGadget(gadget: Partial<AdminGadget>): Promise<ApiResponse<string>> {
    return adminRequest<string>('/admin/gadgets', {
        method: 'POST',
        body: JSON.stringify(gadget),
    });
}

// 更新道具
export async function updateGadget(id: number, gadget: Partial<AdminGadget>): Promise<ApiResponse<string>> {
    return adminRequest<string>(`/admin/gadgets/${id}`, {
        method: 'PUT',
        body: JSON.stringify(gadget),
    });
}

// 删除道具
export async function deleteGadget(id: number): Promise<ApiResponse<string>> {
    return adminRequest<string>(`/admin/gadgets/${id}`, {
        method: 'DELETE',
    });
}

// 批量删除道具
export async function deleteGadgets(ids: number[]): Promise<ApiResponse<string>> {
    return adminRequest<string>('/admin/gadgets', {
        method: 'DELETE',
        body: JSON.stringify(ids),
    });
}

// 获取道具统计信息
export async function getGadgetStatistics(): Promise<ApiResponse<AdminGadgetStatsResponse>> {
    return adminRequest<AdminGadgetStatsResponse>('/admin/gadgets/statistics');
}

// 文件上传接口
export async function uploadGadgetImage(file: File): Promise<ApiResponse<{
    url: string;
    fileName: string;
    size: string;
}>> {
    const token = getToken();
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${BASE_URL}/upload/gadget-image`, {
        method: 'POST',
        headers: {
            ...(token && { 'Authorization': `Bearer ${token}` }),
        },
        body: formData,
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

// 批量上传道具图片
export async function uploadGadgetImages(files: File[]): Promise<ApiResponse<{
    total: number;
    successCount: number;
    failCount: number;
}>> {
    const token = getToken();
    const formData = new FormData();

    files.forEach(file => {
        formData.append('files', file);
    });

    const response = await fetch(`${BASE_URL}/upload/gadget-images`, {
        method: 'POST',
        headers: {
            ...(token && { 'Authorization': `Bearer ${token}` }),
        },
        body: formData,
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

// 删除文件
export async function deleteFile(fileUrl: string): Promise<ApiResponse<null>> {
    return request<null>(`/upload/file?url=${encodeURIComponent(fileUrl)}`, {
        method: 'DELETE',
    });
}
