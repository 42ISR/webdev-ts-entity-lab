import { EntityCard } from "./components/EntityCard"
import "./App.css"
import { useEffect } from "react"
import { api } from "./api/api"

export default function App() {
    useEffect(() => {
        const load = async () => {
            api.getAnime()
        }
        load()
    }, [])
    return (
        <div className="layout">
            <header className="top">
                <h1>Мои сущности</h1>
                <span className="pill">Количество</span>
            </header>

            <main>
                <p className="error">Ошибка: ошибка</p>
                <p className="hint">Загрузка…</p>
                <p className="hint">Добавьте сущность</p>
                <div className="grid">
                    <EntityCard />
                </div>
            </main>
        </div>
    )
}
