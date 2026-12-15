import { useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import {
  addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp,
} from 'firebase/firestore'
import { auth, db } from '../firebase'

function isUrl(text) {
  return typeof text === 'string' && /^https?:\/\//i.test(text)
}

function AdminItem({ item, onApprove, onReject }) {
  const [photo, setPhoto] = useState(item.photo || '')
  const [photoSource, setPhotoSource] = useState('')

  return (
    <div className="admin-item">
      {isUrl(photo) && <img src={photo} alt={item.name} />}
      <div className="admin-info">
        <h2>{item.name}</h2>
        <p><strong>Компания:</strong> {item.company}</p>
        <p><strong>Тип:</strong> {item.type}</p>
        <p><strong>Къде:</strong> {item.where}</p>
        <p><strong>Как:</strong> {item.how}</p>
        <p>
          <strong>Източник:</strong>{' '}
          {isUrl(item.source) ? (
            <a href={item.source} target="_blank" rel="noopener noreferrer">{item.source}</a>
          ) : (
            item.source
          )}
        </p>

        <input
          className="admin-input"
          placeholder="Линк към снимка (напр. от Wikimedia Commons)"
          value={photo}
          onChange={(e) => setPhoto(e.target.value)}
        />
        <input
          className="admin-input"
          placeholder="Снимка: автор / лиценз"
          value={photoSource}
          onChange={(e) => setPhotoSource(e.target.value)}
        />

        <div className="admin-actions">
          <button className="approve" onClick={() => onApprove(item, { photo, photoSource })}>Одобри</button>
          <button className="reject" onClick={() => onReject(item)}>Изтрий</button>
        </div>
      </div>
    </div>
  )
}

function Admin() {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [items, setItems] = useState([])
  const [reports, setReports] = useState([])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setChecking(false)
    })
    return unsubscribe
  }, [])

  useEffect(() => {
    if (user) loadAll()
  }, [user])

  async function loadAll() {
    try {
      const q1 = query(collection(db, 'suggestions'), orderBy('createdAt', 'desc'))
      const q2 = query(collection(db, 'reports'), orderBy('createdAt', 'desc'))
      const [s1, s2] = await Promise.all([getDocs(q1), getDocs(q2)])
      setItems(s1.docs.map((d) => ({ id: d.id, ...d.data() })))
      setReports(s2.docs.map((d) => ({ id: d.id, ...d.data() })))
      setError('')
    } catch (err) {
      console.error(err)
      setError('Няма достъп или има грешка при зареждане.')
    }
  }

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err) {
      setError('Грешен имейл или парола.')
    }
  }

  async function approve(item, extra) {
    const { id, createdAt, ...data } = item
    try {
      await addDoc(collection(db, 'people'), {
        ...data,
        photo: extra.photo.trim(),
        photoSource: extra.photoSource.trim(),
        approvedAt: serverTimestamp(),
      })
      await deleteDoc(doc(db, 'suggestions', id))
      setItems((list) => list.filter((i) => i.id !== id))
    } catch (err) {
      console.error(err)
      setError('Грешка при одобряване.')
    }
  }

  async function reject(item) {
    if (!window.confirm(`Да изтрия ли предложението за "${item.name}"?`)) return
    try {
      await deleteDoc(doc(db, 'suggestions', item.id))
      setItems((list) => list.filter((i) => i.id !== item.id))
    } catch (err) {
      console.error(err)
      setError('Грешка при изтриване.')
    }
  }

  async function removeReport(report) {
    if (!window.confirm('Да маркирам ли доклада като обработен (ще бъде изтрит)?')) return
    try {
      await deleteDoc(doc(db, 'reports', report.id))
      setReports((list) => list.filter((r) => r.id !== report.id))
    } catch (err) {
      console.error(err)
      setError('Грешка при изтриване на доклада.')
    }
  }

  if (checking) return <p className="admin-msg">Зареждане...</p>

  if (!user) {
    return (
      <form className="modal login" onSubmit={handleLogin}>
        <h2>Админ вход</h2>
        <input type="email" placeholder="Имейл" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Парола" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="error">{error}</p>}
        <div className="modal-buttons">
          <button type="submit">Вход</button>
        </div>
      </form>
    )
  }

  return (
    <div className="admin">
      <div className="admin-bar">
        <h1>Чакащи предложения ({items.length})</h1>
        <div>
          <a href="#" className="admin-link">← Към сайта</a>
          <button onClick={() => signOut(auth)}>Изход</button>
        </div>
      </div>

      {error && <p className="error">{error}</p>}
      {items.length === 0 && !error && <p className="admin-msg">Няма чакащи предложения.</p>}

      {items.map((item) => (
        <AdminItem key={item.id} item={item} onApprove={approve} onReject={reject} />
      ))}

      <h1 className="admin-section">Доклади за нередности ({reports.length})</h1>
      {reports.length === 0 && !error && <p className="admin-msg">Няма доклади.</p>}

      {reports.map((r) => (
        <div className="admin-item report-item" key={r.id}>
          <div className="admin-info">
            <h2>{r.person}</h2>
            <p>{r.description}</p>
            <div className="admin-actions">
              <button className="reject" onClick={() => removeReport(r)}>Обработен (изтрий)</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Admin