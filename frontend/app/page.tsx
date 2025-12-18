import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/api';
import { Product } from '@/types';

export const revalidate = 3600; // SSG with ISR (1 hour)

export default async function Home() {
  let products: Product[] = [];
  try {
    products = await getProducts();
  } catch (e) {
    console.error("Failed to load products", e);
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <HeroSection />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Top Rated Tools</h2>
          {products.length === 0 ? (
            <p className="text-red-500">Error loading products. Ensure Backend is running.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
