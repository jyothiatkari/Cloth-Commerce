import { PageLayout } from "@/components/layout/PageLayout";
import { useProduct, useProducts } from "@/hooks/use-products";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store";
import { useState } from "react";
import { Minus, Plus, ChevronRight, Truck, RotateCcw } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ProductDetails() {
  const [, params] = useRoute("/products/:id");
  const productId = params?.id ? parseInt(params.id, 10) : null;
  
  const { data: product, isLoading } = useProduct(productId);
  const { data: allProducts } = useProducts();
  const addItem = useCartStore((state) => state.addItem);
  
  const [quantity, setQuantity] = useState(1);

  // Recommendations: products from same category, excluding current
  const recommendations = allProducts
    ?.filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4) || [];

  if (isLoading) {
    return (
      <PageLayout className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 animate-pulse flex flex-col md:flex-row gap-10">
          <div className="w-full md:w-1/2 bg-secondary aspect-[3/4]"></div>
          <div className="w-full md:w-1/2 py-10 space-y-6">
            <div className="bg-secondary h-10 w-3/4"></div>
            <div className="bg-secondary h-6 w-1/4"></div>
            <div className="bg-secondary h-32 w-full mt-8"></div>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (!product) {
    return (
      <PageLayout className="pt-32 pb-20 text-center">
        <h1 className="font-serif text-3xl mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist or has been removed.</p>
        <Button asChild className="rounded-none uppercase tracking-widest text-xs px-8">
          <a href="/products">Back to Collection</a>
        </Button>
      </PageLayout>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    setQuantity(1); // Reset after adding
  };

  return (
    <PageLayout className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-8 uppercase tracking-wider">
          <a href="/" className="hover:text-foreground transition-colors">Home</a>
          <ChevronRight className="w-3 h-3" />
          <a href="/products" className="hover:text-foreground transition-colors">Collection</a>
          <ChevronRight className="w-3 h-3" />
          <a href={`/products?category=${product.category}`} className="hover:text-foreground transition-colors">{product.category}</a>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground font-medium truncate w-32 sm:w-auto">{product.name}</span>
        </nav>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
          
          {/* Image Gallery */}
          <div className="w-full md:w-1/2 lg:w-[60%]">
            <div className="aspect-[3/4] md:aspect-[4/5] bg-secondary overflow-hidden sticky top-32">
              <img 
                src={product.imageUrl} 
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full md:w-1/2 lg:w-[40%] flex flex-col">
            <div className="sticky top-32 pt-4">
              <div className="mb-8">
                <h1 className="font-serif text-3xl md:text-4xl mb-4 leading-tight">{product.name}</h1>
                <p className="text-xl font-medium">${(product.price / 100).toFixed(2)}</p>
              </div>

              <div className="space-y-8 mb-10">
                {/* Dummy Size Selector */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium">Size</span>
                    <a href="#" className="text-xs text-muted-foreground underline hover:text-foreground">Size Guide</a>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                      <button 
                        key={size}
                        className="h-12 border border-border flex items-center justify-center text-sm hover:border-foreground transition-colors focus:border-foreground focus:ring-1 focus:ring-foreground outline-none"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <div className="flex items-center border border-border h-14 w-32">
                    <button 
                      className="flex-1 h-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-medium">{quantity}</span>
                    <button 
                      className="flex-1 h-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <Button 
                    className="flex-1 h-14 rounded-none uppercase tracking-widest text-sm"
                    onClick={handleAddToCart}
                  >
                    Add to Bag
                  </Button>
                </div>
                
                <p className="text-sm text-muted-foreground text-center">
                  Free shipping on orders over $200.
                </p>
              </div>

              {/* Accordions for Details */}
              <Accordion type="single" collapsible defaultValue="details" className="w-full">
                <AccordionItem value="details" className="border-border">
                  <AccordionTrigger className="text-sm uppercase tracking-wider font-medium hover:no-underline">
                    Details
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pt-2 pb-6">
                    {product.description}
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="shipping" className="border-border">
                  <AccordionTrigger className="text-sm uppercase tracking-wider font-medium hover:no-underline">
                    Shipping & Returns
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground space-y-4 pt-2 pb-6">
                    <div className="flex items-start gap-3">
                      <Truck className="w-5 h-5 mt-0.5 text-foreground" />
                      <div>
                        <p className="text-foreground font-medium mb-1">Standard Delivery</p>
                        <p className="text-sm">3-5 business days. Free for orders over $200.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <RotateCcw className="w-5 h-5 mt-0.5 text-foreground" />
                      <div>
                        <p className="text-foreground font-medium mb-1">Free Returns</p>
                        <p className="text-sm">Within 30 days of delivery. Items must be unworn with tags attached.</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        {recommendations.length > 0 && (
          <div className="mt-32 pt-16 border-t border-border">
            <h2 className="font-serif text-2xl md:text-3xl mb-10 text-center">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {recommendations.map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
