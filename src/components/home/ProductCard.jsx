function ProductCard({ product }) {
  return (
    <article className="product-card">
      <a className="product-card__image" href="#product-detail">
        <img src={product.image} alt={product.name} />
      </a>
      <div className="product-card__body">
        <p>{product.material}</p>
        <h3>{product.name}</h3>
        <div className="product-card__price-row">
          <strong>{product.price}</strong>
          {!product.inStock && <span className="product-card__tag">Hết hàng</span>}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
