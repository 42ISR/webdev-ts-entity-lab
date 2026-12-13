import { EntityCard } from "./components/EntityCard"
import "./App.css"
import { useEffect, useState } from "react"
import { api } from "./api/api"
import type { IParrot } from "./types"


export default function App() {
    const [parrot, setParrot] = useState<IParrot[]>([])
    const [error, setError] = useState<null | string>(null)
    const [isLoading, setIsLoading] = useState(false)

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

    return (
        <div className="layout">
            <header className="top">
                <h1>Мои сущности</h1>
                <span className="pill">Количество: {parrot.length}</span>
            </header>

            <main>
                { error &&
                <p className="error">Ошибка: {error}</p>}

                {isLoading &&  <p className="hint"> Загрузка...</p> }
                {!isLoading && parrot.length === 0 &&  <p className="hint">Добавьте сущность</p> }
                <div className="grid">
                    {parrot.map((item) => (
                    <EntityCard key={item.id} parrot={item} />
                    ))}
                </div>
            </main>
        </div>
    )
}
