// About is rendered by App and receives image/about text via props.
function About({ image, about }) {
  return (
    <aside className="about">
      <img src={image} alt="blog logo" />
      <p>{about}</p>
    </aside>
  )
}

export default About
