import {Injectable, signal, computed, PLATFORM_ID, inject} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {Product} from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  color?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private platformId = inject(PLATFORM_ID);
  
  // Cart state using modern Angular Signal
  private cartItemsSignal = signal<CartItem[]>([]);
  
  // Public signal access
  readonly items = this.cartItemsSignal.asReadonly();
  
  constructor() {
    // Load from localStorage safely on client platform
    if (isPlatformBrowser(this.platformId)) {
      try {
        const stored = localStorage.getItem('hb_leathers_cart');
        if (stored) {
          this.cartItemsSignal.set(JSON.parse(stored));
        }
      } catch (e) {
        console.error('Error loading cart from storage:', e);
      }
    }
  }
  
  private saveCart(items: CartItem[]) {
    this.cartItemsSignal.set(items);
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('hb_leathers_cart', JSON.stringify(items));
      } catch (e) {
        console.error('Error saving cart to storage:', e);
      }
    }
  }
  
  addToCart(product: Product, quantity: number, color?: string) {
    const current = [...this.cartItemsSignal()];
    const existingIndex = current.findIndex(
      item => item.product.id === product.id && (!color || item.color === color)
    );
    
    if (existingIndex > -1) {
      current[existingIndex].quantity += quantity;
    } else {
      current.push({ product, quantity, color: color || (product.colors && product.colors.length > 0 ? product.colors[0] : undefined) });
    }
    this.saveCart(current);
  }
  
  removeFromCart(productId: string, color?: string) {
    const filtered = this.cartItemsSignal().filter(
      item => !(item.product.id === productId && (!color || item.color === color))
    );
    this.saveCart(filtered);
  }
  
  updateQuantity(productId: string, quantity: number, color?: string) {
    if (quantity <= 0) {
      this.removeFromCart(productId, color);
      return;
    }
    const current = this.cartItemsSignal().map(item => {
      if (item.product.id === productId && (!color || item.color === color)) {
        return { ...item, quantity };
      }
      return item;
    });
    this.saveCart(current);
  }
  
  clearCart() {
    this.saveCart([]);
  }
  
  // Computed values
  readonly totalItems = computed(() => {
    return this.items().reduce((sum, item) => sum + item.quantity, 0);
  });
  
  readonly totalINRMin = computed(() => {
    return this.items().reduce((sum, item) => sum + (item.product.priceINRMin * item.quantity), 0);
  });
  
  readonly totalINRMax = computed(() => {
    return this.items().reduce((sum, item) => sum + ((item.product.priceINRMax || item.product.priceINRMin) * item.quantity), 0);
  });
  
  readonly totalUSDMin = computed(() => {
    return this.items().reduce((sum, item) => sum + (item.product.priceUSDMin * item.quantity), 0);
  });
  
  readonly totalUSDMax = computed(() => {
    return this.items().reduce((sum, item) => sum + ((item.product.priceUSDMax || item.product.priceUSDMin) * item.quantity), 0);
  });
  
  readonly moqWarnings = computed(() => {
    const warnings: { productId: string; name: string; quantity: number; requiredMoq: number; message: string }[] = [];
    this.items().forEach(item => {
      if (item.quantity < item.product.moq) {
        warnings.push({
          productId: item.product.id,
          name: item.product.name,
          quantity: item.quantity,
          requiredMoq: item.product.moq,
          message: `Recommended MOQ is ${item.product.moq} units. Currently added: ${item.quantity}.`
        });
      }
    });
    return warnings;
  });
  
  // Format WhatsApp message
  generateWhatsAppLink(): string {
    const phoneNumber = '919580303373'; // From official catalog
    
    let text = `*Inquiry from HB Leathers Showcase Website*\n\n`;
    text += `Hello HB Leathers team, I am interested in placing an export/domestic inquiry for the following premium leather products:\n\n`;
    
    this.items().forEach((item, index) => {
      const ref = item.product.reference;
      const colorText = item.color ? ` (Color: ${item.color})` : '';
      const inrPrice = item.product.priceINRMax 
        ? `₹${item.product.priceINRMin.toLocaleString('en-IN')} - ₹${item.product.priceINRMax.toLocaleString('en-IN')}` 
        : `₹${item.product.priceINRMin.toLocaleString('en-IN')}`;
      const usdPrice = item.product.priceUSDMax 
        ? `$${item.product.priceUSDMin.toLocaleString('en-US')} - $${item.product.priceUSDMax.toLocaleString('en-US')}` 
        : `$${item.product.priceUSDMin.toLocaleString('en-US')}`;
        
      text += `*${index + 1}. ${item.product.name}*\n`;
      text += `   • Reference: ${ref}${colorText}\n`;
      text += `   • Quantity: ${item.quantity} units (Required MOQ: ${item.product.moq})\n`;
      text += `   • Price Range: ${inrPrice} / ${usdPrice} per unit\n\n`;
    });
    
    text += `*SUMMARY DETAILS*:\n`;
    text += `• Total Items: ${this.totalItems()} units\n`;
    text += `• Estimated Value Range:\n`;
    text += `  - INR: ₹${this.totalINRMin().toLocaleString('en-IN')} - ₹${this.totalINRMax().toLocaleString('en-IN')}\n`;
    text += `  - USD (Export): $${this.totalUSDMin().toLocaleString('en-US')} - $${this.totalUSDMax().toLocaleString('en-US')}\n\n`;
    text += `Please share availability, custom embossing lead times, and shipping terms (FOB Mumbai or CIF). Thank you!`;
    
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  }
}
