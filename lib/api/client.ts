export interface ApiError {
    message: string;
    status: number;
    details?: unknown;
}

class HttpError extends Error {
    error: ApiError;
    status: number;
    details?: unknown;

    constructor(error: ApiError) {
        super(error.message);
        this.name = "HttpError";
        this.error = error;
        this.status = error.status;
        this.details = error.details;
        Object.setPrototypeOf(this, HttpError.prototype);
    }
}

export type ApiRequestOptions = {
    method?: string;
    headers?: HeadersInit;
    body?: BodyInit | Record<string, unknown> | null;
    token?: string | null;
};

// Base da API configuravel por ambiente (fallback para dev local).
const TOKEN_KEY = "bico:jwt-token";
const DEFAULT_BASE_URL = "http://localhost:8080";

function canUseLocalStorage() {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getToken(): string | null {
    if (!canUseLocalStorage()) return null;
    return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
    if (!canUseLocalStorage()) return;
    window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
    if (!canUseLocalStorage()) return;
    window.localStorage.removeItem(TOKEN_KEY);
}

function getBaseUrl() {
    return (process?.env?.NEXT_PUBLIC_API_BASE_URL as string) ?? DEFAULT_BASE_URL;
}

function buildUrl(path: string) {
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const normalized = path.startsWith("/") ? path : `/${path}`;
    return `${getBaseUrl()}${normalized}`;
}

async function parseJsonOrText(response: Response) {
    const ct = response.headers.get("content-type") ?? "";
    if (ct.includes("application/json")) return response.json();
    return response.text();
}

async function request<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
    // Wrapper unico de fetch para concentrar comportamento da API.
    const headers = new Headers(options.headers);

    const bodyIsForm = options.body instanceof FormData;
    if (!bodyIsForm && options.body !== undefined && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    // Suporte a JWT: usa token passado na chamada ou salvo no localStorage.
    const token = options.token ?? getToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);

    let res: Response;
    try {
        res = await fetch(buildUrl(path), {
            method: options.method ?? "GET",
            headers,
            body: bodyIsForm || typeof options.body === "string" || options.body === undefined
                ? (options.body as BodyInit)
                : JSON.stringify(options.body),
        });
    } catch (error: unknown) {
        throw new HttpError({
            message: "Falha de conexão com o servidor",
            status: 0,
            details: error,
        });
    }

    if (!res.ok) {
        const parsed = await parseJsonOrText(res).catch(() => null);
        const message = parsed && typeof parsed === "object" && 'message' in parsed && typeof parsed.message === "string"
            ? parsed.message
            : res.statusText || 'Erro na requisição';

        // Tratamento centralizado de erros HTTP (401, 403, 5xx).
        if (res.status === 401) {
            clearToken();
            window.location.href = "/login"; // redireciona para a página de login
        }
        if (res.status === 403) {
            // lógica para lidar com erro 403
            // exibir mensagem de falta de autorização para o usuário
            alert("Você não tem permissão para acessar esta página.");
        }
        if (res.status >= 500) {
            // lógica para lidar com erro 500
            // exibir mensagem de erro do servidor para o usuário
            alert("Erro ao processar a requisição. Por favor, tente novamente mais tarde.");
        }

        throw new HttpError({
            message,
            status: res.status,
            details: parsed ?? undefined,
        });
    }

    if (res.status === 204) return undefined as unknown as T; // indica requisição bem sucedida mas sem resposta necessária

    return (await parseJsonOrText(res)) as T;
}

export const apiClient = {
    request,
    // Respostas tipadas com generics para manter type safety no consumo.
    get<T>(path: string, opts?: Omit<ApiRequestOptions, 'method'>) {
        return request<T>(path, { ...(opts ?? {}), method: 'GET' });
    },
    post<T>(path: string, body?: ApiRequestOptions['body'], opts?: Omit<ApiRequestOptions, 'method'|'body'>) {
        return request<T>(path, { ...(opts ?? {}), method: 'POST', body });
    },
    put<T>(path: string, body?: ApiRequestOptions['body'], opts?: Omit<ApiRequestOptions, 'method'|'body'>) {
        return request<T>(path, { ...(opts ?? {}), method: 'PUT', body });
    },
    patch<T>(path: string, body?: ApiRequestOptions['body'], opts?: Omit<ApiRequestOptions, 'method'|'body'>) {
        return request<T>(path, { ...(opts ?? {}), method: 'PATCH', body });
    },
    delete<T>(path: string, opts?: Omit<ApiRequestOptions, 'method'>) {
        return request<T>(path, { ...(opts ?? {}), method: 'DELETE' });
    },
};

export function isHttpError(err: unknown): err is HttpError {
    return err instanceof HttpError;
}

export function isUnauthorized(err: unknown) {
    return isHttpError(err) && err.status === 401;
}

export function isForbidden(err: unknown) {
    return isHttpError(err) && err.status === 403;
}

export function isServerError(err: unknown) {
    return isHttpError(err) && err.status >= 500;
}

