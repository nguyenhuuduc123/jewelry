import { Facebook, Instagram, Menu, MapPin, Search, ShoppingBag, UserRound } from 'lucide-react'

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__left">
          <button className="topbar__menu" type="button" aria-label="Mở menu">
            <Menu size={20} />
          </button>
          <div className="topbar__social">
            <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
              <Facebook size={14} />
            </a>
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
              <Instagram size={14} />
            </a>
            <a href="#map" aria-label="Google Maps">
              <MapPin size={14} />
            </a>
          </div>
          <a className="topbar__price" href="#gold-price">
            BẢNG GIÁ VÀNG
          </a>
        </div>

        <a className="logo" href="/" aria-label="Ngọc Thịnh Jewelry">
          <span className="logo__title">NgọcThịnh</span>
          <span className="logo__script">Jewelry</span>
        </a>

        <div className="topbar__right">
          <a href="#account">
            <UserRound size={15} />
            <span className="topbar__label">Tài khoản</span>
          </a>
          <a className="topbar__cart" href="#cart">
            <ShoppingBag size={15} />
            <span className="topbar__label">Giỏ hàng</span>
            <span className="topbar__cart-badge">0</span>
          </a>
          <button className="topbar__search" type="button" aria-label="Tìm kiếm">
            <Search size={17} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default TopBar
