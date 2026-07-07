import { ChevronDown } from 'lucide-react'

const navItems = [
  'THỊNH HÀNH',
  'TRANG SỨC',
  'GIFTS',
  'VỀ CHÚNG TÔI',
  'KHUYẾN MÃI',
  'TIN TỨC',
  'TUYỂN DỤNG',
]

function Header() {
  return (
    <nav className="nav-bar" aria-label="Menu chính">
      <div className="container nav-bar__inner">
        {navItems.map((item) => (
          <a href={`#${item.toLowerCase().replaceAll(' ', '-')}`} key={item}>
            {item}
            {['THỊNH HÀNH', 'TRANG SỨC', 'GIFTS', 'VỀ CHÚNG TÔI'].includes(item) && (
              <ChevronDown size={14} />
            )}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default Header
