import { act, render, screen } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { WorkspaceBootstrap } from "@/modules/workspace/components/WorkspaceBootstrap";
import { getWorkspaces } from "@/modules/workspace/model/workspace-thunks";
import { getCoffeeShops } from "@/modules/coffee-shop/model/coffee-shop-thunks";

vi.mock("@/modules/workspace/model/workspace-thunks", () => ({
    getWorkspaces: vi.fn(),
}));

vi.mock("@/modules/coffee-shop/model/coffee-shop-thunks", () => ({
    getCoffeeShops: vi.fn(),
}));

const loaderTitle = "Готуємо робочий простір";
const pageContent = "page content";

const mockGetWorkspaces = vi.mocked(getWorkspaces);
const mockGetCoffeeShops = vi.mocked(getCoffeeShops);

function createStore() {
    return configureStore({
        reducer: (state: Record<string, never> = {}) => state,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware({ serializableCheck: false, immutableCheck: false }),
    });
}

function createResolvedThunk<TResult>(value: TResult) {
    return () => ({ unwrap: () => Promise.resolve(value) });
}

function renderBootstrap() {
    const store = createStore();

    render(
        <Provider store={store}>
            <WorkspaceBootstrap>
                <div>{pageContent}</div>
            </WorkspaceBootstrap>
        </Provider>,
    );

    return store;
}

async function flushMicrotasks() {
    await act(async () => {
        for (let tick = 0; tick < 10; tick += 1) {
            await Promise.resolve();
        }
    });
}

describe("WorkspaceBootstrap", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        mockGetWorkspaces.mockReturnValue(
            createResolvedThunk([{ _id: "ws-1" }]) as unknown as ReturnType<typeof getWorkspaces>,
        );
        mockGetCoffeeShops.mockReturnValue(
            createResolvedThunk([]) as unknown as ReturnType<typeof getCoffeeShops>,
        );
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.clearAllMocks();
    });

    it("mounts children immediately and removes the loader once bootstrap resolves, without timers", async () => {
        renderBootstrap();

        expect(screen.getByText(pageContent)).toBeInTheDocument();
        expect(screen.getByText(loaderTitle)).toBeInTheDocument();

        await flushMicrotasks();

        expect(screen.queryByText(loaderTitle)).not.toBeInTheDocument();
        expect(screen.getByText(pageContent)).toBeInTheDocument();
        expect(mockGetCoffeeShops).toHaveBeenCalledWith("ws-1");
    });

    it("keeps the loader until coffee shops are loaded while children stay mounted", async () => {
        let resolveCoffeeShops: (value: unknown) => void = () => undefined;
        const coffeeShopsPromise = new Promise((resolve) => {
            resolveCoffeeShops = resolve;
        });

        const pendingCoffeeShopsThunk = (() => ({
            unwrap: () => coffeeShopsPromise,
        })) as unknown as ReturnType<typeof getCoffeeShops>;

        mockGetCoffeeShops.mockReturnValue(pendingCoffeeShopsThunk);

        renderBootstrap();

        await flushMicrotasks();

        expect(screen.getByText(loaderTitle)).toBeInTheDocument();
        expect(screen.getByText(pageContent)).toBeInTheDocument();

        resolveCoffeeShops([]);
        await flushMicrotasks();

        expect(screen.queryByText(loaderTitle)).not.toBeInTheDocument();
        expect(screen.getByText(pageContent)).toBeInTheDocument();
    });
});
