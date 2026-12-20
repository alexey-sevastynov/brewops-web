import { describe, expect, it } from "vitest";
import { workspacePlanKeys } from "@/modules/workspace/constants/workspace-plan-keys";
import { workspaceRoleKeys } from "@/modules/workspace/constants/workspace-role-keys";
import {
    isAdminRole,
    isFreePlan,
    isOwnerOrAdminRole,
    isOwnerRole,
} from "@/modules/workspace/utils/guards";

describe("workspace role guards", () => {
    it("detects owner role", () => {
        expect(isOwnerRole(workspaceRoleKeys.owner)).toBe(true);
        expect(isOwnerRole(workspaceRoleKeys.admin)).toBe(false);
        expect(isOwnerRole(workspaceRoleKeys.custom)).toBe(false);
    });

    it("detects admin role", () => {
        expect(isAdminRole(workspaceRoleKeys.admin)).toBe(true);
        expect(isAdminRole(workspaceRoleKeys.owner)).toBe(false);
        expect(isAdminRole(workspaceRoleKeys.custom)).toBe(false);
    });

    it("detects owner or admin role", () => {
        expect(isOwnerOrAdminRole(workspaceRoleKeys.owner)).toBe(true);
        expect(isOwnerOrAdminRole(workspaceRoleKeys.admin)).toBe(true);
        expect(isOwnerOrAdminRole(workspaceRoleKeys.custom)).toBe(false);
    });
});

describe("isFreePlan", () => {
    it("returns true only for free plan", () => {
        expect(isFreePlan(workspacePlanKeys.free)).toBe(true);
        expect(isFreePlan(workspacePlanKeys.pro)).toBe(false);
        expect(isFreePlan(workspacePlanKeys.business)).toBe(false);
    });
});
