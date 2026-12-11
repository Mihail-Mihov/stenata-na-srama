import { useState } from 'react'

function SuggestForm({ onClose }) {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [source, setSource] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    console.log({ name, company, source })
    onClose()
  }

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>Ново предложение</h2>
        <input
          placeholder="Име"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Компания"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />
        <input
          placeholder="Линк към източник (реклама или статия)"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          required
        />
        <div className="modal-buttons">
          <button type="button" onClick={onClose}>Отказ</button>
          <button type="submit">Изпрати</button>
        </div>
      </form>
    </div>
  )
}

export default SuggestForm