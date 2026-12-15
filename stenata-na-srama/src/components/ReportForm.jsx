import { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'

function ReportForm({ onClose }) {
  const [person, setPerson] = useState('')
  const [description, setDescription] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      await addDoc(collection(db, 'reports'), {
        person,
        description,
        createdAt: serverTimestamp(),
      })
      setSent(true)
    } catch (err) {
      console.error(err)
      setError('Нещо се обърка. Опитай пак по-късно.')
    }
    setSending(false)
  }

  if (sent) {
    return (
      <div className="modal-backdrop">
        <div className="modal">
          <h2>Благодарим!</h2>
          <p>Докладът е изпратен и ще бъде прегледан.</p>
          <div className="modal-buttons">
            <button onClick={onClose}>Затвори</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>Докладвай нередност</h2>
        <input
          placeholder="Име на личност"
          value={person}
          onChange={(e) => setPerson(e.target.value)}
          maxLength={100}
          required
        />
        <textarea
          placeholder="Описание на нередност / неточна информация"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={1000}
          rows={5}
          required
        />
        {error && <p className="error">{error}</p>}
        <div className="modal-buttons">
          <button type="button" onClick={onClose}>Отказ</button>
          <button type="submit" disabled={sending}>{sending ? 'Изпращане...' : 'Изпрати'}</button>
        </div>
      </form>
    </div>
  )
}

export default ReportForm