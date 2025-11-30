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
