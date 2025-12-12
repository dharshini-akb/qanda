const AnswerCard = ({ answer }) => {
  return (
    <div className="answer">
      <p>{answer.answerText}</p>
      <div className="meta">{new Date(answer.createdAt).toLocaleString()}</div>
    </div>
  )
}

export default AnswerCard
