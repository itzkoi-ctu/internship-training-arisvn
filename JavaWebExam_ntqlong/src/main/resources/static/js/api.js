'use strict';

/*
   API & FETCH
   */
const API_CONFIG = {
    baseURL: window.location.origin + '/api/v1',
    loginPath: '/login',
    timeoutMs: 20000
};

function buildUrl(endpoint) {
    if (/^https?:\/\//i.test(endpoint)) {
        return endpoint;
    }

    if (!endpoint.startsWith('/')) {
        endpoint = '/' + endpoint;
    }

    return API_CONFIG.baseURL + endpoint;
}

function withQuery(endpoint, params) {
    const url = new URL(buildUrl(endpoint));

    Object.entries(params || {}).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '') return;
        url.searchParams.set(key, value);
    });

    return url.toString();
}

function extractMessage(payload, fallback) {
    if (!payload) return fallback;
    if (typeof payload === 'string') return payload.trim() || fallback;
    if (typeof payload.message === 'string' && payload.message.trim()) return payload.message.trim();
    if (typeof payload.error === 'string' && payload.error.trim()) return payload.error.trim();
    return fallback;
}

function looksLikeLoginResponse(response, payload) {
    if (response.status === 401) return true;
    if (response.redirected && response.url.indexOf(API_CONFIG.loginPath) !== -1) return true;
    if (typeof payload === 'string') {
        return payload.indexOf('<form id="loginForm"') !== -1 || payload.indexOf('action="/login"') !== -1;
    }
    return false;
}

function toJsonBody(body, headers) {
    if (body === undefined || body === null) return body;
    if (body instanceof FormData || typeof body === 'string' || body instanceof URLSearchParams) return body;

    headers['Content-Type'] = headers['Content-Type'] || 'application/json';
    return JSON.stringify(body);
}

async function parseResponseBody(response) {
    if (response.status === 204) return null;

    const contentType = response.headers.get('content-type') || '';

    if (contentType.indexOf('application/json') !== -1) {
        return response.json().catch(() => null);
    }

    return response.text().catch(() => '');
}

function redirectToLogin() {
    window.location.replace(API_CONFIG.loginPath);
}

async function request(endpoint, options = {}) {
    const headers = Object.assign({
        Accept: 'application/json'
    }, options.headers || {});
    const controller = new AbortController();
    const timerId = window.setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);
    let response;
    let payload;

    try {
        response = await fetch(buildUrl(endpoint), Object.assign({}, options, {
            credentials: 'same-origin',
            headers,
            body: toJsonBody(options.body, headers),
            signal: controller.signal
        }));
    } catch (error) {
        window.clearTimeout(timerId);

        if (error && error.name === 'AbortError') {
            throw new Error('Yeu cau qua thoi gian cho phep.');
        }

        throw new Error('Khong the ket noi toi may chu.');
    }

    window.clearTimeout(timerId);
    payload = await parseResponseBody(response);

    if (looksLikeLoginResponse(response, payload)) {
        redirectToLogin();
        throw new Error('Phien dang nhap da het han.');
    }

    if (!response.ok) {
        const httpError = new Error(extractMessage(payload, 'Yeu cau that bai.'));
        httpError.status = response.status;
        httpError.payload = payload;
        throw httpError;
    }

    if (payload && typeof payload === 'object' && Object.prototype.hasOwnProperty.call(payload, 'status')) {
        if (payload.status >= 400) {
            const apiError = new Error(extractMessage(payload, 'Tac vu that bai.'));
            apiError.status = payload.status;
            apiError.payload = payload;
            throw apiError;
        }

        if (Object.prototype.hasOwnProperty.call(payload, 'data')) {
            return payload.data;
        }
    }

    return payload;
}

function get(endpoint, options) {
    return request(endpoint, Object.assign({}, options, { method: 'GET' }));
}

function post(endpoint, body, options) {
    return request(endpoint, Object.assign({}, options, { method: 'POST', body }));
}

function put(endpoint, body, options) {
    return request(endpoint, Object.assign({}, options, { method: 'PUT', body }));
}

function patch(endpoint, body, options) {
    return request(endpoint, Object.assign({}, options, { method: 'PATCH', body }));
}

function del(endpoint, options) {
    return request(endpoint, Object.assign({}, options, { method: 'DELETE' }));
}

window.AdminApi = {
    config: API_CONFIG,
    buildUrl,
    withQuery,
    request,
    get,
    post,
    put,
    patch,
    del
};
