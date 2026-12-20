import { employerPositionKeys } from "@/modules/employee/enums/employer-position-key";
import type { Employee } from "@/modules/employee/types/employee";

export function createEmployee(overrides: Partial<Employee> = {}): Employee {
    return {
        _id: "employee-1",
        name: "Олена",
        position: employerPositionKeys.barista,
        isActive: true,
        ...overrides,
    };
}
