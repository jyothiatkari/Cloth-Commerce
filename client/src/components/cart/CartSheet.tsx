import { useCartStore } from "@/lib/store";
import { useCheckout } from "@/hooks/use-checkout";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";

export function CartSheet() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, getCartTotal } = useCartStore();
  const checkoutMutation = useCheckout();

  const handleCheckout = () => {
    const checkoutItems = items.map(item => ({
      productId: item.product.id,
      quantity: item.quantity
    }));
    checkoutMutation.mutate(checkoutItems);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 border-l-0 shadow-2xl">
        <SheetHeader className="px-6 py-6 border-b border-border/50">
          <SheetTitle className="font-serif text-2xl font-normal flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" /> Your Bag
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-6">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-serif text-xl mb-2">Your bag is empty</h3>
            <p className="text-muted-foreground text-sm mb-8">
              Looks like you haven't added anything to your bag yet.
            </p>
            <Button 
              className="w-full sm:w-auto px-8 rounded-none uppercase tracking-widest text-xs h-12"
              onClick={() => setIsOpen(false)}
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6">
              <div className="py-6 space-y-6">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4">
                    <div className="w-24 h-32 bg-secondary overflow-hidden flex-shrink-0">
                      <img 
                        src={item.product.imageUrl} 
                        alt={item.product.name}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <Link href={`/products/${item.product.id}`} onClick={() => setIsOpen(false)}>
                            <h4 className="font-medium hover:underline line-clamp-2 pr-4">{item.product.name}</h4>
                          </Link>
                          <button 
                            onClick={() => removeItem(item.product.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sm text-muted-foreground capitalize">{item.product.category}</p>
                      </div>
                      
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center border border-border">
                          <button 
                            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button 
                            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-medium">
                          ${(item.product.price / 100 * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            <div className="p-6 bg-background border-t border-border/50">
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-muted-foreground text-sm">
                  <span>Subtotal</span>
                  <span>${(getCartTotal() / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground text-sm">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <Separator />
                <div className="flex justify-between font-serif text-xl">
                  <span>Total</span>
                  <span>${(getCartTotal() / 100).toFixed(2)}</span>
                </div>
              </div>
              
              <Button 
                className="w-full h-14 rounded-none uppercase tracking-widest text-sm"
                onClick={handleCheckout}
                disabled={checkoutMutation.isPending}
              >
                {checkoutMutation.isPending ? "Processing..." : "Checkout"}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
