import {ChangeDetectionStrategy, Component, signal, computed, inject, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormGroup, FormControl, ReactiveFormsModule} from '@angular/forms';
import {Product, PRODUCTS} from '../../data/products';
import {CartService} from '../../services/cart.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-catalog',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen py-12 px-4 bg-brand-cream text-brand-dark">
      <div class="max-w-7xl mx-auto">
        
        <!-- HEADER -->
        <div class="text-center mb-12">
          <span class="text-brand-gold-dark font-mono text-xs uppercase tracking-[0.2em] block mb-2">Interactive Showcase</span>
          <h1 class="font-serif text-3xl md:text-5xl font-semibold tracking-wide text-brand-dark uppercase">HB LEATHERS CATALOGUE</h1>
          <div class="w-16 h-[2px] bg-brand-gold-dark mx-auto mt-4"></div>
          <p class="text-gray-500 text-xs uppercase tracking-widest mt-4">Filter, sort, and select items for customized inquiries.</p>
        </div>

        <!-- SEARCH, FILTERS & SORT PANEL -->
        <div class="bg-brand-beige border border-brand-gold/20 p-6 md:p-8 rounded-xl shadow-sm mb-12" [formGroup]="filterForm">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            
            <!-- Search Bar -->
            <div class="md:col-span-4">
              <label for="search-input" class="block text-xs uppercase tracking-wider font-mono text-gray-500 mb-2">Search Catalog</label>
              <div class="relative">
                <span class="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                <input id="search-input"
                       type="text" 
                       formControlName="search"
                       placeholder="Search name, reference code, material..."
                       class="w-full pl-10 pr-4 py-3 bg-brand-cream border border-brand-gold/20 focus:border-brand-gold focus:outline-none rounded text-sm transition-all placeholder:text-gray-400 text-brand-dark" />
              </div>
            </div>

            <!-- Category Select -->
            <div class="md:col-span-3">
              <label for="category-select" class="block text-xs uppercase tracking-wider font-mono text-gray-500 mb-2">Product Category</label>
              <select id="category-select"
                      formControlName="category"
                      class="w-full px-3 py-3 bg-brand-cream border border-brand-gold/20 focus:border-brand-gold focus:outline-none rounded text-sm transition-all text-brand-dark">
                <option value="all">All Categories</option>
                <option value="weekender">Weekender Duffels</option>
                <option value="women_bags">Women's Bag Collection</option>
                <option value="briefcases">Briefcases & Laptop Bags</option>
                <option value="belts">Premium Leather Belts</option>
                <option value="accessories">Wallets & Small Accessories</option>
              </select>
            </div>

            <!-- Material Select -->
            <div class="md:col-span-3">
              <label for="material-select" class="block text-xs uppercase tracking-wider font-mono text-gray-500 mb-2">Raw Material</label>
              <select id="material-select"
                      formControlName="material"
                      class="w-full px-3 py-3 bg-brand-cream border border-brand-gold/20 focus:border-brand-gold focus:outline-none rounded text-sm transition-all text-brand-dark">
                <option value="all">All Materials</option>
                <option value="Full Grain Leather">Full Grain Leather</option>
                <option value="Genuine Leather">Genuine Leather</option>
                <option value="Premium Cow Leather">Premium Cow Leather</option>
                <option value="Full Grain Veg Tanned Leather">Veg Tanned Leather</option>
              </select>
            </div>

            <!-- Sort By -->
            <div class="md:col-span-2">
              <label for="sort-select" class="block text-xs uppercase tracking-wider font-mono text-gray-500 mb-2">Sort Order</label>
              <select id="sort-select"
                      formControlName="sort"
                      class="w-full px-3 py-3 bg-brand-cream border border-brand-gold/20 focus:border-brand-gold focus:outline-none rounded text-sm transition-all text-brand-dark font-medium">
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="ref">Reference Code</option>
              </select>
            </div>

          </div>

          <!-- Price Range Sub-Filters -->
          <div class="border-t border-brand-gold/10 mt-6 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <!-- Price Slider Indicator -->
            <div class="flex-1 max-w-md">
              <div class="flex justify-between text-xs text-gray-500 font-mono uppercase mb-2">
                <span>Price Limit (Max INR)</span>
                <span class="text-brand-gold-dark font-bold">₹{{ filterForm.get('maxPriceINR')?.value }}</span>
              </div>
              <input type="range" 
                     formControlName="maxPriceINR"
                     min="100" 
                     max="6500" 
                     step="100"
                     class="w-full accent-brand-gold cursor-pointer" />
            </div>

            <!-- Active Filters Counters -->
            <div class="text-xs text-gray-500 font-mono uppercase flex items-center space-x-2">
              <span>Showing:</span>
              <span class="bg-brand-gold/20 text-brand-gold-dark px-2 py-0.5 rounded font-bold">
                {{ filteredProducts().length }} of {{ allProducts.length }} products
              </span>
            </div>
          </div>
        </div>

        <!-- PRODUCTS GRID -->
        @if (filteredProducts().length === 0) {
          <!-- Empty State -->
          <div class="text-center py-20 bg-brand-beige border border-brand-gold/10 rounded-xl max-w-xl mx-auto">
            <span class="material-icons text-5xl text-brand-gold mb-4">search_off</span>
            <h3 class="font-serif text-xl font-bold mb-2 uppercase text-brand-dark">No Products Found</h3>
            <p class="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              We couldn't find any products matching your current combination of filters. Try clearing your search or expanding the price range.
            </p>
            <button (click)="resetFilters()" 
                    class="mt-6 px-4 py-2 bg-brand-gold text-brand-dark text-xs uppercase tracking-widest font-bold font-serif hover:bg-brand-gold-dark hover:text-brand-cream rounded transition-colors">
              Reset Filters
            </button>
          </div>
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            @for (product of filteredProducts(); track product.id) {
              <div class="bg-brand-cream border border-brand-gold/15 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
                
                <!-- Product Header / Photo -->
                <div class="relative overflow-hidden aspect-[4/3] bg-gray-100 cursor-pointer" 
                     (click)="openDetail(product)"
                     (keydown.enter)="openDetail(product)"
                     tabindex="0"
                     role="button"
                     [attr.aria-label]="'View details of ' + product.name">
                  <img [src]="product.image" 
                       [alt]="product.name" 
                       class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115" />
                  
                  <!-- Gradient overlay -->
                  <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <!-- Badge -->
                  @if (product.badge) {
                    <div class="absolute top-3 left-3 bg-brand-dark/90 text-brand-gold font-serif text-[10px] tracking-widest font-bold uppercase px-2.5 py-1 rounded">
                      {{ product.badge }}
                    </div>
                  }
                  
                  <!-- MOQ overlay -->
                  <div class="absolute bottom-3 left-3 bg-brand-gold text-brand-dark font-mono text-[9px] font-extrabold uppercase px-2 py-0.5 rounded shadow">
                    MOQ: {{ product.moq }} pcs
                  </div>
                </div>

                <!-- Product Info Body -->
                <div class="p-5 flex-1 flex flex-col justify-between">
                  <div class="mb-4">
                    <!-- Reference -->
                    <span class="font-mono text-[10px] text-brand-gold-dark tracking-widest uppercase font-semibold block mb-1">
                      Ref: {{ product.reference }}
                    </span>
                    <!-- Name -->
                    <h3 class="font-serif text-sm font-bold tracking-wide uppercase text-brand-dark line-clamp-1 group-hover:text-brand-gold-dark transition-colors cursor-pointer" 
                        (click)="openDetail(product)"
                        (keydown.enter)="openDetail(product)"
                        tabindex="0"
                        role="button">
                      {{ product.name }}
                    </h3>
                    <!-- Material -->
                    <span class="text-[11px] text-gray-500 font-light block mt-1 italic">
                      {{ product.material }}
                    </span>
                  </div>

                  <div>
                    <!-- Pricing range (Domestic / Export) -->
                    <div class="border-t border-brand-gold/10 pt-3 flex items-center justify-between">
                      <div>
                        <span class="block text-[9px] text-gray-400 font-mono uppercase">Domestic</span>
                        <span class="font-serif font-bold text-sm text-brand-dark">
                          ₹ {{ product.priceINRMin }}@if (product.priceINRMax) { - ₹ {{ product.priceINRMax }} }
                        </span>
                      </div>
                      <div class="text-right">
                        <span class="block text-[9px] text-gray-400 font-mono uppercase">Export (USD)</span>
                        <span class="font-serif font-bold text-sm text-brand-gold-dark">
                          $ {{ product.priceUSDMin }}@if (product.priceUSDMax) { - $ {{ product.priceUSDMax }} }
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Footer Action -->
                <div class="p-5 pt-0 border-t border-brand-gold/5 bg-brand-beige/20 flex gap-2">
                  <button (click)="openDetail(product)" 
                          class="flex-1 py-2.5 border border-brand-gold/20 hover:border-brand-gold text-brand-gold-dark hover:bg-brand-gold/5 text-xs font-serif uppercase tracking-widest rounded transition-all duration-300">
                    Details
                  </button>
                  <button (click)="quickAdd(product)" 
                          class="px-4 py-2.5 bg-brand-dark hover:bg-brand-gold text-brand-gold-light hover:text-brand-dark text-xs uppercase tracking-widest rounded transition-all duration-300 flex items-center justify-center">
                    <span class="material-icons text-sm">add_shopping_cart</span>
                  </button>
                </div>

              </div>
            }
          </div>
        }

      </div>
    </div>

    <!-- PRODUCT DETAIL OVERLAY / MODAL -->
    @if (selectedProduct(); as product) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/80 backdrop-blur-md transition-opacity duration-300">
        <!-- Close trigger clicking the background -->
        <button class="absolute inset-0 bg-transparent w-full h-full cursor-pointer border-none" (click)="closeDetail()" aria-label="Close details"></button>

        <!-- Modal Container -->
        <div class="relative bg-brand-cream border border-brand-gold/20 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row z-10 max-h-[90vh] md:max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
          
          <!-- Corner Accents -->
          <div class="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-brand-gold/30 pointer-events-none"></div>
          <div class="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-brand-gold/30 pointer-events-none"></div>
          <div class="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-brand-gold/30 pointer-events-none"></div>
          <div class="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-brand-gold/30 pointer-events-none"></div>

          <!-- Close Button -->
          <button (click)="closeDetail()" 
                  class="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-brand-dark/80 hover:bg-brand-gold text-brand-gold-light hover:text-brand-dark flex items-center justify-center shadow-lg transition-colors cursor-pointer">
            <span class="material-icons text-lg">close</span>
          </button>

          <!-- Image Side -->
          <div class="w-full md:w-1/2 relative bg-brand-dark flex items-center justify-center h-64 md:h-auto min-h-[300px]">
            <img [src]="product.image" [alt]="product.name" class="w-full h-full object-cover" />
            <!-- Brand Badge -->
            <div class="absolute bottom-4 left-4 bg-brand-dark/90 text-brand-gold border border-brand-gold/20 text-[10px] tracking-[0.2em] uppercase font-serif px-3 py-1 rounded">
              HB Leathers • Handcrafted
            </div>
          </div>

          <!-- Content Side -->
          <div class="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between max-h-[60vh] md:max-h-none">
            <div>
              <span class="font-mono text-xs text-brand-gold-dark tracking-widest uppercase font-semibold block mb-2">
                Reference: {{ product.reference }}
              </span>
              
              <h2 class="font-serif text-xl md:text-3xl font-bold tracking-wide uppercase text-brand-dark mb-4">
                {{ product.name }}
              </h2>

              <div class="flex flex-wrap gap-3 mb-6">
                <!-- Material Badge -->
                <span class="px-3 py-1 bg-brand-beige border border-brand-gold/10 text-[11px] font-mono text-brand-gold-dark rounded">
                  {{ product.material }}
                </span>
                <!-- MOQ Badge -->
                <span class="px-3 py-1 bg-brand-dark text-brand-gold text-[11px] font-mono rounded">
                  MOQ: {{ product.moq }} pcs
                </span>
                @if (product.dimensions) {
                  <span class="px-3 py-1 bg-brand-cream border border-gray-200 text-[11px] text-gray-500 font-mono rounded">
                    Dims: {{ product.dimensions }}
                  </span>
                }
              </div>

              <!-- Price Box -->
              <div class="bg-brand-beige border border-brand-gold/10 p-4 rounded-xl mb-6 grid grid-cols-2 gap-4">
                <div>
                  <span class="block text-[10px] text-gray-500 font-mono uppercase tracking-widest">Domestic Price</span>
                  <span class="font-serif text-lg font-extrabold text-brand-dark">
                    ₹ {{ product.priceINRMin }}@if (product.priceINRMax) { - ₹ {{ product.priceINRMax }} }
                  </span>
                </div>
                <div class="border-l border-brand-gold/10 pl-4">
                  <span class="block text-[10px] text-gray-500 font-mono uppercase tracking-widest">Export Price (USD)</span>
                  <span class="font-serif text-lg font-extrabold text-brand-gold-dark">
                    $ {{ product.priceUSDMin }}@if (product.priceUSDMax) { - $ {{ product.priceUSDMax }} }
                  </span>
                </div>
              </div>

              <p class="text-xs text-gray-600 font-light leading-relaxed mb-6">
                {{ product.description }}
              </p>

              <!-- Color Selection (If available) -->
              @if (product.colors && product.colors.length > 0) {
                <div class="mb-6">
                  <span class="block text-xs uppercase tracking-wider font-mono text-gray-500 mb-2">Select Custom Color</span>
                  <div class="flex flex-wrap gap-2">
                    @for (color of product.colors; track color) {
                      <button (click)="selectColor(color)"
                              [class.border-brand-gold]="selectedColor() === color"
                              [class.bg-brand-beige]="selectedColor() !== color"
                              class="px-3 py-1.5 border border-brand-gold/20 text-xs font-serif rounded uppercase tracking-wider hover:border-brand-gold text-brand-dark transition-colors flex items-center space-x-1.5">
                        <span class="w-2.5 h-2.5 rounded-full inline-block border border-black/10" 
                              [ngStyle]="{'background-color': getColorHex(color)}"></span>
                        <span>{{ color }}</span>
                      </button>
                    }
                  </div>
                </div>
              }
            </div>

            <!-- Quantity & Add Button -->
            <div class="border-t border-brand-gold/15 pt-6 mt-6 flex flex-col sm:flex-row items-center gap-4">
              <div class="flex items-center border border-brand-gold/25 rounded bg-brand-cream">
                <button (click)="decrementQty()" 
                        class="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-brand-dark hover:bg-brand-gold/10 transition-colors">
                  <span class="material-icons text-sm">remove</span>
                </button>
                <span class="w-12 text-center font-mono text-sm font-bold text-brand-dark select-none">
                  {{ qty() }}
                </span>
                <button (click)="incrementQty()" 
                        class="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-brand-dark hover:bg-brand-gold/10 transition-colors">
                  <span class="material-icons text-sm">add</span>
                </button>
              </div>

              <button (click)="addToCart(product)"
                      class="w-full py-3 bg-brand-dark hover:bg-brand-gold text-brand-gold-light hover:text-brand-dark font-serif text-xs uppercase tracking-widest font-semibold rounded shadow transition-all duration-300 flex items-center justify-center space-x-2">
                <span class="material-icons text-sm">shopping_cart</span>
                <span>Add To Cart / Request Quote</span>
              </button>
            </div>

            <!-- MOQ warning in overlay -->
            @if (qty() < product.moq) {
              <div class="mt-3 flex items-center space-x-1.5 text-[11px] text-amber-600 bg-amber-50 border border-amber-200/50 px-3 py-1.5 rounded">
                <span class="material-icons text-xs">warning</span>
                <span>Note: Suggested minimum export MOQ is {{ product.moq }} units.</span>
              </div>
            }

          </div>
        </div>
      </div>
    }
  `,
  styles: []
})
export class CatalogComponent implements OnInit {
  private cartService = inject(CartService);

  allProducts: Product[] = PRODUCTS;

  // Standalone Writable signals for state representation
  searchQuery = signal('');
  categoryFilter = signal('all');
  materialFilter = signal('all');
  maxPriceFilter = signal(6500);
  sortOrder = signal('name-asc');

  // Modal State
  selectedProduct = signal<Product | null>(null);
  qty = signal<number>(1);
  selectedColor = signal<string>('');

  // Reactive Filters Form
  filterForm = new FormGroup({
    search: new FormControl(''),
    category: new FormControl('all'),
    material: new FormControl('all'),
    maxPriceINR: new FormControl<number>(6500),
    sort: new FormControl('name-asc')
  });

  ngOnInit() {
    // Bind form changes directly to signals
    this.filterForm.valueChanges.subscribe(val => {
      this.searchQuery.set(val.search || '');
      this.categoryFilter.set(val.category || 'all');
      this.materialFilter.set(val.material || 'all');
      this.maxPriceFilter.set(val.maxPriceINR || 6500);
      this.sortOrder.set(val.sort || 'name-asc');
    });
  }

  // Pure computed signal resolving matching records
  filteredProducts = computed(() => {
    let products = [...this.allProducts];
    const search = this.searchQuery().toLowerCase().trim();
    const cat = this.categoryFilter();
    const mat = this.materialFilter();
    const maxPrice = this.maxPriceFilter();
    const sort = this.sortOrder();

    // 1. Text Search
    if (search) {
      products = products.filter(p => 
        p.name.toLowerCase().includes(search) ||
        p.reference.toLowerCase().includes(search) ||
        p.material.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
      );
    }

    // 2. Category Filter
    if (cat !== 'all') {
      products = products.filter(p => p.category === cat);
    }

    // 3. Material Filter
    if (mat !== 'all') {
      products = products.filter(p => p.material.includes(mat));
    }

    // 4. Max Price Filter
    products = products.filter(p => p.priceINRMin <= maxPrice);

    // 5. Sorting
    if (sort === 'name-asc') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'name-desc') {
      products.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === 'price-asc') {
      products.sort((a, b) => a.priceINRMin - b.priceINRMin);
    } else if (sort === 'price-desc') {
      products.sort((a, b) => b.priceINRMin - a.priceINRMin);
    } else if (sort === 'ref') {
      products.sort((a, b) => a.reference.localeCompare(b.reference));
    }

    return products;
  });

  resetFilters() {
    this.filterForm.reset({
      search: '',
      category: 'all',
      material: 'all',
      maxPriceINR: 6500,
      sort: 'name-asc'
    });
  }

  // Open Product Details Modal
  openDetail(product: Product) {
    this.selectedProduct.set(product);
    this.qty.set(product.moq); // Start with MOQ as standard for B2B
    this.selectedColor.set(product.colors && product.colors.length > 0 ? product.colors[0] : '');
  }

  closeDetail() {
    this.selectedProduct.set(null);
  }

  incrementQty() {
    this.qty.update(q => q + 1);
  }

  decrementQty() {
    this.qty.update(q => (q > 1 ? q - 1 : 1));
  }

  selectColor(color: string) {
    this.selectedColor.set(color);
  }

  // Quick direct add from list view
  quickAdd(product: Product) {
    this.cartService.addToCart(product, product.moq);
    // Subtle alert/toast indicator can be logged or shown in cart icon
  }

  // Modal deep add
  addToCart(product: Product) {
    this.cartService.addToCart(product, this.qty(), this.selectedColor() || undefined);
    this.closeDetail();
  }

  // Map color names to Hex colors for swatches
  getColorHex(color: string): string {
    const c = color.toLowerCase();
    if (c.includes('tan') || c.includes('caramel') || c.includes('honey')) return '#b8860b';
    if (c.includes('black') || c.includes('obsidian') || c.includes('sable')) return '#121212';
    if (c.includes('brown') || c.includes('oak') || c.includes('mahogany') || c.includes('bourbon') || c.includes('chestnut') || c.includes('sienna')) return '#5c4033';
    if (c.includes('pink') || c.includes('blush')) return '#ffb6c1';
    if (c.includes('violet') || c.includes('purple')) return '#4b0082';
    if (c.includes('red') || c.includes('wine') || c.includes('burgundy') || c.includes('merlot')) return '#800020';
    if (c.includes('green') || c.includes('olive') || c.includes('emerald')) return '#556b2f';
    if (c.includes('blue') || c.includes('navy') || c.includes('indigo') || c.includes('slate') || c.includes('sapphire')) return '#1e3f66';
    if (c.includes('grey') || c.includes('ash') || c.includes('charcoal')) return '#708090';
    if (c.includes('white') || c.includes('ivory')) return '#faf0e6';
    return '#c5a880'; // fallback brand gold
  }
}
