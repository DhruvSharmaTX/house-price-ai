const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

async function handleResponse(response) {
    const data = await response.json().catch(() => null);

    if (!response.ok) {
        const errorMessage =
            data?.detail ||
            data?.message ||
            `HTTP error ${response.status}`;
        throw new Error(errorMessage);
    }

    return data;
}

export async function predictPrice(formData) {
    const response = await fetch(`${BASE_URL}/predict/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
    });

    return handleResponse(response);
}

export async function getPredictionHistory() {
    const response = await fetch(`${BASE_URL}/predict/history/`, {
        method: "GET",
    });

    return handleResponse(response);
}

export async function clearPredictionHistory() {
    const response = await fetch(`${BASE_URL}/predict/history`, {
        method: "DELETE",
    });

    return handleResponse(response);
}