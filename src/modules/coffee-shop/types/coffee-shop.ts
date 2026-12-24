import { EntityTimestamps } from "@/shared/types/entity-timestamps";
import { WithObjectId } from "@/shared/types/with-object-id";
import { WorkspaceRoleKey } from "@/modules/workspace/types/workspace-role-key";

interface CoffeeShopWorkspaceInfo {
    _id: string;
    name: string;
    ownerName?: string;
    ownerEmail?: string;
}

interface CoffeeShopMyAccess {
    role: WorkspaceRoleKey;
    permissions: string[];
    isOwner: boolean;
}

export interface CoffeeShopStats {
    activeEmployeesCount: number;
    totalEmployeesCount: number;
    workingDaysCount: number;
    reportsCount: number;
    lastReportDate: string | null;
    totalNetProfit: number | null;
    averageNetProfitPerShift: number | null;
}

export interface CoffeeShop extends WithObjectId, EntityTimestamps {
    name: string;
    workspaceId: string;
    isActive: boolean;
    workStartDate?: string;
    workEndDate?: string;
    stats?: CoffeeShopStats;
    myAccess?: CoffeeShopMyAccess;
    description?: string;
    address?: string;
    telegramChatId?: string;
    kavappEmail?: string;
    kavappPassword?: string;
    kavappPointId?: string;
    privat24ClientId?: string;
    privat24Token?: string;
    privat24Iban?: string;
    hasPrivat24Integration?: boolean;
    workspace?: CoffeeShopWorkspaceInfo;
}
