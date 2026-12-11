import { create } from "axios"

export const API_URL = import.meta.env.VITE_API_URL
const API_TOKEN = import.meta.env.VITE_API_TOKEN

const apiInstance = create({
    baseURL: API_URL + "/api",
    headers: {
        Authorization: `Bearer ${API_TOKEN}`,
    },
})

const getEntity = () => {
    return 1
}

export const api = { getEntity }
