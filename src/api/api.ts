import { create } from "axios"

export const API_URL = import.meta.env.VITE_API_URL
const API_TOKEN = import.meta.env.VITE_API_TOKEN

const apiInstance = create({
    baseURL: API_URL + "/api",
    headers: {
        Authorization: `Bearer ${API_TOKEN}`,
    },
})

const getAnime = async () => {
    const res = await apiInstance.get("/animes", {
        params: {
            populate: "*"
        }
    })
    
    console.log(res.data)
    return res.data
}

export const api = { getAnime }
