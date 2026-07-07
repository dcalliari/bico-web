import { notifySessionChanged } from "@/lib/auth/session-events";
import { clearAuthTokenCookie, syncAuthTokenCookie } from "@/lib/auth/auth-cookie";
import { clearCachedUserProfile } from "@/lib/auth/current-user";
import { clearLoginProfile } from "@/lib/auth/session-profile";
import { AUTH_TOKEN_STORAGE_KEY } from "@/lib/constants/auth";
import type { BackendEnumField } from "@/lib/mappers/backend-enum";
import type { BicosFilter } from "@/types/job";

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
    body?: BodyInit | Record<string, unknown> | object | null;
    token?: string | null;
    /** Não exibe alertas globais (ex.: sondagem de permissão no login). */
    silent?: boolean;
};

const API_PATHS = {
    AUTH_LOGIN: "/auth/login",
    AUTH_REGISTER: "/auth/register",
    BICOS_LIST: "/api/v1/bicos",
    BICOS_MEUS: "/api/v1/bicos/usuario",
    BICOS_REGISTRAR: "/api/v1/bicos/registrar",
    bicosByUser: (userId: string) => `/api/v1/bicos/${userId}`,
    bicosAtualizar: (id: number) => `/api/v1/bicos/${id}/atualizar`,
    USER_ME: "/api/v1/user/me",
    USER_ME_UPDATE: "/api/v1/user/me/update",
    USERS_LIST: "/api/v1/user",
    userById: (userId: string) => `/api/v1/user/${userId}`,
    CANDIDATURAS_USUARIO: "/api/v1/candidaturas/usuario",
    CANDIDATURAS_PENDENTES: "/api/v1/candidaturas/pendentes-nivel",
    candidatar: (id: number) => `/api/v1/candidaturas/${id}/candidatar`,
    candidaturaAprovar: (id: number) => `/api/v1/candidaturas/${id}/aprovar`,
    candidaturaRejeitar: (id: number) => `/api/v1/candidaturas/${id}/rejeitar`,
    candidaturaDevolver: (id: number) => `/api/v1/candidaturas/${id}/devolver`,
    candidaturaReenviar: (id: number) => `/api/v1/candidaturas/${id}/reenviar`,
    candidaturaHistorico: (id: number) => `/api/v1/candidaturas/${id}/historico`,
} as const;

const TOKEN_KEY = AUTH_TOKEN_STORAGE_KEY;
const DEFAULT_BASE_URL = "/api-backend";
const REQUEST_TIMEOUT_MS = 12_000;

export interface LoginResponseDTO {
    token: string;
}

export interface LoginRequestDTO {
    login: string;
    password: string;
}

export interface RegisterRequestDTO {
    login: string;
    mail: string;
    password: string;
}

export interface ListBicosDto {
    id: number;
    name: string;
    description: string;
    cidadeName: string;
    price: number;
    bicosFilter: BicosFilter;
    dataHoraServico: string;
}

export interface ListBicosParams {
    cidadeId?: number;
    page?: number;
    size?: number;
}

export interface UserDto {
    id: string;
    login: string;
    mail: string;
    createdAt: string;
    deletedAt?: string | null;
}

export interface UserMeDto {
    id: string;
    login: string;
    mail: string;
    role?: BackendEnumField;
}

export interface UpdateUserDto {
    login: string;
    mail: string;
}

export interface ListUsersParams {
    page?: number;
    size?: number;
}

export type BackendCandidaturaStatus =
    | "PENDENTE"
    | "AGUARDANDO_N2"
    | "AGUARDANDO_N3"
    | "APROVADO"
    | "REJEITADO"
    | "DEVOLVIDO";

export interface CandidaturasDto {
    id: number;
    status: BackendEnumField;
    dataSolicitacao: string;
    bicos: string;
    motivo?: string | null;
}

export interface CandidaturaPendenteDto {
    id: number;
    status: BackendEnumField;
    user: string;
    bicos: string;
    bicoTipo: string;
    bicoValor: number;
}

export interface ListCandidaturasPendentesParams {
    page?: number;
    size?: number;
}

export interface ListCandidaturasParams {
    status?: BackendCandidaturaStatus;
    page?: number;
    size?: number;
}

/**
 * Trilha de auditoria (HistAprovacao) de uma candidatura.
 * O backend envia `{id, decisao, motivo, dataAprovacao}`; os demais campos
 * são opcionais para tolerar mocks e evoluções do contrato.
 */
export interface HistAprovacaoDto {
    id?: number;
    nivel?: BackendEnumField;
    decisao?: BackendEnumField;
    autor?: string;
    data?: string;
    dataAprovacao?: string;
    motivo?: string | null;
}

export interface BicoFormDto {
    name: string;
    description: string;
    price: number;
    bicosFilter: BicosFilter;
    cidadeId: number;
    dataHoraServico: string;
}

export type RegisterBicoDto = BicoFormDto;
export type UpdateBicoDto = BicoFormDto;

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
    syncAuthTokenCookie(token);
    notifySessionChanged();
}

export function clearToken() {
    if (!canUseLocalStorage()) return;
    window.localStorage.removeItem(TOKEN_KEY);
    clearAuthTokenCookie();
    notifySessionChanged();
}

export function isAuthenticated(): boolean {
    return Boolean(getToken());
}

export function saveSession(token: string): void {
    setToken(token);
}

export function clearSession(): void {
    clearToken();
    clearLoginProfile();
    clearCachedUserProfile();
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
    const headers = new Headers(options.headers);

    const bodyIsForm = options.body instanceof FormData;
    if (!bodyIsForm && options.body !== undefined && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    const token = options.token !== undefined ? options.token : getToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);

    let res: Response;
    try {
        res = await fetch(buildUrl(path), {
            method: options.method ?? "GET",
            headers,
            body: bodyIsForm || typeof options.body === "string" || options.body === undefined
                ? (options.body as BodyInit)
                : JSON.stringify(options.body),
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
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
        const message = parsed && typeof parsed === "object" && "message" in parsed && typeof parsed.message === "string"
            ? parsed.message
            : res.statusText || "Erro na requisição";

        if (res.status === 401) {
            const isAuthRoute = path.startsWith("/auth/");
            if (!isAuthRoute && !options.silent) {
                clearToken();
            }
        }
        if (res.status === 403 && !options.silent) {
            alert("Você não tem permissão para acessar esta página.");
        }
        if (res.status >= 500 && !options.silent) {
            alert("Erro ao processar a requisição. Por favor, tente novamente mais tarde.");
        }

        throw new HttpError({
            message,
            status: res.status,
            details: parsed ?? undefined,
        });
    }

    if (res.status === 204) return undefined as unknown as T;

    return (await parseJsonOrText(res)) as T;
}

function normalizeMeResponse(data: UserMeDto | UserMeDto[]): UserMeDto {
    if (Array.isArray(data)) {
        const first = data[0];
        if (!first) {
            throw new HttpError({
                message: "Usuário autenticado não encontrado",
                status: 404,
            });
        }
        return first;
    }
    return data;
}

export const apiClient = {
    request,
    get<T>(path: string, opts?: Omit<ApiRequestOptions, "method">) {
        return request<T>(path, { ...(opts ?? {}), method: "GET" });
    },
    post<T>(path: string, body?: ApiRequestOptions["body"], opts?: Omit<ApiRequestOptions, "method" | "body">) {
        return request<T>(path, { ...(opts ?? {}), method: "POST", body });
    },
    put<T>(path: string, body?: ApiRequestOptions["body"], opts?: Omit<ApiRequestOptions, "method" | "body">) {
        return request<T>(path, { ...(opts ?? {}), method: "PUT", body });
    },
    patch<T>(path: string, body?: ApiRequestOptions["body"], opts?: Omit<ApiRequestOptions, "method" | "body">) {
        return request<T>(path, { ...(opts ?? {}), method: "PATCH", body });
    },
    delete<T>(path: string, opts?: Omit<ApiRequestOptions, "method">) {
        return request<T>(path, { ...(opts ?? {}), method: "DELETE" });
    },

    login(requestBody: LoginRequestDTO) {
        return this.post<LoginResponseDTO>(API_PATHS.AUTH_LOGIN, requestBody);
    },

    register(requestBody: RegisterRequestDTO) {
        return this.post<unknown>(API_PATHS.AUTH_REGISTER, requestBody);
    },

    listBicos(params: ListBicosParams = {}) {
        const page = params.page ?? 0;
        const size = params.size ?? 50;

        const queryObj: Record<string, string> = {
            page: String(page),
            size: String(size),
        };

        if (params.cidadeId !== undefined) {
            queryObj.cidadeId = String(params.cidadeId);
        }

        const query = new URLSearchParams(queryObj);

        return this.get<ListBicosDto[]>(`${API_PATHS.BICOS_LIST}?${query.toString()}`, {
            token: null,
        });
    },

    listBicosByUser(userId: string, params: ListBicosParams = {}, opts?: Omit<ApiRequestOptions, "method">) {
        const page = params.page ?? 0;
        const size = params.size ?? 20;

        const searchParams = new URLSearchParams({
            page: String(page),
            size: String(size),
        });

        return this.get<ListBicosDto[]>(
            `${API_PATHS.bicosByUser(userId)}?${searchParams.toString()}`,
            opts
        );
    },

    listMeusBicos(params: ListBicosParams = {}, opts?: Omit<ApiRequestOptions, "method">) {
        const page = params.page ?? 0;
        const size = params.size ?? 50;

        const searchParams = new URLSearchParams({
            page: String(page),
            size: String(size),
        });

        return this.get<ListBicosDto[]>(
            `${API_PATHS.BICOS_MEUS}?${searchParams.toString()}`,
            opts
        );
    },

    getUserById(userId: string) {
        return this.get<UserDto>(API_PATHS.userById(userId));
    },

    listUsers(params: ListUsersParams = {}, opts?: Omit<ApiRequestOptions, "method">) {
        const page = params.page ?? 0;
        const size = params.size ?? 50;
        const searchParams = new URLSearchParams({
            page: String(page),
            size: String(size),
        });
        return this.get<UserDto[]>(`${API_PATHS.USERS_LIST}?${searchParams.toString()}`, opts);
    },

    updateMe(body: UpdateUserDto) {
        return this.patch<unknown>(API_PATHS.USER_ME_UPDATE, body);
    },

    getMe(opts?: Omit<ApiRequestOptions, "method">) {
        return this.get<UserMeDto | UserMeDto[]>(API_PATHS.USER_ME, opts).then(normalizeMeResponse);
    },

    candidatar(jobId: number) {
        return this.post<unknown>(API_PATHS.candidatar(jobId));
    },

    listarMinhasCandidaturas(params: ListCandidaturasParams = {}) {
        const page = params.page ?? 0;
        const size = params.size ?? 20;

        const searchParams = new URLSearchParams({
            page: String(page),
            size: String(size),
        });

        if (params.status) {
            searchParams.set("status", params.status);
        }

        return this.get<CandidaturasDto[]>(
            `${API_PATHS.CANDIDATURAS_USUARIO}?${searchParams.toString()}`
        );
    },

    listarCandidaturasPendentes(
        params: ListCandidaturasPendentesParams = {},
        opts?: Omit<ApiRequestOptions, "method">
    ) {
        const page = params.page ?? 0;
        const size = params.size ?? 20;

        const searchParams = new URLSearchParams({
            page: String(page),
            size: String(size),
        });

        return this.get<CandidaturaPendenteDto[]>(
            `${API_PATHS.CANDIDATURAS_PENDENTES}?${searchParams.toString()}`,
            opts
        );
    },

    listarHistoricoCandidatura(id: number, opts?: Omit<ApiRequestOptions, "method">) {
        return this.get<HistAprovacaoDto[]>(API_PATHS.candidaturaHistorico(id), opts);
    },

    aprovarCandidatura(id: number) {
        return this.post<unknown>(API_PATHS.candidaturaAprovar(id));
    },

    // O backend faz binding de RejectMotiveDto por parâmetro de requisição
    // (sem @RequestBody), então o motivo vai na query string como `motivo`.
    rejeitarCandidatura(id: number, motivo: string) {
        const query = new URLSearchParams({ motivo });
        return this.post<unknown>(`${API_PATHS.candidaturaRejeitar(id)}?${query.toString()}`);
    },

    devolverCandidatura(id: number, motivo: string) {
        const query = new URLSearchParams({ motivo });
        return this.post<unknown>(`${API_PATHS.candidaturaDevolver(id)}?${query.toString()}`);
    },

    reenviarCandidatura(id: number) {
        return this.post<unknown>(API_PATHS.candidaturaReenviar(id));
    },

    registrarBico(body: RegisterBicoDto) {
        return this.post<unknown>(API_PATHS.BICOS_REGISTRAR, body);
    },

    atualizarBico(bicosId: number, body: UpdateBicoDto) {
        return this.patch<unknown>(API_PATHS.bicosAtualizar(bicosId), body);
    },
};

export function login(requestBody: LoginRequestDTO) {
    return apiClient.login(requestBody);
}

export function register(requestBody: RegisterRequestDTO) {
    return apiClient.register(requestBody);
}

export function listBicos(params?: ListBicosParams) {
    return apiClient.listBicos(params);
}

export function listBicosByUser(userId: string, params?: ListBicosParams) {
    return apiClient.listBicosByUser(userId, params);
}

export function listMeusBicos(params?: ListBicosParams) {
    return apiClient.listMeusBicos(params);
}

export function getUserById(userId: string) {
    return apiClient.getUserById(userId);
}

export function listUsers(params?: ListUsersParams) {
    return apiClient.listUsers(params);
}

export function updateMe(body: UpdateUserDto) {
    return apiClient.updateMe(body);
}

export function candidatar(jobId: number) {
    return apiClient.candidatar(jobId);
}

export function listarMinhasCandidaturas(params?: ListCandidaturasParams) {
    return apiClient.listarMinhasCandidaturas(params);
}

export function listarCandidaturasPendentes(params?: ListCandidaturasPendentesParams) {
    return apiClient.listarCandidaturasPendentes(params);
}

export function listarHistoricoCandidatura(id: number, opts?: Omit<ApiRequestOptions, "method">) {
    return apiClient.listarHistoricoCandidatura(id, opts);
}

export function aprovarCandidatura(id: number) {
    return apiClient.aprovarCandidatura(id);
}

export function rejeitarCandidatura(id: number, motivo: string) {
    return apiClient.rejeitarCandidatura(id, motivo);
}

export function devolverCandidatura(id: number, motivo: string) {
    return apiClient.devolverCandidatura(id, motivo);
}

export function reenviarCandidatura(id: number) {
    return apiClient.reenviarCandidatura(id);
}

export function devolverCandidatura(id: number, motive: string) {
    return apiClient.devolverCandidatura(id, motive);
}

export function reenviarCandidatura(id: number) {
    return apiClient.reenviarCandidatura(id);
}

export function registrarBico(body: RegisterBicoDto) {
    return apiClient.registrarBico(body);
}

export function atualizarBico(bicosId: number, body: UpdateBicoDto) {
    return apiClient.atualizarBico(bicosId, body);
}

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
