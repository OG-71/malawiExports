import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import ProductDetail from './ProductDetail';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
  ];
}
// app/products/[id]/page.tsx

interface PageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen">
      <Header />
      <ProductDetail productId={params.id} />
      <Footer />
    </div>
  );
}
