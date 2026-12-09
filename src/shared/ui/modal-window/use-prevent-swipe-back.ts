"use client";

import { useEffect } from "react";

const modalGuardKey = "__modalSwipeGuard";

const activeGuardIds = new Set<string>();
let nextGuardId = 0;
let guardHref: string | null = null;
let pendingCleanupTimer: number | null = null;
let isPopstateListenerAttached = false;
let overscrollLockCount = 0;
let previousHtmlOverscrollX = "";
let previousBodyOverscrollX = "";

export function usePreventSwipeBack(enabled: boolean) {
    useEffect(() => {
        if (!enabled) {
            return;
        }

        const guardId = `modal-guard-${++nextGuardId}`;
        lockHorizontalOverscroll();
        registerBackGuard(guardId);

        return () => {
            unlockHorizontalOverscroll();
            unregisterBackGuard(guardId);
        };
    }, [enabled]);
}

function isGuardHistoryState(state: unknown): boolean {
    if (typeof state !== "object" || state === null) {
        return false;
    }

    return (state as Record<string, unknown>)[modalGuardKey] === true;
}

function lockHorizontalOverscroll() {
    if (overscrollLockCount === 0) {
        previousHtmlOverscrollX = document.documentElement.style.overscrollBehaviorX;
        previousBodyOverscrollX = document.body.style.overscrollBehaviorX;
        document.documentElement.style.overscrollBehaviorX = "none";
        document.body.style.overscrollBehaviorX = "none";
    }

    overscrollLockCount += 1;
}

function unlockHorizontalOverscroll() {
    overscrollLockCount = Math.max(0, overscrollLockCount - 1);

    if (overscrollLockCount === 0) {
        document.documentElement.style.overscrollBehaviorX = previousHtmlOverscrollX;
        document.body.style.overscrollBehaviorX = previousBodyOverscrollX;
    }
}

function handleGlobalPopState(event: PopStateEvent) {
    if (activeGuardIds.size === 0) {
        return;
    }

    if (isGuardHistoryState(event.state)) {
        return;
    }

    if (guardHref !== null && window.location.href === guardHref) {
        window.history.forward();
    }
}

function ensurePopStateListener() {
    if (!isPopstateListenerAttached) {
        window.addEventListener("popstate", handleGlobalPopState);
        isPopstateListenerAttached = true;
    }
}

function cleanupPopStateListenerIfIdle() {
    if (activeGuardIds.size === 0 && isPopstateListenerAttached) {
        window.removeEventListener("popstate", handleGlobalPopState);
        isPopstateListenerAttached = false;
    }
}

function registerBackGuard(guardId: string) {
    if (pendingCleanupTimer !== null) {
        window.clearTimeout(pendingCleanupTimer);
        pendingCleanupTimer = null;
    }

    ensurePopStateListener();
    activeGuardIds.add(guardId);

    if (!isGuardHistoryState(window.history.state)) {
        guardHref = window.location.href;
        window.history.pushState({ [modalGuardKey]: true }, "");
    }
}

function unregisterBackGuard(guardId: string) {
    activeGuardIds.delete(guardId);

    if (activeGuardIds.size > 0) {
        return;
    }

    pendingCleanupTimer = window.setTimeout(() => {
        pendingCleanupTimer = null;

        if (activeGuardIds.size > 0) {
            cleanupPopStateListenerIfIdle();
            return;
        }

        const shouldStepBack =
            isGuardHistoryState(window.history.state) &&
            (guardHref === null || window.location.href === guardHref);

        guardHref = null;
        cleanupPopStateListenerIfIdle();

        if (shouldStepBack) {
            window.history.back();
        }
    }, 0);
}
