import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  template: `
    <!-- HERO SECTION -->
    <section class="relative bg-brand-dark min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-brand-gold/20 py-20 px-4">
      <!-- Background Abstract Pattern or Leather texture representation -->
      <div class="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay bg-cover bg-center" 
           style="background-image: url('/images/products/photo-1517142089942-ba376ce32a2e.jpg')"></div>
      
      <!-- Ambient Golden Radial Glow -->
      <div class="absolute w-[500px] h-[500px] rounded-full bg-brand-gold/5 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <!-- Hero Frame -->
      <div class="relative w-full max-w-5xl mx-auto border border-brand-gold/20 p-8 md:p-16 text-center bg-brand-dark/40 backdrop-blur-sm rounded-lg shadow-2xl">
        <!-- Corner Accents -->
        <div class="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-brand-gold/40"></div>
        <div class="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-brand-gold/40"></div>
        <div class="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-brand-gold/40"></div>
        <div class="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-brand-gold/40"></div>

        <!-- Elegant Large Monogram Icon from official brandbook -->
        <div class="flex justify-center mb-6">
          <div class="relative p-1 rounded-full bg-gradient-to-b from-brand-gold/20 to-transparent">
            <svg class="w-24 h-24 drop-shadow-[0_4px_12px_rgba(218,165,32,0.3)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="gold-grad-hero" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#F59E0B" />
                  <stop offset="30%" stop-color="#FBBF24" />
                  <stop offset="70%" stop-color="#D97706" />
                  <stop offset="100%" stop-color="#FBBF24" />
                </linearGradient>
                <linearGradient id="gold-grad-light-hero" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#FDE68A" />
                  <stop offset="50%" stop-color="#FBBF24" />
                  <stop offset="100%" stop-color="#F59E0B" />
                </linearGradient>
              </defs>
              <!-- Outer Gold Rings -->
              <circle cx="50" cy="50" r="46" fill="#131315" stroke="url(#gold-grad-hero)" stroke-width="2" />
              <circle cx="50" cy="50" r="41" fill="none" stroke="url(#gold-grad-hero)" stroke-width="0.75" stroke-dasharray="3, 3" />
              
              <!-- Intertwined HB letters -->
              <!-- 'H' structure -->
              <path d="M 33,28 L 33,72 M 47,28 L 47,72 M 33,50 L 47,50" stroke="url(#gold-grad-light-hero)" stroke-width="4" stroke-linecap="round" />
              <!-- 'H' Serifs -->
              <path d="M 30,28 L 36,28 M 30,72 L 36,72 M 44,28 L 50,28 M 44,72 L 50,72" stroke="url(#gold-grad-light-hero)" stroke-width="2" stroke-linecap="round" />

              <!-- 'B' structure intertwined with H's right stem (x=47) -->
              <path d="M 47,28 Q 67,28 67,48 Q 47,48 47,48 Q 70,48 70,72 Q 47,72 47,72" stroke="url(#gold-grad-light-hero)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
              <!-- 'B' Serifs -->
              <path d="M 44,28 L 50,28 M 44,72 L 50,72" stroke="url(#gold-grad-light-hero)" stroke-width="2" stroke-linecap="round" />

              <!-- Central Flower motif at intersection (cx=47, cy=50) -->
              <g transform="translate(47, 50)">
                <!-- Small backing circle -->
                <circle cx="0" cy="0" r="5" fill="#131315" />
                <!-- 4 Petals -->
                <path d="M 0,-8 L 4,0 L 0,8 L -4,0 Z" fill="url(#gold-grad-hero)" />
                <path d="M -8,0 L 0,4 L 8,0 L 0,-4 Z" fill="url(#gold-grad-hero)" />
                <!-- Inner central dot -->
                <circle cx="0" cy="0" r="1.5" fill="#FFFFFF" />
              </g>
            </svg>
          </div>
        </div>

        <div class="mb-4">
          <span class="font-serif tracking-[0.4em] text-brand-gold text-xs uppercase block mb-2">Premium Leather Goods</span>
          <div class="w-12 h-[1px] bg-brand-gold mx-auto my-3"></div>
        </div>

        <h1 class="font-serif text-5xl md:text-7xl lg:text-8xl tracking-widest text-brand-gold-light font-bold mb-6 gold-glow">
          HB LEATHERS
        </h1>

        <p class="font-sans text-sm md:text-base text-gray-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed uppercase tracking-wider">
          Crafted with Passion • Designed for You • Exported to the World
        </p>

        <!-- Brand Pillars -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12 border-t border-b border-white/5 py-8 text-gray-400">
          <div class="flex items-center justify-center space-x-3">
            <span class="material-icons text-brand-gold text-xl">verified_user</span>
            <span class="font-serif tracking-widest text-xs uppercase text-brand-cream">Premium Quality</span>
          </div>
          <div class="flex items-center justify-center space-x-3">
            <span class="material-icons text-brand-gold text-xl">architecture</span>
            <span class="font-serif tracking-widest text-xs uppercase text-brand-cream">Fine Craftsmanship</span>
          </div>
          <div class="flex items-center justify-center space-x-3">
            <span class="material-icons text-brand-gold text-xl">public</span>
            <span class="font-serif tracking-widest text-xs uppercase text-brand-cream">Made for the World</span>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a routerLink="/catalog" 
             class="w-full sm:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold-dark text-brand-dark hover:text-brand-cream font-serif text-sm tracking-widest uppercase transition-all duration-300 shadow-lg rounded font-semibold flex items-center justify-center space-x-2">
            <span>Explore Collection</span>
            <span class="material-icons text-sm">trending_flat</span>
          </a>
          <a href="#about" 
             class="w-full sm:w-auto px-8 py-4 border border-brand-gold/40 hover:border-brand-gold text-brand-gold-light hover:bg-white/5 font-serif text-sm tracking-widest uppercase transition-all duration-300 rounded flex items-center justify-center space-x-2">
            <span>Our Heritage</span>
          </a>
        </div>
      </div>
    </section>

    <!-- KEY HIGHLIGHTS / BENTO GRID -->
    <section id="about" class="py-24 px-4 bg-brand-cream text-brand-dark">
      <div class="max-w-6xl mx-auto">
        
        <div class="text-center mb-16">
          <span class="text-brand-gold-dark font-mono text-xs uppercase tracking-[0.2em] block mb-2">Artisanal Excellence</span>
          <h2 class="font-serif text-3xl md:text-5xl font-semibold text-brand-dark tracking-wide">THE ART OF LEATHER CRAFT</h2>
          <div class="w-16 h-[2px] bg-brand-gold-dark mx-auto mt-4"></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <!-- Story Card -->
          <div class="lg:col-span-7 bg-brand-beige border border-brand-gold/10 p-8 md:p-12 rounded-xl flex flex-col justify-between shadow-sm">
            <div>
              <span class="text-brand-gold-dark font-mono text-xs uppercase tracking-widest block mb-4">Our Origin</span>
              <h3 class="font-serif text-2xl md:text-3xl text-brand-dark mb-6 tracking-wide">Handcrafted in Kanpur, the Leather Capital</h3>
              <p class="text-gray-600 font-light leading-relaxed mb-6">
                HB Leathers was founded on a singular commitment to preserve authentic leather craftsmanship. Situated in Kanpur, Uttar Pradesh, India, we tap into a rich generational pool of master artisans. Every cut, stitch, and burnished edge is completed by hand using techniques refined over centuries.
              </p>
              <p class="text-gray-600 font-light leading-relaxed mb-6">
                We source only the finest full-grain cow leather and vegetable-tanned hides. Our products are engineered not only for timeless visual beauty, but also to develop a magnificent natural patina, writing your personal life journeys onto the leather.
              </p>
            </div>
            
            <div class="flex flex-wrap gap-4 pt-6 border-t border-brand-gold/10 text-brand-gold-dark font-serif text-xs uppercase tracking-widest">
              <span>✓ 100% Genuine</span>
              <span>✓ Vegetable Tanned</span>
              <span>✓ Hand-Finished Wax</span>
            </div>
          </div>

          <!-- Featured Image Card -->
          <div class="lg:col-span-5 relative min-h-[350px] bg-cover bg-center rounded-xl shadow-md border border-brand-gold/10 overflow-hidden group"
               style="background-image: url('/images/products/photo-1547949003-9792a18a2601.jpg')">
            <div class="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent transition-opacity duration-500 group-hover:opacity-90"></div>
            <div class="absolute bottom-8 left-8 right-8 text-brand-cream">
              <span class="font-serif text-xs uppercase tracking-widest text-brand-gold">Craftsman Focus</span>
              <h4 class="font-serif text-xl font-medium tracking-wide mt-1">Weekender Duffels</h4>
              <p class="text-xs text-gray-300 font-light mt-2 line-clamp-2">At HB Leathers, weekender bags are crafted with dual-reinforced load points and premium solid metal accessories.</p>
              <a routerLink="/catalog" class="inline-flex items-center space-x-1 text-xs text-brand-gold-light mt-4 hover:text-brand-gold transition-colors font-mono uppercase tracking-widest">
                <span>View Collection</span>
                <span class="material-icons text-xs">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- EXPLORE COLLECTIONS SECTION -->
    <section class="py-20 px-4 bg-brand-beige text-brand-dark border-t border-b border-brand-gold/10">
      <div class="max-w-6xl mx-auto">
        
        <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <span class="text-brand-gold-dark font-mono text-xs uppercase tracking-[0.2em] block mb-2">Curated Catalogue</span>
            <h2 class="font-serif text-3xl md:text-4xl font-semibold text-brand-dark tracking-wide uppercase">Featured Collections</h2>
          </div>
          <a routerLink="/catalog" class="group inline-flex items-center space-x-2 text-brand-gold-dark hover:text-brand-gold font-serif text-sm uppercase tracking-widest mt-4 md:mt-0 transition-colors">
            <span>View All Products</span>
            <span class="material-icons text-sm transition-transform group-hover:translate-x-1">trending_flat</span>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- weekender bags category -->
          <div class="bg-brand-cream rounded-xl overflow-hidden shadow-sm border border-brand-gold/10 group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div class="h-64 overflow-hidden relative">
              <img src="/images/products/photo-1547949003-9792a18a2601.jpg" 
                   alt="Weekender Bags" 
                   class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div class="absolute top-4 right-4 bg-brand-dark/70 text-brand-gold text-xs uppercase tracking-widest px-3 py-1 rounded">MOQ: 50</div>
            </div>
            <div class="p-6">
              <h3 class="font-serif text-lg font-bold text-brand-dark tracking-wider uppercase mb-2">Weekender Duffels</h3>
              <p class="text-gray-500 text-xs font-light leading-relaxed mb-6">
                Premium, high-capacity travel companions, duffels, and leather-canvas hybrid bags built to withstand the rigors of heavy travel.
              </p>
              <a routerLink="/catalog" class="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-brand-gold-dark hover:text-brand-gold font-semibold">
                <span>View 9 Models</span>
                <span class="material-icons text-xs">arrow_forward</span>
              </a>
            </div>
          </div>

          <!-- women's bags category -->
          <div class="bg-brand-cream rounded-xl overflow-hidden shadow-sm border border-brand-gold/10 group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div class="h-64 overflow-hidden relative">
              <img src="/images/products/photo-1584917865442-de89df76afd3.jpg" 
                   alt="Women Bags" 
                   class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div class="absolute top-4 right-4 bg-brand-dark/70 text-brand-gold text-xs uppercase tracking-widest px-3 py-1 rounded">MOQ: 50</div>
            </div>
            <div class="p-6">
              <h3 class="font-serif text-lg font-bold text-brand-dark tracking-wider uppercase mb-2">Women Bags</h3>
              <p class="text-gray-500 text-xs font-light leading-relaxed mb-6">
                Elegant totes, structured handbags, quilted metal-chain best sellers, and fanny/chest slings designed for everyday grace.
              </p>
              <a routerLink="/catalog" class="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-brand-gold-dark hover:text-brand-gold font-semibold">
                <span>View 13 Models</span>
                <span class="material-icons text-xs">arrow_forward</span>
              </a>
            </div>
          </div>

          <!-- premium belts category -->
          <div class="bg-brand-cream rounded-xl overflow-hidden shadow-sm border border-brand-gold/10 group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div class="h-64 overflow-hidden relative">
              <img src="/images/products/photo-1614162692292-7ac56d7f7f1e.jpg" 
                   alt="Premium Belts" 
                   class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div class="absolute top-4 right-4 bg-brand-dark/70 text-brand-gold text-xs uppercase tracking-widest px-3 py-1 rounded">MOQ: 100</div>
            </div>
            <div class="p-6">
              <h3 class="font-serif text-lg font-bold text-brand-dark tracking-wider uppercase mb-2">Premium Belts</h3>
              <p class="text-gray-500 text-xs font-light leading-relaxed mb-6">
                Reversible men's executive belts, studded women's veg-tanned fashion waist belts, and polo-stitch design casual bands.
              </p>
              <a routerLink="/catalog" class="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-brand-gold-dark hover:text-brand-gold font-semibold">
                <span>View 14 Models</span>
                <span class="material-icons text-xs">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- B2B COMMERCIAL TERMS (Page 1 Export Quotation Reference) -->
    <section class="py-24 px-4 bg-brand-dark text-brand-cream relative overflow-hidden">
      <!-- Golden Ambient Light -->
      <div class="absolute w-[400px] h-[400px] rounded-full bg-brand-gold/5 blur-[100px] -bottom-50 -right-50 pointer-events-none"></div>

      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <span class="text-brand-gold font-mono text-xs uppercase tracking-[0.2em] block mb-2">Global Export Quotation Summary</span>
          <h2 class="font-serif text-3xl md:text-5xl font-semibold tracking-wide text-brand-gold-light uppercase">B2B Commercial Terms</h2>
          <div class="w-16 h-[2px] bg-brand-gold mx-auto mt-4"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <!-- Shipping / Port -->
          <div class="p-6 border border-white/5 bg-brand-charcoal/40 rounded-xl hover:border-brand-gold/30 transition-all duration-300">
            <div class="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6">
              <span class="material-icons text-2xl">local_shipping</span>
            </div>
            <h3 class="font-serif text-lg text-brand-gold-light mb-3 tracking-wide">FOB / CIF Shipping</h3>
            <p class="text-gray-400 text-xs font-light leading-relaxed">
              We operate under standard FOB Mumbai / CIF terms, customized according to our buyers' unique regional logistics specifications.
            </p>
            <div class="mt-4 text-[10px] font-mono uppercase text-brand-gold tracking-widest">Port of Loading: Mumbai / ICD Kanpur</div>
          </div>

          <!-- Customization / OEM -->
          <div class="p-6 border border-white/5 bg-brand-charcoal/40 rounded-xl hover:border-brand-gold/30 transition-all duration-300">
            <div class="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6">
              <span class="material-icons text-2xl">palette</span>
            </div>
            <h3 class="font-serif text-lg text-brand-gold-light mb-3 tracking-wide">OEM & Custom Brand</h3>
            <p class="text-gray-400 text-xs font-light leading-relaxed">
              We provide comprehensive private label, OEM manufacture, custom logo embossing/debossing, custom packaging, and custom brand colors.
            </p>
            <div class="mt-4 text-[10px] font-mono uppercase text-brand-gold tracking-widest">Tailored packaging / Barcoding</div>
          </div>

          <!-- Order MOQ -->
          <div class="p-6 border border-white/5 bg-brand-charcoal/40 rounded-xl hover:border-brand-gold/30 transition-all duration-300">
            <div class="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6">
              <span class="material-icons text-2xl">shopping_bag</span>
            </div>
            <h3 class="font-serif text-lg text-brand-gold-light mb-3 tracking-wide">Accessible MOQs</h3>
            <p class="text-gray-400 text-xs font-light leading-relaxed">
              Our standard MOQ is set supportively: only 50 pcs for premium weekender/women bags, and 100 pcs for casual/reversible belts.
            </p>
            <div class="mt-4 text-[10px] font-mono uppercase text-brand-gold tracking-widest">Low wholesale entry points</div>
          </div>

          <!-- Origin & Packing -->
          <div class="p-6 border border-white/5 bg-brand-charcoal/40 rounded-xl hover:border-brand-gold/30 transition-all duration-300">
            <div class="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6">
              <span class="material-icons text-2xl">inventory</span>
            </div>
            <h3 class="font-serif text-lg text-brand-gold-light mb-3 tracking-wide">Standard Export Packing</h3>
            <p class="text-gray-400 text-xs font-light leading-relaxed">
              Every item is wrapped, boxed, and packed in heavy-duty shipping-grade master cases. Origin Certificate provided.
            </p>
            <div class="mt-4 text-[10px] font-mono uppercase text-brand-gold tracking-widest">Proudly Made In India (Kanpur)</div>
          </div>

        </div>

        <div class="mt-16 bg-brand-charcoal/50 border border-brand-gold/20 p-8 rounded-xl text-center max-w-3xl mx-auto">
          <p class="font-serif italic text-brand-gold-light text-sm md:text-base leading-relaxed mb-6">
            "We appreciate your interest in HB Leathers and look forward to establishing a long-term and mutually beneficial business relationship. For any further information or product customization, please feel free to contact us."
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://wa.me/919580303373" target="_blank"
               class="px-6 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-serif uppercase tracking-widest font-semibold rounded flex items-center space-x-2 transition-colors">
              <span class="material-icons text-sm">chat</span>
              <span>Inquire over WhatsApp</span>
            </a>
            <a routerLink="/catalog" 
               class="px-6 py-3 bg-brand-gold hover:bg-brand-gold-dark text-brand-dark hover:text-brand-cream text-xs font-serif uppercase tracking-widest font-semibold rounded flex items-center space-x-2 transition-all">
              <span>View Product Catalog</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  `,
  styles: []
})
export class HomeComponent {}
