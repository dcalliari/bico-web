import { apiClient, isHttpError, setToken, clearToken } from "./client";

// Cria uma resposta fake parecida com o objeto Response do fetch.
function createMockResponse(params: {
    status: number;
    statusText?: string;
    body: unknown;
    contentType?: string;
}): Response {
    return {
        ok: params.status >= 200 && params.status < 300,
        status: params.status,
        statusText: params.statusText ?? "",
        headers: {
            get: (key: string) => (key.toLowerCase() === "content-type" ? params.contentType ?? "application/json" : null),
        } as Headers,
        json: async () => params.body,
        text: async () => (typeof params.body === "string" ? params.body : JSON.stringify(params.body)),
    } as Response;
}

describe("apiClient", () => {
    const originalFetch = global.fetch;
    let consoleErrorSpy: jest.SpyInstance;

    beforeEach(() => {
        // Garante ambiente limpo para cada teste.
        clearToken();
        jest.clearAllMocks();
        // Evita poluicao no output de teste com erros esperados do jsdom.
        consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => undefined);
        // Mock simples para chamadas de alert feitas no client.
        global.alert = jest.fn();
    });

    afterEach(() => {
        consoleErrorSpy.mockRestore();
    });

    afterAll(() => {
        // Restaura o fetch original depois da suite.
        global.fetch = originalFetch;
    });

    it("retorna sucesso no GET", async () => {
        // Simula sucesso da API em uma chamada GET.
        const fetchMock = jest.fn().mockResolvedValue(
            createMockResponse({
                status: 200,
                body: { ok: true },
            })
        );
        global.fetch = fetchMock as typeof fetch;

        const result = await apiClient.get<{ ok: boolean }>("/health");

        // Valida retorno tipado e que o fetch foi chamado.
        expect(result).toEqual({ ok: true });
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it("envia Authorization header quando ha token", async () => {
        // Simula resposta de sucesso para inspecionar headers da requisicao.
        const fetchMock = jest.fn().mockResolvedValue(
            createMockResponse({
                status: 200,
                body: { ok: true },
            })
        );
        global.fetch = fetchMock as typeof fetch;

        setToken("jwt-token-123");
        await apiClient.get<{ ok: boolean }>("/me");

        // Confere se o client anexou o JWT no formato Bearer.
        const fetchOptions = fetchMock.mock.calls[0][1] as RequestInit;
        const headers = fetchOptions.headers as Headers;
        expect(headers.get("Authorization")).toBe("Bearer jwt-token-123");
    });

    it("nao envia Authorization quando token e explicitamente null", async () => {
        const fetchMock = jest.fn().mockResolvedValue(
            createMockResponse({
                status: 200,
                body: [],
            })
        );
        global.fetch = fetchMock as typeof fetch;

        setToken("jwt-token-123");
        await apiClient.get<unknown[]>("/api/v1/bicos", { token: null });

        const fetchOptions = fetchMock.mock.calls[0][1] as RequestInit;
        const headers = fetchOptions.headers as Headers;
        expect(headers.get("Authorization")).toBeNull();
    });

    it("retorna erro padronizado em 401", async () => {
        // Simula erro de nao autorizado vindo da API.
        const fetchMock = jest.fn().mockResolvedValue(
            createMockResponse({
                status: 401,
                statusText: "Unauthorized",
                body: { message: "Nao autorizado" },
            })
        );
        global.fetch = fetchMock as typeof fetch;

        try {
            await apiClient.get("/private");
            fail("A requisicao deveria ter falhado com 401");
        } catch (error: unknown) {
            // Garante que o wrapper manteve o contrato HttpError/ApiError.
            expect(isHttpError(error)).toBe(true);

            const apiError = error as { message: string; status: number; details?: unknown };
            expect(apiError.message).toBe("Nao autorizado");
            expect(apiError.status).toBe(401);
            expect(apiError.details).toEqual({ message: "Nao autorizado" });
        }
    });

    it("retorna erro padronizado em 5xx", async () => {
        // Simula erro interno do servidor.
        const fetchMock = jest.fn().mockResolvedValue(
            createMockResponse({
                status: 500,
                statusText: "Internal Server Error",
                body: { message: "Erro interno" },
            })
        );
        global.fetch = fetchMock as typeof fetch;

        try {
            await apiClient.get("/server");
            fail("A requisicao deveria ter falhado com 500");
        } catch (error: unknown) {
            // Valida formato consistente do erro em falhas 5xx.
            expect(isHttpError(error)).toBe(true);

            const apiError = error as { message: string; status: number; details?: unknown };
            expect(apiError.message).toBe("Erro interno");
            expect(apiError.status).toBe(500);
            expect(apiError.details).toEqual({ message: "Erro interno" });
        }
    });
});
