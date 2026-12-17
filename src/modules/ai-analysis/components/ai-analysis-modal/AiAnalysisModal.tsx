"use client";

import { useRouter } from "next/navigation";
import { Table } from "@tanstack/react-table";
import { ModalWindow } from "@/shared/ui/modal-window/ModalWindow";
import { modalWindowSizes } from "@/shared/ui/modal-window/modal-window-size";
import { routeKeys } from "@/shared/constants/route-keys";
import { aiAnalysisLabels } from "@/modules/ai-analysis/constants/ai-analysis-labels";
import { buildModalDescription } from "@/modules/ai-analysis/components/ai-analysis-modal/aiAnalysisModal.funcs";
import { useAiAnalysisModal } from "@/modules/ai-analysis/components/ai-analysis-modal/useAiAnalysisModal";
import { AiAnalysisComposer } from "@/modules/ai-analysis/components/ai-analysis-composer/AiAnalysisComposer";
import { AiAnalysisLoading } from "@/modules/ai-analysis/components/ai-analysis-loading/AiAnalysisLoading";
import { AnalysisInfoCard } from "@/modules/ai-analysis/components/analysis-info-card/AnalysisInfoCard";
import { AnalysisIdlePhase } from "@/modules/ai-analysis/components/analysis-idle-phase/AnalysisIdlePhase";
import { AnswerPhase } from "@/modules/ai-analysis/components/analysis-answer-phase/AnswerPhase";

interface AiAnalysisModalProps<TData> {
    reactTable: Table<TData>;
    coffeeShopId: string;
    onClose: () => void;
}

export function AiAnalysisModal<TData>({ reactTable, coffeeShopId, onClose }: AiAnalysisModalProps<TData>) {
    const router = useRouter();
    const modal = useAiAnalysisModal(reactTable, coffeeShopId);
    const countsText = aiAnalysisLabels.tableCounts(modal.counts.rowsCount, modal.counts.columnsCount);

    return (
        <ModalWindow
            open
            onOpenChange={(open) => {
                if (!open) onClose();
            }}
            title={aiAnalysisLabels.modalTitle}
            description={buildModalDescription(modal.tableTitle, countsText)}
            size={modalWindowSizes.lg}
            footer={
                <AiAnalysisComposer
                    value={modal.inputValue}
                    onChange={modal.setInputValue}
                    onSubmit={modal.handleQuestionSubmit}
                    disabled={modal.limitReached}
                    loading={modal.runner.phase === "loading"}
                />
            }
        >
            <div className="space-y-4">
                <AnalysisInfoCard rowsCount={modal.counts.rowsCount} usage={modal.usage} />
                {modal.runner.phase === "loading" && <AiAnalysisLoading modelName={modal.primaryModel} />}
                {modal.runner.phase === "idle" && (
                    <AnalysisIdlePhase
                        presets={modal.presets}
                        limitReached={modal.limitReached}
                        errorMessage={modal.runner.errorMessage}
                        onPresetSelect={modal.handlePresetSelect}
                        onUpgrade={() => router.push(routeKeys.plan)}
                    />
                )}
                {modal.runner.phase === "answer" && modal.runner.result && modal.runner.activeRequest && (
                    <AnswerPhase
                        label={modal.runner.activeRequest.label}
                        result={modal.runner.result}
                        sendingTelegram={modal.answerActions.sendingTelegram}
                        onBack={modal.handleBack}
                        onCopy={() => void modal.answerActions.handleCopy()}
                        onTelegram={() => void modal.answerActions.handleTelegram()}
                    />
                )}
            </div>
        </ModalWindow>
    );
}
