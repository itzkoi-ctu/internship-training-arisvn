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

    const token = localStorage.getItem('accessToken');
    if (token) {
        headers['Authorization'] = 'Bearer ' + token;
    }

    const timeoutMs = options.timeoutMs || API_CONFIG.timeoutMs;
    const controller = new AbortController();
    const timerId = window.setTimeout(() => controller.abort(), timeoutMs);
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
            throw new Error('Yêu cầu quá thời gian cho phép.');
        }

        throw new Error('Không thể kết nối tới máy chủ.');
    }

    window.clearTimeout(timerId);
    payload = await parseResponseBody(response);

    if (response.status === 401 && !options._isRefresh && !endpoint.includes('/auth/refresh') && !endpoint.includes('/auth/login')) {
        try {
            const refreshResponse = await fetch(buildUrl('/auth/refresh'), {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Accept': 'application/json'
                }
            });
            if (refreshResponse.ok) {
                const refreshPayload = await refreshResponse.json();
                const newAccessToken = refreshPayload.data && refreshPayload.data.accessToken;
                if (newAccessToken) {
                    localStorage.setItem('accessToken', newAccessToken);
                    const newOptions = Object.assign({}, options, {_isRefresh: true});
                    newOptions.headers = Object.assign({}, headers, {
                        'Authorization': 'Bearer ' + newAccessToken
                    });
                    return request(endpoint, newOptions);
                }
            }
        } catch (refreshError) {
            console.error('Refresh token failed:', refreshError);
        }

        localStorage.removeItem('accessToken');
        redirectToLogin();
        throw new Error('Phiên đăng nhập đã hết hạn.');
    }

    if (response.status === 401 || looksLikeLoginResponse(response, payload)) {
        localStorage.removeItem('accessToken');
        redirectToLogin();
        throw new Error('Phiên đăng nhập đã hết hạn.');
    }

    if (!response.ok) {
        const httpError = new Error(extractMessage(payload, 'Yêu cầu thất bại.'));
        httpError.status = response.status;
        httpError.payload = payload;
        throw httpError;
    }

    if (payload && typeof payload === 'object' && Object.prototype.hasOwnProperty.call(payload, 'status')) {
        if (payload.status >= 400) {
            const apiError = new Error(extractMessage(payload, 'Tác vụ thất bại.'));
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
    return request(endpoint, Object.assign({}, options, {method: 'GET'}));
}

function post(endpoint, body, options) {
    return request(endpoint, Object.assign({}, options, {method: 'POST', body}));
}

function put(endpoint, body, options) {
    return request(endpoint, Object.assign({}, options, {method: 'PUT', body}));
}

function patch(endpoint, body, options) {
    return request(endpoint, Object.assign({}, options, {method: 'PATCH', body}));
}

function del(endpoint, options) {
    return request(endpoint, Object.assign({}, options, {method: 'DELETE'}));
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