import { goldPrices } from '../../data/homeData.js'

function GoldPrice() {
  return (
    <section className="gold-price" id="gold-price" aria-labelledby="gold-price-title">
      <div className="container gold-price__layout">
        <div className="gold-price__summary">
          <h2 id="gold-price-title">Giá vàng</h2>
          <p>ĐƠN VỊ TÍNH VNĐ/CHỈ</p>
          <strong>CẬP NHẬT LÚC 10:27 07/07/2026</strong>
        </div>

        <div className="gold-price__table-wrap">
          <table>
            <thead>
              <tr>
                <th>Loại vàng</th>
                <th>Mua vào</th>
                <th>Bán ra</th>
              </tr>
            </thead>
            <tbody>
              {goldPrices.map((item) => (
                <tr key={item.type}>
                  <td>{item.type}</td>
                  <td>{item.buy}</td>
                  <td>{item.sell}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Lưu ý: Giá website mang tính chất tham khảo, giá giao dịch được căn
            cứ theo bảng giá niêm yết tại cửa hàng.
          </p>
        </div>
      </div>
    </section>
  )
}

export default GoldPrice
