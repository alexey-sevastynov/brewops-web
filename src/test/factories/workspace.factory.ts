import { workspacePlanKeys } from "@/modules/workspace/constants/workspace-plan-keys";
import { workspaceRoleKeys } from "@/modules/workspace/constants/workspace-role-keys";
import type { Workspace } from "@/modules/workspace/types/workspace";

export function createWorkspace(overrides: Partial<Workspace> = {}): Workspace {
    return {
        _id: "workspace-1",
        name: "Мережа",
        planKey: workspacePlanKeys.pro,
        role: workspaceRoleKeys.custom,
        isOwner: false,
        ...overrides,
    };
}
