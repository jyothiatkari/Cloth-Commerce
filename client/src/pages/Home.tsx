import { PageLayout } from "@/components/layout/PageLayout";
import { ProductCard } from "@/components/product/ProductCard";
import { useProducts } from "@/hooks/use-products";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const { data: products, isLoading } = useProducts();
  
  // Get a mix of products for featured section
  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* landing page hero fashion editorial */}
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
            alt="Fashion Hero" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight mb-6"
          >
            ELEVATE YOUR <br /> EVERYDAY
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto mb-10 opacity-90"
          >
            Discover the new Fall/Winter collection. Crafted with uncompromising precision.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button asChild size="lg" className="rounded-none bg-white text-black hover:bg-white/90 h-14 px-10 text-sm tracking-widest uppercase">
              <Link href="/products">Explore Collection</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-serif text-3xl md:text-4xl">Shop by Category</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[
            { 
              name: "Women", 
              href: "/products?category=women",
              /* women fashion category */
              img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop"
            },
            { 
              name: "Men", 
              href: "/products?category=men",
              /* men fashion category */
              img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000&auto=format&fit=crop"
            },
            { 
              name: "Accessories", 
              href: "/products?category=accessories",
              /* luxury accessories category */
              img: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=1000&auto=format&fit=crop"
            },
          ].map((cat) => (
            <Link key={cat.name} href={cat.href} className="group relative h-[60vh] overflow-hidden block bg-secondary">
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white font-serif text-3xl tracking-wide">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-muted/30">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 gap-4">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl mb-4">New Arrivals</h2>
            <p className="text-muted-foreground max-w-xl">Curated selection of our latest styles. Modern silhouettes designed for effortless wear.</p>
          </div>
          <Link href="/products" className="group flex items-center gap-2 text-sm font-medium uppercase tracking-wider hover:text-muted-foreground transition-colors">
            View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="animate-pulse">
                <div className="bg-secondary aspect-[3/4] mb-4"></div>
                <div className="bg-secondary h-4 w-3/4 mb-2"></div>
                <div className="bg-secondary h-4 w-1/4"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
      
      {/* Brand Ethos */}
      <section className="py-32 px-4 text-center max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-8">
          Redefining luxury through <br className="hidden md:block"/> sustainable practices and timeless design.
        </h2>
        <p className="text-muted-foreground md:text-lg mb-10 max-w-2xl mx-auto">
          Every piece is designed with intention in our studio, working only with partners who share our commitment to exceptional quality and fair labor practices.
        </p>
        <Button variant="outline" className="rounded-none h-12 px-8 uppercase tracking-widest text-xs border-foreground">
          Our Story
        </Button>
      </section>
    </PageLayout>
  );
}
