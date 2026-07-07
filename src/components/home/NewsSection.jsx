import { newsItems } from '../../data/homeData.js'

function NewsSection() {
  return (
    <section className="news-section" id="tin-tức" aria-labelledby="news-title">
      <div className="container">
        <div className="section-title">
          <h2 id="news-title">Tin tức Ngọc Thịnh Jewelry</h2>
        </div>
        <div className="news-list">
          {newsItems.map((item) => (
            <article className="news-item" key={item.title}>
              <a href="#news-detail">
                <img src={item.image} alt={item.title} />
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
              </a>
            </article>
          ))}
        </div>
        <div className="section-more">
          <a href="#tin-tức">Xem tất cả</a>
        </div>
      </div>
    </section>
  )
}

export default NewsSection
