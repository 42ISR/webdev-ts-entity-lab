import {create} from "axios"
import type { IParrot, IParrotInput, IStrapiResponse } from "../types"

export const API_URL = import.meta.env.VITE_API_URL
const  API_TOKEN = import.meta.env.VITE_API_TOKEN

const apiInstance = create({
    baseURL: API_URL + "/api",
    headers: {
        Authorization: `Bearer ${API_TOKEN}`,
    },

})
const getParrot = async () => {
    const res = await apiInstance.get<IStrapiResponse<IParrot>>("/parrots", {
        params: {
            populate: "*"
        }
    })


    console.log(res.data)
    return res.data
}
const createParrot = async (input: IParrotInput) => {
    const res = await apiInstance.post("/parrots", {
        data: input
    })

    console.log(res.data)
    return res.data
}

const deleteParrot = async (documentId: string) => {
    const res = await apiInstance.delete("/parrots/" + documentId)

    console.log(res.data)
    return res.data
}

export const api = { getParrot, createParrot, deleteParrot }

