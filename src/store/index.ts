import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import authReducer, { signOut } from "@/modules/auth/model/slice";
import employeeReducer from "@/modules/employee/model/employee-slice";
import dailyReportReducer from "@/modules/daily-report/model/daily-report-slice";
import expenseReportReducer from "@/modules/expense-report/model/expense-report-slice";
import facilityExpenseReducer from "@/modules/facility-expense/model/facility-expense-slice";
import inventoryAuditReducer from "@/modules/inventory-audit/model/inventory-audit-slice";
import ownerWithdrawalReducer from "@/modules/owner-withdrawal/model/owner-withdrawal-slice";
import statisticsReducers from "@/modules/statistics/model/statistics-slice";
import kavappInventoryReducer from "@/modules/kavapp-inventory/model/kavapp-inventory-slice";
import kavappPrimeCostReducer from "@/modules/kavapp-prime-cost/model/kavapp-prime-cost-slice";
import inventoryAlertRuleReducer from "@/modules/kavapp-inventory-alert-rules/model/inventory-alert-rule-slice";
import privat24Reducer from "@/modules/privat24/model/privat24-slice";
import workspaceReducer from "@/modules/workspace/model/workspace-slice";
import coffeeShopReducer from "@/modules/coffee-shop/model/coffee-shop-slice";
import userReducer from "@/modules/user/model/user-slice";
import { toastMiddleware } from "@/toast-middleware";
import { clearListCache } from "@/shared/lib/redux/request-cache";

const requestCacheListener = createListenerMiddleware();

requestCacheListener.startListening({
    actionCreator: signOut,
    effect: () => {
        clearListCache();
    },
});

export const store = configureStore({
    reducer: {
        auth: authReducer,
        employee: employeeReducer,
        dailyReport: dailyReportReducer,
        expenseReport: expenseReportReducer,
        facilityExpense: facilityExpenseReducer,
        inventoryAudit: inventoryAuditReducer,
        ownerWithdrawal: ownerWithdrawalReducer,
        statistics: statisticsReducers,
        kavappInventory: kavappInventoryReducer,
        kavappPrimeCost: kavappPrimeCostReducer,
        inventoryAlertRules: inventoryAlertRuleReducer,
        privat24: privat24Reducer,
        workspace: workspaceReducer,
        coffeeShop: coffeeShopReducer,
        user: userReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        })
            .prepend(requestCacheListener.middleware)
            .concat(toastMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
