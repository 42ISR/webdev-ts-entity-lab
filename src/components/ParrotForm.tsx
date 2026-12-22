import { useState, type FormEvent } from "react"
import type { IParrotInput } from "../types"

interface IParrotFormProps {
  onSubmit: (input: IParrotInput) => Promise<void>
  isSaving: boolean
}

export function ParrotForm({ onSubmit, isSaving }: IParrotFormProps) {
  const [name, setName] = useState("")
  const [age, setAge] = useState("1")
  const [species, setSpecies] = useState("")
  const [color, setColor] = useState("")
  const [canTalk, setCanTalk] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const input: IParrotInput = {
      name,
      age: Number(age),
      species,
      color,
      canTalk,
    }

    try {
      await onSubmit(input)

      setName("")
      setAge("1")
      setSpecies("")
      setColor("")
      setCanTalk(false)
    } catch {
      return
    }
  }

  return (
    <form className="parrot-form" onSubmit={handleSubmit}>
      <h2>Добавить попугая</h2>

      <label>
        Имя
        <input value={name} onChange={(event) => setName(event.target.value)} required />
      </label>

      <label>
        Возраст
        <input
          type="number"
          min="0"
          step="1"
          value={age}
          onChange={(event) => setAge(event.target.value)}
          required
        />
      </label>

      <label>
        Вид
        <input value={species} onChange={(event) => setSpecies(event.target.value)} required />
      </label>

      <label>
        Окрас
        <input value={color} onChange={(event) => setColor(event.target.value)} required />
      </label>

      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={canTalk}
          onChange={(event) => setCanTalk(event.target.checked)}
        />
        Умеет разговаривать
      </label>

      <button type="submit" disabled={isSaving}>
        {isSaving ? "Сохранение..." : "Добавить попугайчика"}
      </button>
    </form>
  )
}