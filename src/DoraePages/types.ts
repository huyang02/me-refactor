// 类型定义文件
export interface Gadget {
    name: string;
    emoji: string;
    description: string;
    dialogue: string;
    type: string;
    color: string;
    firstObtainedAt?: string;
}

export interface HistoryRecord {
    id: string;
    date: string;
    worry: string;
    gadget: Gadget;
    createTime?: string;
}

export interface User {
    id: string;
    nickname: string;
    dorayakiCount: number;
    role: string;
}

export interface ApiResponse<T> {
    code: number;
    message: string;
    data: T;
    timestamp: number;
}

export interface LoginResponse {
    token: string;
    user: User;
}

export interface WorryResponse {
    recordId: string;
    worryContent: string;
    createTime: string;
    gadget: Gadget;
    userDorayakiCount?: number;
}

export interface HistoryListResponse {
    list: HistoryRecord[];
    total: number;
    page: number;
}

export interface GadgetCollectionResponse {
    unlockedCount: number;
    totalGadgets: number;
    gadgets: Gadget[];
}

// ===== 管理员相关类型定义 =====

// 管理员道具实体（包含数据库中的所有字段）
export interface AdminGadget {
    id: number;
    name: string;
    emoji: string;
    imageUrl?: string;
    description: string;
    type: 'LEARNING' | 'TRAFFIC' | 'LIFE' | 'PRANK' | 'DEFENSE';
    color: string;
    createTime?: string;
    updateTime?: string;
}


// 道具统计响应
export interface AdminGadgetStatsResponse {
    total: number;
    learning?: number;
    traffic?: number;
    life?: number;
    prank?: number;
    defense?: number;
}

// 道具创建/更新请求
export interface GadgetCreateRequest {
    name: string;
    emoji?: string;
    imageUrl?: string;
    description: string;
    type: 'LEARNING' | 'TRAFFIC' | 'LIFE' | 'PRANK' | 'DEFENSE';
    color: string;
}

// 道具查询参数
export interface GadgetQueryParams {
    name?: string;
    type?: string;
    page?: number;
    pageSize?: number;
}

// 文件上传响应
export interface FileUploadResponse {
    url: string;
    fileName: string;
    size: string;
}

// 批量文件上传响应
export interface BatchFileUploadResponse {
    total: number;
    successCount: number;
    failCount: number;
}
