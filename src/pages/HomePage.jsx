import CategoryTiles from '../components/home/CategoryTiles.jsx'
import FloatingContact from '../components/home/FloatingContact.jsx'
import Footer from '../components/home/Footer.jsx'
import GoldPrice from '../components/home/GoldPrice.jsx'
import Header from '../components/home/Header.jsx'
import Hero from '../components/home/Hero.jsx'
import NewsSection from '../components/home/NewsSection.jsx'
import ProductSection from '../components/home/ProductSection.jsx'
import TopBar from '../components/home/TopBar.jsx'
import { tenKProducts, trendingProducts, weddingProducts } from '../data/homeData.js'

function HomePage() {
  return (
    <main>
      <header className="site-header">
        <TopBar />
        <Header />
      </header>
      <Hero />
      <GoldPrice />
      <CategoryTiles />
      <ProductSection id="trang-sức-xu-hướng" title="TRANG SỨC XU HƯỚNG" products={trendingProducts} />
      <ProductSection id="trang-sức-10k" title="TRANG SỨC 10K" products={tenKProducts} />
      <ProductSection id="bộ-sưu-tập-nhẫn-cưới" title="BỘ SƯU TẬP NHẪN CƯỚI" products={weddingProducts} />
      <NewsSection />
      <Footer />
      <FloatingContact />
    </main>
  )
}

export default HomePage
