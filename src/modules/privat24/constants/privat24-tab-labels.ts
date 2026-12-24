import { Privat24TabKey, privat24TabKeys } from "@/modules/privat24/enums/privat24-tab-key";

export const privat24TabLabels: Record<Privat24TabKey, string> = {
    [privat24TabKeys.all]: "Усі операції",
    [privat24TabKeys.incoming]: "Надходження",
    [privat24TabKeys.outgoing]: "Списання",
    [privat24TabKeys.balances]: "Залишки по рахунках",
};
