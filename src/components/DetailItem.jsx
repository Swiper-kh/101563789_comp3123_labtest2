function DetailItem({ icon, label, value }) {
  return (
    <div className="detail">
      <span className="detail-icon">{icon}</span>
      <span className="detail-label">{label}</span>
      <span className="detail-value">{value}</span>
    </div>
  )
}

export default DetailItem
