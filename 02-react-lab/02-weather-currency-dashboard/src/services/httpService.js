// httpService.js - sends abortable JSON requests and reports clear HTTP errors.
export const requestJson = async (url, signal, fetcher = fetch) => {
    const response = await fetcher(url, { signal });

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}.`);
    }

    return response.json();
};
