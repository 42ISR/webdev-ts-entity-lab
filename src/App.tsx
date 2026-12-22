import { EntityCard } from "./components/EntityCard"
import { ParrotForm } from "./components/ParrotForm"
import "./App.css"
import { useEffect, useState } from "react"
import { useParrotsStore } from "./store/useParrotsStore"
import type { IParrotInput } from "./types"


export default function App() {
    const { parrot, getParrots, addParrot, deleteParrot } = useParrotsStore()

    const [error, setError] = useState<null | string>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
        const load = async () => {
            setError(null)
            setIsLoading(true)

            try {
            await getParrots()
            } catch (error) {
            console.error(error)
            setError("Не удалось загрузить попугаев")
            } finally {
            setIsLoading(false)
            }
        }

        load()
}, [])

    const handleAddParrot = async (input: IParrotInput) => {
        setIsSaving(true)
        setError(null)

        try {
            await addParrot(input)
        } catch (error) {
            console.error(error)
            setError("Не удалось добавить попугая")
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    const handleDeleteParrot = async (documentId: string) => {
        setError(null)

        try {
            await deleteParrot(documentId)
        } catch (error) {
            console.error(error)
            setError("Не удалось удалить попугая")
        }
    }

    return (
        <div className="layout">
            <header className="top">
                <h1>Мои попугайчики</h1>
                <span className="pill">Количество: {parrot.length}</span>
            </header>

            <main>
                <ParrotForm onSubmit={handleAddParrot} isSaving={isSaving} />

                {isLoading ? (
                    <p className="hint">Загрузка...</p>
                ) : error ? (
                    <p className="error">Ошибка: {error}</p>
                ) : parrot.length === 0 ? (
                    <p className="hint">Добавьте попугайчика</p>
                ) : (
                    <div className="grid">
                        
                        {parrot.map((item) => (
                            <EntityCard
                                key={item.documentId}
                                parrot={item}
                                onDelete={handleDeleteParrot}
                            />
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}