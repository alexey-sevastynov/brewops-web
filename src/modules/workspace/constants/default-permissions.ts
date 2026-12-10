import { resourceNames, ResourceName } from "@/shared/constants/resource-names";
import { permissionActions } from "@/shared/enums/permission-action";

export const mandatoryReadResources: readonly ResourceName[] = [
    resourceNames.statistics,
    resourceNames.employees,
    resourceNames.dailyReports,
    resourceNames.expenseReports,
];

export const mandatoryReadPermissions: string[] = mandatoryReadResources.map(
    (resource) => `${resource}:${permissionActions.read}`,
);

export const defaultPermissions: string[] = [...mandatoryReadPermissions];

export function isMandatoryReadResource(resource: ResourceName) {
    return mandatoryReadResources.includes(resource);
}

export function withMandatoryReadPermissions(permissions: string[] = []): string[] {
    return Array.from(new Set([...permissions, ...mandatoryReadPermissions]));
}
