import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="font-serif text-3xl font-bold tracking-widest uppercase mb-6 inline-block">
              LUMIÈRE
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Elevating the everyday with timeless silhouettes, exceptional materials, and unparalleled craftsmanship.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/products" className="hover:text-primary-foreground transition-colors">New Arrivals</Link></li>
              <li><Link href="/products?category=women" className="hover:text-primary-foreground transition-colors">Women's Collection</Link></li>
              <li><Link href="/products?category=men" className="hover:text-primary-foreground transition-colors">Men's Collection</Link></li>
              <li><Link href="/products?category=accessories" className="hover:text-primary-foreground transition-colors">Accessories</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-medium mb-6">Newsletter</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent border-b border-muted-foreground/30 py-2 text-sm focus:outline-none focus:border-primary-foreground w-full transition-colors"
              />
              <button className="text-sm font-medium uppercase tracking-wider hover:text-muted-foreground transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-muted-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Lumière. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
