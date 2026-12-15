import { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'

const empty = { name: '', company: '', type: '', where: '', how: '', source: '' }

function SuggestForm({ onClose }) {
  const [form, setForm] = useState(empty)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      await addDoc(collection(db, 'suggestions'), {
        ...form,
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
          <p>Предложението е изпратено и ще бъде прегледано преди публикуване.</p>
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
        <h2>Ново предложение</h2>
        <input placeholder="Име" value={form.name} onChange={update('name')} maxLength={100} required />
        <input placeholder="Компания" value={form.company} onChange={update('company')} maxLength={100} required />
        <select value={form.type} onChange={update('type')} required>
          <option value="" disabled>Тип личност</option>
          <option value="athlete">Спортист</option>
          <option value="artist">Артист</option>
          <option value="influencer">Инфлуенсър</option>
          <option value="other">Друго</option>
        </select>
        <input placeholder="Къде е рекламирал (ТВ, Instagram...)" value={form.where} onChange={update('where')} maxLength={100} />
        <textarea placeholder="Как точно е рекламирал" value={form.how} onChange={update('how')} maxLength={500} rows={3} />
        <input placeholder="Линк към източник (реклама или статия)" value={form.source} onChange={update('source')} maxLength={500} required />
        {error && <p className="error">{error}</p>}
        <div className="modal-buttons">
          <button type="button" onClick={onClose}>Отказ</button>
          <button type="submit" disabled={sending}>{sending ? 'Изпращане...' : 'Изпрати'}</button>
        </div>
      </form>
    </div>
  )
}

export default SuggestForm