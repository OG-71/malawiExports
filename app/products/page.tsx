import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductsGrid from './ProductsGrid';

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <ProductsGrid />
      <Footer />
    </div>
  );
}