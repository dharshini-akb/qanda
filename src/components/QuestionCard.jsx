import { Link } from 'react-router-dom'

const QuestionCard = ({ question }) => {
  return (
    <div className="card">
      <Link to={`/question/${question._id}`} className="card-title">{question.title}</Link>
      <p className="card-desc">{question.description.slice(0, 140)}{question.description.length > 140 ? '...' : ''}</p>
      <div className="card-tags">
        {question.tags?.map((t, i) => <span className="tag" key={i}>{t}</span>)}
      </div>
    </div>
  )
}

export default QuestionCard
