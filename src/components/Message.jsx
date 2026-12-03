function Message({ type, text }) {
  return (
    <div className={`message ${type}`}>
      {type === 'loading' && <div className="spinner" />}
      <p>{text}</p>
    </div>
  )
}

export default Message
