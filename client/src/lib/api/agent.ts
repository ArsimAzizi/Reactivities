import axios from "axios";

/** Shared axios instance; the API base URL comes from VITE_API_URL (.env.development). */
const agent = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

// Development only: simulate network latency so loading states are visible.
if (import.meta.env.DEV) {
    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    agent.interceptors.response.use(async response => {
        await sleep(1000);
        return response;
    });
}

export default agent;
