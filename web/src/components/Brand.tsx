import { Link } from 'react-router-dom'
import BrandMark from './BrandMark'

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="PennyWise home">
      <span className="brand-mark" aria-hidden="true"><BrandMark /></span>
      <span>PennyWise</span>
    </Link>
  )
}

export default Brand
