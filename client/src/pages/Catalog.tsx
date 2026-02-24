import { PageLayout } from "@/components/layout/PageLayout";
import { ProductCard } from "@/components/product/ProductCard";
import { useProducts } from "@/hooks/use-products";
import { useSearch } from "wouter/use-browser-location";
import { Button } from "@/components/ui/button";
import { Filter, SlidersHorizontal } from "lucide-react";
import { Link } from "wouter";

export default function Catalog() {
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  const activeCategory = searchParams.get("category");
  
  const { data: products, isLoading } = useProducts();
  
  const filteredProducts = products?.filter(p => 
    !activeCategory || p.category.toLowerCase() === activeCategory.toLowerCase()
  ) || [];

  const categories = [
    { id: "", name: "All Products" },
    { id: "women", name: "Women" },
    { id: "men", name: "Men" },
    { id: "accessories", name: "Accessories" }
  ];

  return (
    <PageLayout className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="py-8 md:py-12 border-b border-border mb-8">
          <h1 className="font-serif text-4xl md:text-5xl mb-4">
            {activeCategory ? activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1) : "Collection"}
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Explore our meticulously crafted pieces, designed to endure seasons and trends.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-32">
              <h3 className="text-sm font-medium uppercase tracking-widest mb-6 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-serif text-lg mb-4">Category</h4>
                  <ul className="space-y-3">
                    {categories.map(cat => (
                      <li key={cat.id}>
                        <Link 
                          href={cat.id ? `/products?category=${cat.id}` : "/products"}
                          className={`text-sm hover:text-foreground transition-colors ${
                            (activeCategory || "") === cat.id ? "text-foreground font-medium" : "text-muted-foreground"
                          }`}
                        >
                          {cat.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filters Toolbar */}
            <div className="flex md:hidden justify-between items-center mb-8 pb-4 border-b border-border">
              <span className="text-sm text-muted-foreground">{filteredProducts.length} Results</span>
              <Button variant="outline" size="sm" className="rounded-none gap-2">
                <Filter className="w-4 h-4" /> Filter
              </Button>
            </div>

            {/* Desktop Results Count */}
            <div className="hidden md:flex justify-between items-center mb-8">
              <span className="text-sm text-muted-foreground">{filteredProducts.length} Results</span>
              <select className="bg-transparent text-sm border-none focus:ring-0 outline-none cursor-pointer text-muted-foreground hover:text-foreground transition-colors">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>

            {/* Products Grid */}
            {isLoading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-secondary aspect-[3/4] mb-4"></div>
                    <div className="bg-secondary h-4 w-3/4 mb-2"></div>
                    <div className="bg-secondary h-4 w-1/4"></div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <h3 className="font-serif text-2xl mb-4">No products found</h3>
                <p className="text-muted-foreground mb-8">Try changing your filters or browse all categories.</p>
                <Button asChild className="rounded-none uppercase tracking-widest text-xs px-8">
                  <Link href="/products">Clear Filters</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
