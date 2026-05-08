import Article from './Article'

// ArticleList is rendered by App and maps each post into an Article component.
function ArticleList({ posts }) {
  return (
    <main className="article-list">
      {posts.map((post) => (
        <Article
          key={post.id}
          title={post.title}
          date={post.date}
          preview={post.preview}
        />
      ))}
    </main>
  )
}

export default ArticleList
