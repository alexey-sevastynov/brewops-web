import type { AxiosError } from "axios";
import { describe, expect, it } from "vitest";
import { convertToApiError, createApiError } from "@/shared/lib/api-error";
import { httpStatusCodes } from "@/shared/constants/http-status-codes";

function createAxiosError(responseData?: unknown, message = "Request failed") {
    return {
        isAxiosError: true,
        message,
        response: responseData === undefined ? undefined : { data: responseData },
    } as AxiosError;
}

describe("createApiError", () => {
    it("uses server error defaults", () => {
        expect(createApiError()).toEqual({
            statusCode: httpStatusCodes.internalServerError,
            message: "Unknown error",
        });
    });

    it("keeps custom status code and message", () => {
        expect(createApiError(400, "Bad request")).toEqual({
            statusCode: 400,
            message: "Bad request",
        });
    });
});

describe("convertToApiError", () => {
    it("converts axios error with api error response", () => {
        const error = createAxiosError({ statusCode: 400, message: "Bad request" });

        expect(convertToApiError(error)).toEqual({ statusCode: 400, message: "Bad request" });
    });

    it("joins array message from api error response", () => {
        const error = createAxiosError({ statusCode: 422, message: ["email", "password"] });

        expect(convertToApiError(error)).toEqual({
            statusCode: 422,
            message: "email, password",
        });
    });

    it("uses axios message when response has no api error", () => {
        const errorWithoutResponse = createAxiosError(undefined, "Network Error");
        const errorWithUnexpectedResponse = createAxiosError({ error: true }, "Request failed");

        expect(convertToApiError(errorWithoutResponse)).toEqual({
            statusCode: httpStatusCodes.internalServerError,
            message: "Network Error",
        });
        expect(convertToApiError(errorWithUnexpectedResponse)).toEqual({
            statusCode: httpStatusCodes.internalServerError,
            message: "Request failed",
        });
    });

    it("converts plain error", () => {
        expect(convertToApiError(new Error("Boom"))).toEqual({
            statusCode: httpStatusCodes.internalServerError,
            message: "Boom",
        });
    });

    it("uses defaults for unknown error", () => {
        expect(convertToApiError("boom")).toEqual({
            statusCode: httpStatusCodes.internalServerError,
            message: "Unknown error",
        });
    });
});
