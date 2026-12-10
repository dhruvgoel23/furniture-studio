import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div><div className="brand">furniture studio<span>.</span></div><p>Considered furniture for slower living.<br />Made with care, meant to stay.</p></div>
        <div><b>Explore</b><Link to="/shop">All furniture</Link><Link to="/shop?category=Seating">Seating</Link><Link to="/advisor">AI advisor</Link></div>
        <div><b>About</b><a href="#">Our story</a><a href="#">Materials</a><a href="#">Journal</a></div>
        <div><b>Stay awhile</b><p>Notes on spaces, materials,<br />and living well.</p><div className="email-row"><input placeholder="Your email" /><button aria-label="Subscribe"><ArrowRight size={16} /></button></div></div>
      </div>
      <div className="footer-bottom"><span>© 2024 Furniture Studio</span><span>Thoughtfully made in Copenhagen</span><span>Privacy · Terms</span></div>
    </footer>
  )
}
