import { useState } from "react"
import { api } from "../api/api"
import type { IParrot, IParrotInput } from "../types"

export function useParrotsStore() {
const [parrot, setParrot] = useState<IParrot[]>([])

const getParrots = async () => {
    const res = await api.getParrot()
    setParrot(res.data)
}

const addParrot = async (input: IParrotInput): Promise<void> => {
    await api.createParrot(input)
    await getParrots() }

const deleteParrot = async (documentId: string): Promise<void> => {
    await api.deleteParrot(documentId)
    await getParrots()
}

return { parrot, getParrots, addParrot, deleteParrot }

}