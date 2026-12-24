"use client";

import { Card } from "@/shared/ui/card/Card";
import { formatCurrency } from "@/shared/utils/currency";
import { Privat24Summary } from "@/modules/privat24/types/privat24";

interface Privat24SummaryCardsProps {
    summary: Privat24Summary;
}

export function Privat24SummaryCards({ summary }: Privat24SummaryCardsProps) {
    const currency = summary.currency || "UAH";

    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-4">
                <div className="text-muted-foreground text-xs font-medium">Надходження</div>
                <div className="mt-1 text-xl font-bold text-green-600 dark:text-green-400">
                    +{formatCurrency(summary.totalIncoming, currency)}
                </div>
                <div className="text-muted-foreground mt-0.5 text-xs">
                    Операцій: {summary.incomingCount}
                </div>
            </Card>
            <Card className="p-4">
                <div className="text-muted-foreground text-xs font-medium">Списання</div>
                <div className="mt-1 text-xl font-bold text-rose-600 dark:text-rose-400">
                    -{formatCurrency(summary.totalOutgoing, currency)}
                </div>
                <div className="text-muted-foreground mt-0.5 text-xs">
                    Операцій: {summary.outgoingCount}
                </div>
            </Card>
            <Card className="p-4">
                <div className="text-muted-foreground text-xs font-medium">Чистий грошовий потік</div>
                <div
                    className={`mt-1 text-xl font-bold ${
                        summary.netFlow >= 0
                            ? "text-green-600 dark:text-green-400"
                            : "text-rose-600 dark:text-rose-400"
                    }`}
                >
                    {summary.netFlow >= 0 ? "+" : ""}
                    {formatCurrency(summary.netFlow, currency)}
                </div>
                <div className="text-muted-foreground mt-0.5 text-xs">
                    Усього записів: {summary.totalCount}
                </div>
            </Card>
            <Card className="p-4">
                <div className="text-muted-foreground text-xs font-medium">Поточний залишок</div>
                <div className="text-foreground mt-1 text-xl font-bold">
                    {formatCurrency(summary.totalBalanceOut, currency)}
                </div>
                <div className="text-muted-foreground mt-0.5 text-xs">Еквівалент у {currency}</div>
            </Card>
        </div>
    );
}
