import { Sparkles } from "lucide-react";
import { Switch } from "@/shared/ui/switch/Switch";
import { cn } from "@/shared/lib/cn";
import { resourceNames } from "@/shared/constants/resource-names";
import { permissionActions } from "@/shared/enums/permission-action";
import { ShopAccessItemState } from "@/modules/workspace/types/shop-access-item-state";

export const aiAnalysisPermission = `${resourceNames.aiAnalysis}:${permissionActions.read}`;

interface AiAnalysisCapabilityToggleProps {
    value: ShopAccessItemState[];
    onChange: (value: ShopAccessItemState[]) => void;
    isAdminRole: boolean;
}

export function AiAnalysisCapabilityToggle({
    value,
    onChange,
    isAdminRole: adminRole,
}: AiAnalysisCapabilityToggleProps) {
    const isEnabled = value.some((item) => item.permissions.includes(aiAnalysisPermission));

    const toggleAiAnalysis = (enabled: boolean) => {
        onChange(
            value.map((item) => {
                const permissions = enabled
                    ? Array.from(new Set([...item.permissions, aiAnalysisPermission]))
                    : item.permissions.filter((permission) => permission !== aiAnalysisPermission);

                return { ...item, permissions };
            }),
        );
    };

    return (
        <div className="space-y-2">
            <label className="text-muted-foreground text-xs font-semibold uppercase">
                Додаткові можливості
            </label>

            <div className="flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/15">
                    <Sparkles className="h-5 w-5 text-amber-500" />
                </span>

                <div className="min-w-0 flex-1">
                    <div className="text-foreground text-sm font-semibold">AI-аналіз таблиць</div>
                    <div className="text-muted-foreground mt-0.5 text-xs">
                        Дозволяє аналізувати дані у всіх доступних для читання модулів (окрім
                        довідників).
                    </div>
                </div>

                <Switch
                    checked={adminRole ? true : isEnabled}
                    disabled={adminRole}
                    onCheckedChange={toggleAiAnalysis}
                    className={cn("mt-0.5 shrink-0")}
                    aria-label="AI-аналіз таблиць"
                />
            </div>
        </div>
    );
}
