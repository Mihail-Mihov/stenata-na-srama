const TYPES = {
  athlete: 'Спортист',
  artist: 'Артист',
  influencer: 'Инфлуенсър',
  other: 'Друго',
}

function sourceName(src) {
  try {
    return new URL(src).hostname.replace(/^www\./, '')
  } catch {
    return src
  }
}

function Card({ name, company, type, where, how, photo, photoSource, source }) {
  return (
    <article className="card">
      {photo ? (
        <img className="card-photo" src={photo} alt={name} />
      ) : (
        <div className="card-photo card-photo-empty" />
      )}
      <div className="card-body">
        <div className="tags">
          <span className="badge">{company}</span>
          {TYPES[type] && <span className="badge badge-type">{TYPES[type]}</span>}
        </div>
      <h2>{name}</h2>
{where && (
  <p className="field">
    <span className="field-label">Къде:</span> {where}
  </p>
)}
{how && (
  <p className="field">
    <span className="field-label">Как:</span> {how}
  </p>
)}
        {source && <p className="source">Източник: {sourceName(source)}</p>}
        {photoSource && <p className="source">Снимка: {photoSource}</p>}
      </div>
    </article>
  )
}

export default Card