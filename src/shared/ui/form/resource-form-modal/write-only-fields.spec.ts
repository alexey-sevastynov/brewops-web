import { describe, expect, it } from "vitest";
import { getCoffeeShopFormFields } from "@/modules/coffee-shop/configs/coffee-shop-form-fields";
import { coffeeShopProps } from "@/modules/coffee-shop/constants/coffee-shop-props";
import { CoffeeShop } from "@/modules/coffee-shop/types/coffee-shop";
import { formModes } from "@/shared/ui/form/form-mode";
import {
    getSubmitData,
    getEditableDefaultValues,
} from "@/shared/ui/form/resource-form-modal/resourceFormModal.funcs";
import { sanitizeFormValues } from "@/shared/ui/form/resource-form-modal/resource-form/resourceForm.funcs";

const fields = getCoffeeShopFormFields();
const passwordName = coffeeShopProps.kavappPassword;

function asCoffeeShop(values: Partial<CoffeeShop>) {
    return values as CoffeeShop;
}

describe("write-only resource fields", () => {
    it("strips a write-only field from edit defaults", () => {
        const defaults = asCoffeeShop({
            [passwordName]: "stored-secret-or-ciphertext",
            name: "Кава",
        });

        const editable = getEditableDefaultValues(defaults, fields);

        expect(editable).not.toHaveProperty(passwordName);
        expect(editable).toMatchObject({ name: "Кава" });
        expect(defaults.kavappPassword).toBe("stored-secret-or-ciphertext");
    });

    it("drops an empty write-only value before submit", () => {
        const sanitized = sanitizeFormValues(asCoffeeShop({ [passwordName]: "", name: "Кава" }), fields);

        expect(sanitized).not.toHaveProperty(passwordName);
        expect(sanitized.name).toBe("Кава");
    });

    it("keeps a newly typed write-only value", () => {
        const sanitized = sanitizeFormValues(asCoffeeShop({ [passwordName]: "new-secret" }), fields);

        expect(sanitized.kavappPassword).toBe("new-secret");
    });

    it("does not merge a stored password back on edit submit", () => {
        const defaults = asCoffeeShop({ [passwordName]: "stored-secret", name: "Кава", isActive: true });

        const submitData = getSubmitData(
            formModes.edit,
            asCoffeeShop({ [passwordName]: undefined, name: "Нова назва" }),
            defaults,
            fields,
        );

        expect(submitData).not.toHaveProperty(passwordName);
        expect(submitData.name).toBe("Нова назва");
        expect(submitData.isActive).toBe(true);
    });

    it("sends a new password when the user types one on edit", () => {
        const defaults = asCoffeeShop({ [passwordName]: "stored-secret", name: "Кава" });

        const submitData = getSubmitData(
            formModes.edit,
            asCoffeeShop({ [passwordName]: "new-secret", name: "Кава" }),
            defaults,
            fields,
        );

        expect(submitData.kavappPassword).toBe("new-secret");
    });
});
