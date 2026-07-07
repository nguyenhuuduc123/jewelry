import { BadgeCheck, Mail, MapPin, Phone } from 'lucide-react'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <div className="footer-brand">
          <a className="logo logo--footer" href="/" aria-label="Ngọc Thịnh Jewelry">
            <span className="logo__title">NgọcThịnh</span>
            <span className="logo__script">Jewelry</span>
          </a>
          <ul className="footer-brand__contact">
            <li>
              <MapPin size={15} />
              DNTN Hiệu vàng Ngọc Thịnh - 289 Trưng Nữ Vương, Q. Hải Châu, TP. Đà Nẵng.
            </li>
            <li>
              <Phone size={15} />
              <a href="tel:0935262648">0935262648</a>
            </li>
            <li>
              <Mail size={15} />
              <a href="mailto:Ntj.danang@gmail.com">Ntj.danang@gmail.com</a>
            </li>
          </ul>
          <p className="footer-brand__meta">
            Số đăng ký kinh doanh: 0400125941
            <br />
            Ngày cấp: 17-1-2014
            <br />
            Nơi cấp: Sở Kế Hoạch và Đầu Tư Thành phố Đà Nẵng
          </p>
        </div>

        <div>
          <h3>Mua hàng</h3>
          <a href="#about">Giới thiệu</a>
          <a href="#guide">Hướng dẫn mua hàng</a>
          <a href="#payment">Hướng dẫn thanh toán</a>
          <a href="#shipping">Chính sách vận chuyển</a>
          <a href="#warranty">Chính sách bảo hành</a>
          <a href="#buyback">Chính sách thu mua - đổi trả</a>
          <a href="#privacy">Chính sách bảo mật</a>
        </div>

        <div>
          <h3>Ngọc Thịnh Jewelry</h3>
          <a href="#thịnh-hành">Thịnh hành</a>
          <a href="#trang-sức">Trang sức</a>
          <a href="#gifts">Gifts</a>
          <a href="#về-chúng-tôi">Về chúng tôi</a>
          <a href="#khuyến-mãi">Khuyến mãi</a>
          <a href="#tin-tức">Tin tức</a>
          <a href="#tuyển-dụng">Tuyển dụng</a>
        </div>

        <div>
          <h3>Đăng ký nhận quà</h3>
          <p>Nhận thông tin sản phẩm mới nhất, tin khuyến mãi và nhiều hơn nữa.</p>
          <form
            className="footer-newsletter"
            onSubmit={(event) => event.preventDefault()}
            aria-label="Đăng ký nhận tin"
          >
            <input type="email" placeholder="Email của bạn" aria-label="Email" required />
            <button type="submit">Đăng ký</button>
          </form>
          <div className="footer-badge">
            <BadgeCheck size={22} />
            <span>
              Đã thông báo
              <br />
              Bộ Công Thương
            </span>
          </div>
        </div>
      </div>
      <div className="container copyright">
        © Bản quyền thuộc về Ngọc Thịnh Jewelry. Giấy chứng nhận đăng ký doanh nghiệp: 400125941
      </div>
    </footer>
  )
}

export default Footer
