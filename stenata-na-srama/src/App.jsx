import { useState } from 'react'
import Card from './components/Card'
import SuggestForm from './components/SuggestForm'

const people = [
  {
    id: 1,
    name: 'Иван Иванов',
    company: 'Примерна компания',
    where: 'ТВ реклама, 2023',
    how: 'Участва в телевизионен клип, в който рекламира онлайн залози.',
    photo: 'https://i.pravatar.cc/400?img=12',
  },
  {
    id: 2,
    name: 'Мария Петрова',
    company: 'Друга компания',
    where: 'Instagram, 2022',
    how: 'Платени публикации и stories с промо код за регистрация.',
    photo: 'https://i.pravatar.cc/400?img=47',
  },
  {
    id: 3,
    name: 'Георги Георгиев',
    company: 'Трета компания',
    where: 'Билборди, 2021',
    how: 'Лице на кампания с билборди в големите градове.',
    photo: 'https://i.pravatar.cc/400?img=33',
  },
]

function App() {
  const [showForm, setShowForm] = useState(false)

  return (
    <>
      <header className="topbar">
        <div className="logo">Стената на срама</div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          Добави +
        </button>
      </header>

      <section className="hero">
        <h1>Хазартни рекламаджии</h1>
        <p>Каталог на лицата, които рекламират хазарт в България.</p>
      </section>

      <main className="list">
        {people.map((p) => (
          <Card key={p.id} {...p} />
        ))}
      </main>

      {showForm && <SuggestForm onClose={() => setShowForm(false)} />}
    </>
  )
}

export default App