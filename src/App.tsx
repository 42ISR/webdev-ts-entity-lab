import { EntityCard } from "./components/EntityCard"
import { ParrotForm } from "./components/ParrotForm"
import "./App.css"
import { useEffect, useState } from "react"
import { api } from "./api/api"
import type { IParrot, IParrotInput } from "./types"


export default function App() {
    const [parrot, setParrot] = useState<IParrot[]>([])
    const [error, setError] = useState<null | string>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    
const updateParrots = async () => {
    const res = await api.getParrot()
    setParrot(res.data)
}

    useEffect(() => {
        const load = async () => {
            setError(null)
            setIsLoading(true)

            try {
            const res = await api.getParrot()
                setParrot(res.data)
            } catch (error) {
                console.error(error)
                setError("Пк взорвется через 15 секунд...")
            } finally {
                setIsLoading(false)
            }
    }   
    load()
}, [])

    const addParrot = async (input: IParrotInput) => {
        setIsSaving(true)
        setError(null)
        try {
            await api.createParrot(input)
            await updateParrots()
        } catch (error) {
            console.error(error)
            setError("Не удалось добавить попугая")
        }  finally {
            setIsSaving(false)
        }
    }

    const deleteParrot = async (documentId:  string) => {
        setError(null)

        try {
            await api.deleteParrot(documentId)
            await updateParrots()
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
                <ParrotForm onSubmit={addParrot} isSaving={isSaving} />
                { error && <p className="error">Ошибка: {error}</p>}

                {isLoading &&  <p className="hint"> Загрузка...</p> }

                {!isLoading && !error && parrot.length === 0 && 
                 <p className="hint">Добавьте попугайчика</p> }

                {!isLoading && !error && (
                <div className="grid">
    {parrot.map((item) => (
        <EntityCard
            key={item.documentId} parrot={item}  onDelete={deleteParrot}/>
    ))}
    </div>
)}
</main>
</div>
)
}