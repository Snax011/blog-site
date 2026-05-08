// Article is rendered by ArticleList and receives title/date/preview via props.
function Article({ title, date, preview }) {
  return (
    <article className="article-card">
      <h3>{title}</h3>
      <small>{date}</small>
      <p>{preview}</p>
    </article>
  )
}

export default Article
