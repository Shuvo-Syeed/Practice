import {Link} from 'react-router'

export default function NavBar() {
  return (
    <>
      <Link to="/">Home</Link><br></br>
      <Link to="/User">user</Link><br></br>
      <Link to="/Contact">Contact</Link>
    </>
  )
}
