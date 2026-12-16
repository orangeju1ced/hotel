import { auth } from "@/store/token";

const BASE_URL = "http://server.vippo.ru/api";

export class ApiError extends Error {
    constructor(status, data) {
        super(data?.message ?? `Request failed with status ${status}`);
        this.name = "ApiError";
        this.status = status;
        this.data = data;
    }
}

export const setToken = (token) => {
    auth.token = token;
};

export const getToken = () => auth.token;

function parseBody(text) {
    if (!text) return null;
    try {
        return JSON.parse(text);
    } catch {
        return text;
    }
}

async function request(method, path, { query, json, formData, auth = false } = {}) {
    const url = new URL(BASE_URL + path);
    Object.entries(query ?? {}).forEach(([key, value]) => url.searchParams.set(key, value));

    const headers = { Accept: "application/json" };

    if (auth) {
        if (!getToken()) throw new Error("Not authenticated: call login() first.");
        headers.Authorization = `Bearer ${getToken()}`;
    }

    let body;
    if (json) {
        headers["Content-Type"] = "application/json";
        body = JSON.stringify(json);
    } else if (formData) {
        body = formData;
    }

    const response = await fetch(url, { method, headers, body });
    const data = parseBody(await response.text());

    if (!response.ok) throw new ApiError(response.status, data);
    return data;
}

export async function login(username, password) {
    const data = await request("POST", "/login", { json: { login: username, password: password } });
    setToken(data.data.user_token);
    return data;
}

export async function logout() {
    const data = await request("GET", "/logout", { auth: true });
    setToken(null);
    return data;
}

export const getCategories = () => request("GET", "/category");

export const getCategory = (id) => request("GET", `/category/${id}`);

export const getStayCost = (params) => request("POST", "/calculation", { json: params });

export const createBooking = (booking) => request("POST", "/booking", { json: booking });

export const getBooking = (code) => request("GET", `/booking/${encodeURIComponent(code)}`);

export const getBookings = () => request("GET", "/booking", { auth: true });

export const updateBookingStatus = (bookingId, statusId) =>
    request("PATCH", `/booking/${bookingId}`, {
        json: { booking_status_id: statusId },
        auth: true,
    });

export const getManagers = () => request("GET", "/user", { auth: true });

export function createManager({ photo_file, ...fields }) {
    const formData = new FormData();
    Object.entries(fields).forEach(([key, value]) => formData.append(key, value));
    if (photo_file) formData.append("photo_file", photo_file);
    return request("POST", "/user", { formData, auth: true });
}

export const dismissManager = (userId) => request("GET", `/user/${userId}/to-dismiss`, { auth: true });

export const getPrices = () => request("GET", "/price", { auth: true });

export const createPrice = (price) => request("POST", "/price", { json: price, auth: true });

export const updatePrice = (priceId, value) =>
    request("PATCH", `/price/${priceId}`, { json: { value }, auth: true });