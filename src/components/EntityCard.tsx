import type { IParrot } from "../types"
import { API_URL } from "../api/api"

interface IProps {
    parrot: IParrot
    onDelete: (documentId: string) => void
}

export function EntityCard({ parrot, onDelete }: IProps) {
    return (
        <article className="card">
            <div className="card__cover">
                {parrot.photo ? (
                    <img
                        src={API_URL + parrot.photo.url}
                        alt={parrot.photo.alternativeText ?? parrot.name}
                    />
                ) : (
                    <span>{parrot.name.charAt(0)}</span>
                )}

                <b className="card__badge">{parrot.age}</b>
            </div>

            <div className="card__body">
                <h3>{parrot.name}</h3>

                <p className="card__meta">
                    Вид: {parrot.species}
                </p>

                <p className="card__meta">
                    Возраст: {parrot.age}
                </p>

                <p className="card__meta">
                    Умеет разговаривать: {parrot.canTalk ? "да" : "нет"}
                </p>

                <div className="chips">
                    <span className="chip">{parrot.color}</span>
                </div>
            </div>

            <footer className="card__footer">
                <button
                    className="link-btn"
                    onClick={() => onDelete(parrot.documentId)}
                >
                    Удалить
                </button>
            </footer>
        </article>
    )
}