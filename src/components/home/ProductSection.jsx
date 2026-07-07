import ProductCard from './ProductCard.jsx'

function ProductSection({ id, title, products }) {
  return (
    <section className="product-section" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="section-title">
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        <div className="product-row">
          {products.map((product) => (
            <ProductCard key={`${id}-${product.name}-${product.price}`} product={product} />
          ))}
        </div>
        <div className="section-more">
          <a href={`#${id}`}>Xem tất cả . {title}</a>
        </div>
      </div>
    </section>
  )
}

export default ProductSection
