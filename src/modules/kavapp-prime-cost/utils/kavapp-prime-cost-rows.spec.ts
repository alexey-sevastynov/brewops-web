import { describe, expect, it } from "vitest";
import { kavappPrimeCostCategoryKeys } from "@/modules/kavapp-prime-cost/enums/kavapp-prime-cost-category-key";
import { getKavappPrimeCostRows } from "@/modules/kavapp-prime-cost/utils/kavapp-prime-cost-rows";
import { createPrimeCostItem, createPrimeCostResponse } from "@/test/factories/kavapp-prime-cost.factory";

const drinksItem = createPrimeCostItem({ name: "Чай" });
const producesItem = createPrimeCostItem({ name: "Тех карта" });
const productItem = createPrimeCostItem({ name: "Печиво" });
const kitchenItem = createPrimeCostItem({ name: "Заготівля" });

const primeCost = createPrimeCostResponse({
    drinks: [drinksItem],
    produces: [producesItem],
    product: [productItem],
    kitchen: [kitchenItem],
});

describe("getKavappPrimeCostRows", () => {
    it("returns empty list when prime cost is missing", () => {
        expect(getKavappPrimeCostRows(null, kavappPrimeCostCategoryKeys.all)).toEqual([]);
    });

    it("returns items of the selected category", () => {
        expect(getKavappPrimeCostRows(primeCost, kavappPrimeCostCategoryKeys.drinks)).toEqual([drinksItem]);
        expect(getKavappPrimeCostRows(primeCost, kavappPrimeCostCategoryKeys.produces)).toEqual([producesItem]);
        expect(getKavappPrimeCostRows(primeCost, kavappPrimeCostCategoryKeys.product)).toEqual([productItem]);
        expect(getKavappPrimeCostRows(primeCost, kavappPrimeCostCategoryKeys.kitchen)).toEqual([kitchenItem]);
    });

    it("returns all categories in fixed order", () => {
        expect(getKavappPrimeCostRows(primeCost, kavappPrimeCostCategoryKeys.all)).toEqual([
            drinksItem,
            producesItem,
            productItem,
            kitchenItem,
        ]);
    });
});
