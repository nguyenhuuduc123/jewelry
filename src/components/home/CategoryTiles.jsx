import { categoryLinks } from '../../data/homeData.js'

function CategoryTiles() {
  return (
    <section className="category-section" id="trang-sức" aria-label="Danh mục sản phẩm">
      <div className="container">
        <div className="category-list">
          {categoryLinks.map((item) => (
            <article className="category-tile" key={item.title}>
              <a href={item.href}>
                <img src={item.image} alt={item.title} />
                <span className="category-tile__overlay">
                  <span className="category-tile__title">{item.title}</span>
                  <span className="category-tile__cta">Xem thêm</span>
                </span>
                <span className="category-tile__watermark">
                  NgọcThịnh
                  <em>Jewelry</em>
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryTiles
