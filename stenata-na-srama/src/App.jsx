import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from './firebase'
import Card from './components/Card'
import SuggestForm from './components/SuggestForm'
import Admin from './components/Admin'
import ReportForm from './components/ReportForm'

function App() {
  const [showForm, setShowForm] = useState(false)
  const [people, setPeople] = useState([])
  const [loading, setLoading] = useState(true)
  const [showReport, setShowReport] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const snapshot = await getDocs(collection(db, 'people'))
        setPeople(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
      } catch (err) {
        console.error(err)
      }
      setLoading(false)
    }
    load()
  }, [])

    const [route, setRoute] = useState(window.location.hash)

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (route === '#admin') return <Admin />

  return (
    <>
<header className="topbar">
  <a href="#" className="brand">
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="2" y="5" width="12" height="6" rx="1.5" />
      <rect x="16" y="5" width="14" height="6" rx="1.5" />
      <rect x="2" y="13" width="7" height="6" rx="1.5" />
      <rect x="11" y="13" width="12" height="6" rx="1.5" />
      <rect x="25" y="13" width="5" height="6" rx="1.5" />
      <rect x="2" y="21" width="14" height="6" rx="1.5" />
      <rect x="18" y="21" width="12" height="6" rx="1.5" />
    </svg>
    <span className="brand-text">Стената на <em>срама</em></span>
  </a>
  <div className="topbar-actions">
    <button className="btn-secondary" onClick={() => setShowReport(true)}>
      <span className="label-long">Докладвай нередност / грешна информация</span>
      <span className="label-short">Докладвай</span>
    </button>
    <button className="btn-primary" onClick={() => setShowForm(true)}>
      Добави личност
    </button>
  </div>
</header>

     <section className="hero">
  <h1>Лицата на хазарта</h1>
  <p>Регистър на личностите, които се съгласиха да рекламират хазарт</p>
</section>

      <main className="list">
        {loading && <p>Зареждане...</p>}
        {!loading && people.length === 0 && <p>Още няма добавени карти.</p>}
        {people.map((p) => (
          <Card key={p.id} {...p} />
        ))}
      </main>

      {showForm && <SuggestForm onClose={() => setShowForm(false)} />} 
        {showReport && <ReportForm onClose={() => setShowReport(false)} />}
    </>
  )
}

export default App