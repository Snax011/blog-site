// Header is rendered by App and receives blog name via props.
function Header({ name }) {
  return (
    <header className="blog-header">
      <h1>{name}</h1>
    </header>
  )
}

export default Header
