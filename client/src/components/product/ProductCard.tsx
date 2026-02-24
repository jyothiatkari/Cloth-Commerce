import { Link } from "wouter";
import type { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store";
import { ShoppingBag } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="group relative flex flex-col">
      <Link href={`/products/${product.id}`} className="absolute inset-0 z-10">
        <span className="sr-only">View {product.name}</span>
      </Link>
      
      <div className="aspect-[3/4] w-full overflow-hidden bg-secondary relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover object-center image-hover-zoom"
          loading="lazy"
        />
        
        {/* Quick add button - appears on hover */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
          <Button 
            className="w-full rounded-none bg-background/90 text-foreground hover:bg-background backdrop-blur-sm shadow-md"
            onClick={(e) => {
              e.preventDefault(); // Prevent Link navigation
              addItem(product);
            }}
          >
            <ShoppingBag className="w-4 h-4 mr-2" /> Quick Add
          </Button>
        </div>
      </div>
      
      <div className="mt-4 flex flex-col space-y-1">
        <h3 className="text-sm font-medium text-foreground truncate">{product.name}</h3>
        <p className="text-sm text-muted-foreground capitalize">{product.category}</p>
        <p className="text-sm font-medium text-foreground mt-1">
          ${(product.price / 100).toFixed(2)}
        </p>
      </div>
    </div>
  );
}
