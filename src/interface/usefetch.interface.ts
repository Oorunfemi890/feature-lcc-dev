export interface RequestOptions {
    method?: string
    headers?: Record<string, string>
    body?: BodyInit | null
    cache?: RequestCache
    credentials?: RequestCredentials
    integrity?: string
    keepalive?: boolean
    mode?: RequestMode
    redirect?: RequestRedirect
    referrer?: string
    referrerPolicy?: ReferrerPolicy
    signal?: AbortSignal
    timeout?: number  
    [key: string]: unknown
}