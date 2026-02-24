import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/lib/store";

export function useCheckout() {
  const { toast } = useToast();
  const clearCart = useCartStore((state) => state.clearCart);
  const setIsOpen = useCartStore((state) => state.setIsOpen);

  return useMutation({
    mutationFn: async (items: { productId: number; quantity: number }[]) => {
      const payload = api.orders.checkout.input.parse({ items });
      
      const res = await fetch(api.orders.checkout.path, {
        method: api.orders.checkout.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.orders.checkout.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Checkout failed. Please try again.");
      }
      
      return api.orders.checkout.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      clearCart();
      setIsOpen(false);
      toast({
        title: "Order Placed Successfully",
        description: "Thank you for shopping with LUMIÈRE.",
      });
    },
    onError: (error) => {
      toast({
        title: "Checkout Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
