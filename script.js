/*
  ============================================================
  ALBERTO WATCH COMPANY – LUXURY WATCH WEBSITE
  File: script.js
  Purpose: All JavaScript behaviour for the website.
  
  IMPORTANT NOTE FOR BEGINNERS:
  JavaScript runs AFTER the HTML is loaded (because the <script> tag
  is at the BOTTOM of index.html). This means JS can safely
  find and interact with every HTML element on the page.

  TABLE OF CONTENTS
  -----------------
  1.  PRODUCT DATA          – Array of all 14 watches
  2.  TECHNOLOGY DATA       – Array of watch technology descriptions
  3.  GALLERY DATA          – Array of gallery image URLs
  4.  RENDER PRODUCTS       – Creates product cards in the grid
  5.  RENDER PRICE LIST     – Creates rows in the price table
  6.  RENDER TECHNOLOGY     – Creates technology cards
  7.  RENDER GALLERY        – Creates gallery image items
  8.  PRODUCT FILTERING     – Shows/hides cards by category
  9.  PRODUCT MODAL         – Opens/closes the product popup
  10. GALLERY LIGHTBOX      – Opens/closes the gallery lightbox
  11. NAVIGATION            – Active link highlighting + smooth scrolling
  12. HAMBURGER MENU        – Mobile menu open/close toggle
  13. VISITOR COUNTER       – localStorage-based visit count
  14. DATE, TIME & TICKER   – Live clock + scrolling ticker bar
  15. GEOLOCATION           – User location for the ticker
  16. CONTACT FORM          – Validation + success message
  17. SITEMAP FILTER LINKS  – Sitemap links that also filter products
  18. INITIALISATION        – Runs all setup functions when page loads
  ============================================================
*/


/* ============================================================
   1. PRODUCT DATA
   
   This is a JavaScript ARRAY (a list) of OBJECTS (groups of properties).
   Each object represents one watch.
   
   HOW TO EDIT WATCHES:
   - To change a price, update the "price" field: e.g., price: "$4,999"
   - To change an image, update the "image" field with a new URL
   - To add a new watch, copy one block { ... } and paste it inside the array
   - To change a category, update "category" to match one of:
     "vintage", "luxury", "smart", "classic", "sports"
   
   Image source: Unsplash (free, high-quality, no attribution required for website use)
   ============================================================ */

const products = [
  {
    id: 1,
    name: "Royal Perpetual Chronograph",
    brand: "Rolex",
    category: "luxury",
    price: "$12,500",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=500&q=80",
    description: "The pinnacle of Swiss horological mastery. Features a self-winding perpetual movement with a date display, crafted in 18k yellow gold with a fluted bezel.",
    specs: {
      "Case Material": "18k Yellow Gold",
      "Case Diameter": "41 mm",
      "Movement": "Automatic (Cal. 3235)",
      "Water Resistance": "100 m",
      "Crystal": "Sapphire",
      "Strap": "Oyster Bracelet",
      "Functions": "Hours, Minutes, Seconds, Date",
      "Warranty": "5 Years"
    }
  },
  {
    id: 2,
    name: "Lexington Steel Chrono",
    brand: "Michael Kors",
    category: "classic",
    price: "$350",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80",
    description: "Bold, polished, and utterly modern. The Lexington features a stainless-steel bracelet and three-eye chronograph dial that makes a commanding statement.",
    specs: {
      "Case Material": "Stainless Steel",
      "Case Diameter": "45 mm",
      "Movement": "Quartz Chronograph",
      "Water Resistance": "50 m",
      "Crystal": "Mineral",
      "Strap": "Steel Bracelet",
      "Functions": "Hours, Minutes, Seconds, Chrono",
      "Warranty": "2 Years"
    }
  },
  {
    id: 3,
    name: "Eco-Drive Promaster",
    brand: "Citizen",
    category: "sports",
    price: "$495",
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=500&q=80",
    description: "Powered entirely by light, never needing a battery change. The Promaster Diver is built for extreme conditions with 200m water resistance and a unidirectional bezel.",
    specs: {
      "Case Material": "Super Titanium™",
      "Case Diameter": "44 mm",
      "Movement": "Eco-Drive Solar",
      "Water Resistance": "200 m",
      "Crystal": "Sapphire",
      "Strap": "Silicone / Titanium",
      "Functions": "Hours, Minutes, Seconds, Date",
      "Warranty": "5 Years"
    }
  },
  {
    id: 4,
    name: "Curv Automatic",
    brand: "Bulova",
    category: "classic",
    price: "$695",
    image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500&q=80",
    description: "World's first curved automatic movement. The Curv hugs your wrist with a sweeping case that eliminates the gap between watch and arm for unparalleled comfort.",
    specs: {
      "Case Material": "Stainless Steel",
      "Case Diameter": "44 mm",
      "Movement": "Automatic (Bulova 262)",
      "Water Resistance": "30 m",
      "Crystal": "Curved Mineral",
      "Strap": "Leather / Rubber",
      "Functions": "Hours, Minutes, Seconds",
      "Warranty": "3 Years"
    }
  },
  {
    id: 5,
    name: "Heritage 1887 Tourbillon",
    brand: "Alberto Exclusive",
    category: "vintage",
    price: "$8,200",
    image: "https://images.unsplash.com/photo-1619134778706-7015533a6150?w=500&q=80",
    description: "A tribute to master watchmakers of the 19th century. The open-dial tourbillon exposes the spinning escapement cage — watchmaking's most captivating complication.",
    specs: {
      "Case Material": "Rose Gold PVD Steel",
      "Case Diameter": "42 mm",
      "Movement": "Manual Tourbillon",
      "Water Resistance": "30 m",
      "Crystal": "Sapphire (front & back)",
      "Strap": "Alligator Leather",
      "Functions": "Hours, Minutes, Tourbillon",
      "Warranty": "2 Years"
    }
  },
  {
    id: 6,
    name: "Series 9 Ultra Watch",
    brand: "Alberto SmartLine",
    category: "smart",
    price: "$429",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80",
    description: "The most advanced smartwatch in our collection. Features a stunning always-on LTPO display, ECG monitoring, GPS, 36-hour battery, and over 100 workout modes.",
    specs: {
      "Case Material": "Aluminium / Titanium",
      "Case Size": "45 mm",
      "Movement": "Smart (Processor)",
      "Water Resistance": "50 m (IP68)",
      "Display": "Always-On Retina LTPO",
      "Battery": "Up to 36 hours",
      "Functions": "Health, Fitness, Notifications, GPS",
      "Warranty": "1 Year"
    }
  },
  {
    id: 7,
    name: "Submariner Black",
    brand: "Alberto Marine",
    category: "sports",
    price: "$3,100",
    image: "https://images.unsplash.com/photo-1601598851547-4302969d0614?w=500&q=80",
    description: "Engineered for the deep. A professional dive watch with 300m water resistance, a unidirectional ceramic bezel, and a glowing chromalight display for underwater visibility.",
    specs: {
      "Case Material": "904L Oystersteel",
      "Case Diameter": "41 mm",
      "Movement": "Automatic (Cal. 3230)",
      "Water Resistance": "300 m",
      "Crystal": "Sapphire",
      "Strap": "Oyster Bracelet",
      "Functions": "Hours, Minutes, Seconds, Date",
      "Warranty": "5 Years"
    }
  },
  {
    id: 8,
    name: "Art Deco Silver",
    brand: "Alberto Heritage",
    category: "vintage",
    price: "$1,850",
    image: "https://images.unsplash.com/photo-1594576722512-582bcd4c9b1b?w=500&q=80",
    description: "Inspired by the golden age of the 1920s. This slim rectangular case with guilloché dial and hand-stitched leather strap is an heirloom for the modern era.",
    specs: {
      "Case Material": "Sterling Silver",
      "Case Size": "30 × 42 mm",
      "Movement": "Swiss Quartz",
      "Water Resistance": "30 m",
      "Crystal": "Sapphire",
      "Strap": "Hand-Stitched Calfskin",
      "Functions": "Hours, Minutes",
      "Warranty": "2 Years"
    }
  },
  {
    id: 9,
    name: "FitPulse Active Pro",
    brand: "Alberto SmartLine",
    category: "smart",
    price: "$249",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80",
    description: "Your perfect fitness companion. Tracks heart rate, SpO2, sleep quality, steps, and calories with a crisp AMOLED display and 7-day battery life.",
    specs: {
      "Case Material": "Polycarbonate",
      "Case Size": "44 mm",
      "Movement": "Smart (Processor)",
      "Water Resistance": "50 m",
      "Display": "AMOLED Colour",
      "Battery": "Up to 7 days",
      "Functions": "Health, Fitness, Sleep, GPS",
      "Warranty": "1 Year"
    }
  },
  {
    id: 10,
    name: "Pilot Chronograph GMT",
    brand: "Alberto Aviation",
    category: "sports",
    price: "$2,200",
    image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=500&q=80",
    description: "Designed for pilots who need precision at altitude. Features a GMT second time zone, flyback chronograph, and anti-magnetic movement in an aviation-grade titanium case.",
    specs: {
      "Case Material": "Grade 2 Titanium",
      "Case Diameter": "44 mm",
      "Movement": "Automatic Flyback Chrono",
      "Water Resistance": "100 m",
      "Crystal": "Sapphire",
      "Strap": "Cordura Textile",
      "Functions": "Hours, Minutes, Seconds, GMT, Chrono",
      "Warranty": "3 Years"
    }
  },
  {
    id: 11,
    name: "Moonphase Gold",
    brand: "Alberto Prestige",
    category: "luxury",
    price: "$5,400",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80",
    description: "Romance the night sky on your wrist. The Moonphase Gold presents a celestial complication beneath a stunning hand-engraved solid gold dial with diamond indices.",
    specs: {
      "Case Material": "18k Yellow Gold",
      "Case Diameter": "40 mm",
      "Movement": "Swiss Automatic",
      "Water Resistance": "30 m",
      "Crystal": "Domed Sapphire",
      "Strap": "Louisiana Alligator",
      "Functions": "Hours, Minutes, Seconds, Moon Phase, Date",
      "Warranty": "5 Years"
    }
  },
  {
    id: 12,
    name: "Classic Dress Silver",
    brand: "Alberto Heritage",
    category: "classic",
    price: "$780",
    image: "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=500&q=80",
    description: "Understated perfection for every formal occasion. A slender 7mm case in polished steel carries a sunray-brushed silver dial with applied baton indices.",
    specs: {
      "Case Material": "Polished Stainless Steel",
      "Case Diameter": "38 mm",
      "Movement": "Swiss Quartz",
      "Water Resistance": "30 m",
      "Crystal": "Sapphire",
      "Strap": "Italian Calfskin",
      "Functions": "Hours, Minutes, Seconds, Date",
      "Warranty": "2 Years"
    }
  },
  {
    id: 13,
    name: "Pocket Watch Revival",
    brand: "Alberto Heritage",
    category: "vintage",
    price: "$1,250",
    image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=500&q=80",
    description: "A beloved classic reimagined as a wristwatch. The open-face skeleton dial pays homage to Victorian pocket watches with manually-wound movement and chain-link bracelet.",
    specs: {
      "Case Material": "Antique Gold Plate",
      "Case Diameter": "40 mm",
      "Movement": "Manual Wind Skeleton",
      "Water Resistance": "None (display piece)",
      "Crystal": "Mineral Glass",
      "Strap": "Antique Leather",
      "Functions": "Hours, Minutes",
      "Warranty": "1 Year"
    }
  },
  {
    id: 14,
    name: "Speedmaster Racing",
    brand: "Alberto Sport",
    category: "sports",
    price: "$1,480",
    image: "https://images.unsplash.com/photo-1615655406736-b37887a35764?w=500&q=80",
    description: "Born on the racetrack. Features a tachymeter bezel for calculating speed, a rally-stitched rubber strap, and a triple-counter chronograph movement accurate to 1/8th of a second.",
    specs: {
      "Case Material": "Black PVD Stainless Steel",
      "Case Diameter": "42 mm",
      "Movement": "Automatic Chronograph",
      "Water Resistance": "100 m",
      "Crystal": "Sapphire",
      "Strap": "Perforated Rubber",
      "Functions": "Hours, Minutes, Seconds, Tachymeter, Chrono",
      "Warranty": "2 Years"
    }
  }
];


/* ============================================================
   2. TECHNOLOGY DATA
   Each object represents one watch technology card.
   HOW TO EDIT: Update any title, icon, or description text below.
   ============================================================ */

const technologies = [
  {
    icon: "⚙️",
    title: "Automatic Movement",
    description: "An automatic (self-winding) movement harnesses the kinetic energy of your wrist's natural motion. A rotor spins freely and winds the mainspring, eliminating the need for manual winding or a battery. As long as the watch is worn regularly, it keeps ticking."
  },
  {
    icon: "🔋",
    title: "Quartz Movement",
    description: "Quartz movements use the precise oscillations of a tiny quartz crystal — 32,768 vibrations per second — to drive the hands with exceptional accuracy. They are low-maintenance, affordable, and typically accurate to ±15 seconds per month."
  },
  {
    icon: "🔩",
    title: "Mechanical Movement",
    description: "The original and most revered watch movement. A mechanical watch is entirely powered by a wound mainspring, with no electricity involved. The intricate gear train and escapement convert stored energy into the rhythmic ticking that watch lovers cherish."
  },
  {
    icon: "☀️",
    title: "Citizen Eco-Drive",
    description: "Eco-Drive is Citizen's patented technology that converts ANY light — sunlight or indoor artificial light — into energy stored in a rechargeable power cell. A fully charged Eco-Drive watch can run for months in complete darkness. No battery replacements, ever."
  },
  {
    icon: "📱",
    title: "Smartwatch Technology",
    description: "Modern smartwatches combine sophisticated fitness sensors (heart rate, SpO2, GPS, ECG) with notification management and app ecosystems. They run on miniaturised processors with always-on colour displays, blending technology with everyday wearability."
  },
  {
    icon: "⏱️",
    title: "Chronograph Technology",
    description: "A chronograph is an independent stopwatch complication built into a watch. Push the top crown to start, the bottom to stop, and middle to reset. Advanced flyback chronographs reset and restart with a single button push, prized by pilots and racing drivers."
  }
];


/* ============================================================
   3. GALLERY DATA
   Array of objects, each with an image URL and a caption.
   HOW TO EDIT: Replace image URLs with your own watch images.
   ============================================================ */

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80",
    caption: "Rolex Daytona – Classic Chronograph"
  },
  {
    url: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    caption: "Michael Kors – Contemporary Elegance"
  },
  {
    url: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80",
    caption: "Alberto Curv – Swiss Engineering"
  },
  {
    url: "https://images.unsplash.com/photo-1619134778706-7015533a6150?w=800&q=80",
    caption: "Tourbillon Complication – The Art of Time"
  },
  {
    url: "https://images.unsplash.com/photo-1601598851547-4302969d0614?w=800&q=80",
    caption: "Dive Watch – 300m Water Resistance"
  },
  {
    url: "https://images.unsplash.com/photo-1594576722512-582bcd4c9b1b?w=800&q=80",
    caption: "Art Deco Silver – 1920s Inspiration"
  },
  {
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    caption: "Moonphase Gold – Celestial Complication"
  },
  {
    url: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=80",
    caption: "Eco-Drive Promaster – Solar Power Diving"
  },
  {
    url: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80",
    caption: "Pilot Chronograph GMT – Aviation Precision"
  },
  {
    url: "https://images.unsplash.com/photo-1615655406736-b37887a35764?w=800&q=80",
    caption: "Speedmaster Racing – Track-Proven Performance"
  },
  {
    url: "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=800&q=80",
    caption: "Classic Dress Silver – Timeless Simplicity"
  },
  {
    url: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800&q=80",
    caption: "Pocket Watch Revival – Victorian Heritage"
  }
];


/* ============================================================
   4. RENDER PRODUCTS
   
   This function reads the "products" array above and builds
   HTML product cards, then inserts them into the page.
   
   HOW IT WORKS:
   1. It finds the <div id="products-grid"> in the HTML.
   2. It loops through every product in the array.
   3. For each product, it creates an HTML string (a "template literal").
   4. It sets the grid's innerHTML to all the generated cards.
   ============================================================ */

// "productsToRender" is a parameter: when called with no argument, it uses ALL products.
function renderProducts(productsToRender = products) {

  // Find the HTML element where products will be displayed
  const grid = document.getElementById('products-grid');

  // If the grid element doesn't exist, stop the function early
  if (!grid) return;

  // If there are no products to show (e.g. a filter returns nothing)
  if (productsToRender.length === 0) {
    grid.innerHTML = '<p class="no-results">No watches found in this category.</p>';
    return;
  }

  // Build the HTML for all cards using .map() (creates a new array) and .join() (joins into one string)
  // Template literals use backticks (`) and ${variable} to embed JavaScript values into HTML strings
  grid.innerHTML = productsToRender.map(function(product) {
    return `
      <article class="product-card" data-id="${product.id}" data-category="${product.category}">
        
        <!-- Image area with category badge -->
        <div class="product-card-img-wrap">
          <img
            class="product-card-img"
            src="${product.image}"
            alt="${product.name} by ${product.brand}"
            loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500&q=80'"
          />
          <!-- Category badge in top corner -->
          <span class="product-card-badge">${capitalise(product.category)}</span>
        </div>

        <!-- Card text content -->
        <div class="product-card-body">
          <p class="product-card-brand">${product.brand}</p>
          <h3 class="product-card-name">${product.name}</h3>
          <p class="product-card-desc">${product.description.substring(0, 90)}…</p>
          
          <!-- Footer: price + button -->
          <div class="product-card-footer">
            <span class="product-card-price">${product.price}</span>
            <!-- data-id stores the product ID so the click handler knows which product to open -->
            <button class="btn btn-primary btn-sm view-details-btn" data-id="${product.id}">
              View Details
            </button>
          </div>
        </div>

      </article>
    `;
  }).join(''); // .join('') merges all array items into one big string with no separator

  // After inserting cards, attach click events to all "View Details" buttons
  attachProductCardEvents();
}


/* ============================================================
   5. RENDER PRICE LIST
   
   Reads the same "products" array and fills the price table
   with one row per product. Prices here match the product cards
   because they use the SAME data source.
   ============================================================ */

function renderPriceList() {

  // Find the <tbody> element in the price table
  const tbody = document.getElementById('price-table-body');
  if (!tbody) return;

  // Build one <tr> (table row) for each product
  tbody.innerHTML = products.map(function(product) {
    return `
      <tr>
        <!-- Thumbnail image cell -->
        <td>
          <img
            class="price-table-thumb"
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500&q=80'"
          />
        </td>
        
        <!-- Watch name -->
        <td>${product.name}</td>
        
        <!-- Brand -->
        <td>${product.brand}</td>
        
        <!-- Category badge -->
        <td><span class="price-table-badge">${capitalise(product.category)}</span></td>
        
        <!-- Price in bold styled class -->
        <td class="price-table-price">${product.price}</td>
        
        <!-- View Details button: same data-id pattern as product cards -->
        <td>
          <button class="btn btn-outline btn-sm view-details-btn" data-id="${product.id}">
            View Details
          </button>
        </td>
      </tr>
    `;
  }).join('');

  // Attach click handlers to the new "View Details" buttons in the table
  attachProductCardEvents();
}


/* ============================================================
   6. RENDER TECHNOLOGY
   
   Builds and inserts the technology cards into the tech grid.
   ============================================================ */

function renderTechnology() {

  const grid = document.getElementById('tech-grid');
  if (!grid) return;

  grid.innerHTML = technologies.map(function(tech) {
    return `
      <div class="tech-card">
        <span class="tech-card-icon" aria-hidden="true">${tech.icon}</span>
        <h3 class="tech-card-title">${tech.title}</h3>
        <p class="tech-card-desc">${tech.description}</p>
      </div>
    `;
  }).join('');
}


/* ============================================================
   7. RENDER GALLERY
   
   Builds and inserts gallery image items into the gallery grid.
   Each item is clickable and opens the lightbox.
   ============================================================ */

function renderGallery() {

  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  grid.innerHTML = galleryImages.map(function(item, index) {
    // "index" is the position of the item in the array (0, 1, 2...)
    // We store it in data-index so the lightbox knows which image to show
    return `
      <figure
        class="gallery-item"
        role="listitem"
        data-index="${index}"
        tabindex="0"
        aria-label="Gallery image: ${item.caption}"
      >
        <img
          src="${item.url}"
          alt="${item.caption}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80'"
        />
        <!-- Overlay with zoom icon shown on hover (via CSS) -->
        <div class="gallery-item-overlay" aria-hidden="true">
          <span>🔍</span>
        </div>
      </figure>
    `;
  }).join('');

  // Attach click (and keyboard) events to gallery items
  attachGalleryEvents();
}


/* ============================================================
   8. PRODUCT FILTERING
   
   This function filters the products array when a category
   button is clicked, then re-renders only the matching products.
   
   HOW IT WORKS:
   - "category" is the value from data-category on the clicked button
   - If category is "all", show every product
   - Otherwise, use .filter() to keep only products matching the category
   - .filter() creates a NEW array containing only items where the
     callback function returns true
   ============================================================ */

function setupProductFiltering() {

  // Find all filter buttons using querySelectorAll (returns a NodeList = list of elements)
  const filterButtons = document.querySelectorAll('.filter-btn');

  // Loop over each button and add a click event listener
  filterButtons.forEach(function(button) {

    button.addEventListener('click', function() {

      // Read the data-category attribute from the clicked button
      const selectedCategory = button.getAttribute('data-category');

      // --- Update active button style ---
      // Remove 'active' class from ALL buttons first
      filterButtons.forEach(function(btn) { btn.classList.remove('active'); });
      // Add 'active' class only to the clicked button
      button.classList.add('active');

      // --- Filter the products array ---
      let filteredProducts;

      if (selectedCategory === 'all') {
        // Show all products: no filtering needed
        filteredProducts = products;
      } else {
        // .filter() keeps only products where product.category matches the selected one
        filteredProducts = products.filter(function(product) {
          return product.category === selectedCategory;
        });
      }

      // Re-render the product grid with the filtered list
      renderProducts(filteredProducts);
    });

  });
}


/* ============================================================
   9. PRODUCT MODAL (POPUP)
   
   Opens a popup showing full details of a selected product.
   
   openProductModal(id) – Finds the product by ID and fills the modal HTML.
   closeProductModal()   – Hides the modal.
   
   HOW IT WORKS:
   - The modal HTML exists in index.html but is hidden (opacity: 0, display: none).
   - When we add class "is-open", CSS makes it visible (opacity: 1).
   - We fill the modal elements with data from the matching product object.
   ============================================================ */

// Get references to the modal elements (cached for efficiency)
const modal         = document.getElementById('product-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');

// Opens the modal and populates it with product data
function openProductModal(productId) {

  // Find the product whose id matches the clicked button's data-id
  // .find() returns the FIRST item in an array where the callback returns true
  const product = products.find(function(p) { return p.id === productId; });

  // Safety check: if product not found, do nothing
  if (!product || !modal) return;

  // --- Populate modal fields ---
  document.getElementById('modal-watch-img').src    = product.image;
  document.getElementById('modal-watch-img').alt    = product.name;
  document.getElementById('modal-brand').textContent         = product.brand;
  document.getElementById('modal-watch-name').textContent    = product.name;
  document.getElementById('modal-price').textContent         = product.price;
  document.getElementById('modal-category').textContent      = capitalise(product.category);
  document.getElementById('modal-desc').textContent          = product.description;

  // Build the specifications <dl> (description list) dynamically
  const specsList = document.getElementById('modal-specs-list');
  
  // Object.entries() converts an object into an array of [key, value] pairs
  // e.g. { "Case Material": "Gold" } → [["Case Material", "Gold"]]
  specsList.innerHTML = Object.entries(product.specs).map(function(entry) {
    const key   = entry[0]; // e.g. "Case Material"
    const value = entry[1]; // e.g. "18k Yellow Gold"
    return `<dt>${key}</dt><dd>${value}</dd>`;
  }).join('');

  // --- Show the modal ---
  modal.removeAttribute('hidden');     // Remove the HTML "hidden" attribute
  modal.classList.add('is-open');      // CSS transitions kick in with this class
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // Prevent background page from scrolling

  // Move focus to the close button for keyboard accessibility
  modalCloseBtn.focus();
}

// Closes and resets the modal
function closeProductModal() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';   // Restore page scrolling

  // After the CSS transition ends, actually hide the element
  setTimeout(function() {
    modal.setAttribute('hidden', '');
  }, 300); // 300ms matches the CSS transition duration
}

// Sets up all click handlers related to the modal
function setupModalEvents() {

  // Close button inside the modal
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProductModal);
  }

  // Click on the dark overlay (outside the modal box) also closes it
  if (modal) {
    modal.addEventListener('click', function(event) {
      // event.target = the actual element that was clicked
      // If the user clicked the OVERLAY (not the modal box itself), close the modal
      if (event.target === modal) {
        closeProductModal();
      }
    });
  }

  // Press Escape key to close the modal
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      closeProductModal();
      closeLightbox();         // Also close lightbox if open
    }
  });
}

// Attaches click events to ALL "View Details" buttons on the page
// Called after each render (products grid + price table both have these buttons)
function attachProductCardEvents() {

  // querySelectorAll returns all elements matching the selector
  const buttons = document.querySelectorAll('.view-details-btn');

  buttons.forEach(function(button) {
    button.addEventListener('click', function() {

      // Read the product ID stored in data-id attribute
      // parseInt() converts the string "1" into the number 1
      const productId = parseInt(button.getAttribute('data-id'), 10);

      openProductModal(productId);
    });
  });
}


/* ============================================================
   10. GALLERY LIGHTBOX
   
   Opens a full-screen image viewer when a gallery image is clicked.
   
   openLightbox(index) – Opens the lightbox with the image at [index]
   closeLightbox()      – Closes the lightbox
   ============================================================ */

const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightbox-img');
const lightboxCap   = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

// Opens the lightbox with a specific gallery image
function openLightbox(index) {

  // Safety check: index must be within the galleryImages array
  if (!lightbox || index < 0 || index >= galleryImages.length) return;

  const item = galleryImages[index];

  // Set the full-size image in the lightbox
  lightboxImg.src = item.url;
  lightboxImg.alt = item.caption;
  lightboxCap.textContent = item.caption;

  // Show the lightbox
  lightbox.removeAttribute('hidden');
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Move focus to close button
  if (lightboxClose) lightboxClose.focus();
}

// Closes the lightbox
function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  setTimeout(function() { lightbox.setAttribute('hidden', ''); }, 300);
}

// Sets up all gallery and lightbox click events
function attachGalleryEvents() {

  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(function(item) {

    // Click to open lightbox
    item.addEventListener('click', function() {
      const index = parseInt(item.getAttribute('data-index'), 10);
      openLightbox(index);
    });

    // Allow keyboard users to press Enter or Space to open the lightbox
    item.addEventListener('keydown', function(event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault(); // Prevent page from scrolling on Space
        const index = parseInt(item.getAttribute('data-index'), 10);
        openLightbox(index);
      }
    });
  });

  // Lightbox close button
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  // Click on lightbox overlay (outside the image) to close
  if (lightbox) {
    lightbox.addEventListener('click', function(event) {
      if (event.target === lightbox) closeLightbox();
    });
  }
}


/* ============================================================
   11. NAVIGATION – Active Link Highlighting + Smooth Scrolling
   
   Two behaviours:
   A) Smooth scrolling: clicking nav links scrolls smoothly to the section
      (HTML scroll-behavior: smooth in CSS handles this, but we also
      close the mobile menu on click)
   
   B) Active highlighting: as user scrolls, the nav link matching
      the currently visible section gets the "active" class.
      
   HOW ACTIVE DETECTION WORKS:
   - IntersectionObserver watches each section.
   - When a section enters the viewport, it fires a callback.
   - The callback adds 'active' to the matching nav link.
   ============================================================ */

function setupNavigation() {

  const navLinks = document.querySelectorAll('.nav-link');

  // --- A) Smooth scrolling & mobile menu close on nav click ---
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(event) {
      // Close mobile menu if it's open
      closeHamburgerMenu();
    });
  });

  // --- B) Active nav highlighting using IntersectionObserver ---
  // IntersectionObserver is a modern browser API that fires a callback
  // when elements enter or leave the visible area (viewport).
  
  const sections = document.querySelectorAll('section[id]');

  // Options: rootMargin shifts the detection zone
  const observerOptions = {
    root: null,            // null = use the browser viewport as the root
    rootMargin: '-30% 0px -60% 0px', // Trigger when section is 30% from top
    threshold: 0           // Fire as soon as ANY part is visible
  };

  const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        // This section is now visible. Find its matching nav link.
        const sectionId = entry.target.id;

        // Remove 'active' from all links
        navLinks.forEach(function(link) { link.classList.remove('active'); });

        // Add 'active' to the link whose href matches #sectionId
        const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, observerOptions);

  // Tell the observer to watch every section with an id
  sections.forEach(function(section) {
    sectionObserver.observe(section);
  });
}


/* ============================================================
   12. HAMBURGER MENU
   
   On mobile, clicking the hamburger button toggles the navigation
   menu open or closed by adding/removing the "is-open" class.
   ============================================================ */

function setupHamburgerMenu() {

  const hamburgerBtn   = document.getElementById('hamburger-btn');
  const navLinksList   = document.getElementById('nav-links-list');

  if (!hamburgerBtn || !navLinksList) return;

  hamburgerBtn.addEventListener('click', function() {

    // Check if the menu is currently open
    const isOpen = navLinksList.classList.contains('is-open');

    if (isOpen) {
      closeHamburgerMenu();
    } else {
      // Open the menu
      navLinksList.classList.add('is-open');
      hamburgerBtn.classList.add('is-open');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
    }
  });
}

// Reusable function to close the mobile menu (called by nav links too)
function closeHamburgerMenu() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navLinksList = document.getElementById('nav-links-list');
  if (!navLinksList || !hamburgerBtn) return;

  navLinksList.classList.remove('is-open');
  hamburgerBtn.classList.remove('is-open');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
}


/* ============================================================
   13. VISITOR COUNTER
   
   Uses localStorage to track how many times the browser has
   "visited" this page. Each new browser TAB or REFRESH counts.
   
   IMPORTANT NOTE:
   localStorage is BROWSER-SPECIFIC. This count is stored only
   in the visitor's own browser and is NOT shared across different
   users or devices. For a real global visitor counter, you need
   a backend server (e.g., Node.js with a database) that all
   visitors report to.
   ============================================================ */

function setupVisitorCounter() {

  // localStorage.getItem() reads a saved value. If nothing saved yet, returns null.
  // The '||' means: if null, use '0' as the default.
  const storedCount = localStorage.getItem('albertoVisitorCount') || '0';

  // parseInt() converts the stored string into a number so we can add 1
  let count = parseInt(storedCount, 10);

  // Increment the count for this visit
  count = count + 1;

  // Save the updated count back to localStorage as a string
  localStorage.setItem('albertoVisitorCount', String(count));

  // Display the count in the HTML element
  const countElement = document.getElementById('visitor-count');
  if (countElement) {
    countElement.textContent = count.toLocaleString(); // toLocaleString adds commas (e.g. 1,234)
  }
}


/* ============================================================
   14. LIVE DATE, TIME & TICKER
   
   Updates the bottom ticker bar with the current date and time
   every second using setInterval().
   
   HOW setInterval WORKS:
   setInterval(function, milliseconds)
   - Calls the given function repeatedly every X milliseconds
   - 1000 milliseconds = 1 second
   
   The ticker text is duplicated (clone) so the CSS animation
   scrolls seamlessly in a loop.
   ============================================================ */

// Stores location text once fetched from the Geolocation API
let userLocationText = 'Detecting location…';

function updateTicker() {

  // Get the current date and time
  const now = new Date();

  // Format the date in a readable way: e.g. "Wednesday, 4 November 2026"
  const dateOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  const dateString = now.toLocaleDateString(undefined, dateOptions);

  // Format the time: e.g. "11:45:14 PM"
  const timeOptions = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  };
  const timeString = now.toLocaleTimeString(undefined, timeOptions);

  // Build the full ticker message
  // The repeated separators (◆) make the ticker look elegant
  const tickerText = `📅 ${dateString}  &nbsp;◆&nbsp;  🕐 ${timeString}  &nbsp;◆&nbsp;  📍 ${userLocationText}  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`;

  // Update both the main span and the clone span (clone is for seamless looping)
  const content      = document.getElementById('ticker-content');
  const contentClone = document.getElementById('ticker-content-clone');

  if (content) content.innerHTML = tickerText;
  if (contentClone) contentClone.innerHTML = tickerText;
}

// Start the ticker and update it every second
function startLiveClock() {
  updateTicker();                      // Run immediately on page load
  setInterval(updateTicker, 1000);     // Then repeat every 1 second
}


/* ============================================================
   15. GEOLOCATION
   
   Uses the browser's Geolocation API to request the user's
   approximate coordinates, then converts them to a city name
   using a free reverse-geocoding API (nominatim.openstreetmap.org).
   
   IMPORTANT NOTES:
   - The browser ALWAYS asks the user for permission first.
   - We NEVER force or bypass location permission.
   - If the user denies or the API is unavailable, we show "Location unavailable".
   - We do NOT display fabricated coordinates or addresses.
   ============================================================ */

function setupGeolocation() {

  // Check if the browser supports Geolocation at all
  if (!navigator.geolocation) {
    userLocationText = 'Location unavailable (not supported)';
    return; // Exit the function early if no support
  }

  // Request the user's current position
  // The browser will show a "This site wants to know your location" dialog
  navigator.geolocation.getCurrentPosition(

    // SUCCESS callback: called if user allows and coordinates are obtained
    function(position) {
      const lat = position.coords.latitude.toFixed(4);  // 4 decimal places
      const lon = position.coords.longitude.toFixed(4);

      // Use the OpenStreetMap Nominatim API (free, no key needed) to reverse geocode
      // Reverse geocoding = convert lat/lon numbers into a human-readable place name
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`;

      fetch(url, {
        headers: {
          // Nominatim requires a User-Agent header to identify the application
          'User-Agent': 'AlbertoWatchCompany/1.0 (info@albertowatch.com)'
        }
      })
        .then(function(response) { return response.json(); })
        .then(function(data) {

          // Extract city and country from the response
          const city    = data.address.city || data.address.town || data.address.village || data.address.county || '';
          const country = data.address.country || '';

          if (city || country) {
            userLocationText = `${city}${city && country ? ', ' : ''}${country}`;
          } else {
            userLocationText = `${lat}°N, ${lon}°E`; // Fallback to coordinates
          }

        })
        .catch(function() {
          // If the fetch request fails (network error etc.)
          userLocationText = `${lat}°, ${lon}°`;
        });
    },

    // ERROR callback: called if user denies permission or location is unavailable
    function(error) {
      // error.code tells us WHY it failed:
      // 1 = PERMISSION_DENIED, 2 = POSITION_UNAVAILABLE, 3 = TIMEOUT
      if (error.code === 1) {
        userLocationText = 'Location unavailable (permission denied)';
      } else {
        userLocationText = 'Location unavailable';
      }
    },

    // Options for the geolocation request
    {
      timeout: 10000,              // Give up after 10 seconds
      maximumAge: 300000,          // Accept a cached position up to 5 minutes old
      enableHighAccuracy: false    // Don't need GPS precision; network/IP is fine
    }
  );
}


/* ============================================================
   16. CONTACT FORM VALIDATION
   
   Validates the contact form before "submitting".
   Shows red error messages if fields are empty or invalid.
   Shows a green success message if all fields are valid.
   
   IMPORTANT NOTE FOR REAL DEPLOYMENT:
   This form does NOT actually send an email. It only validates
   the input on the client side (in the browser).
   
   To send real emails you need a backend solution, such as:
   - A Node.js / PHP server with Nodemailer / PHPMailer
   - A service like EmailJS (emailjs.com) – works with just JavaScript
   - A service like Formspree (formspree.io)
   ============================================================ */

function setupContactForm() {

  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function(event) {

    // event.preventDefault() stops the form from reloading the page
    // (default HTML form behaviour is to submit to a server URL)
    event.preventDefault();

    // Get the form input values and trim whitespace from edges
    const name    = document.getElementById('contact-name').value.trim();
    const email   = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    // Clear previous error messages before re-validating
    clearFormErrors();

    // Track whether the form is valid
    let isValid = true;

    // --- Validate Name ---
    if (name.length === 0) {
      showFormError('error-name', 'contact-name', 'Please enter your full name.');
      isValid = false;
    }

    // --- Validate Email ---
    if (email.length === 0) {
      showFormError('error-email', 'contact-email', 'Please enter your email address.');
      isValid = false;
    } else if (!isValidEmail(email)) {
      showFormError('error-email', 'contact-email', 'Please enter a valid email address.');
      isValid = false;
    }

    // --- Validate Subject ---
    if (subject.length === 0) {
      showFormError('error-subject', 'contact-subject', 'Please enter a subject.');
      isValid = false;
    }

    // --- Validate Message ---
    if (message.length < 10) {
      showFormError('error-message', 'contact-message', 'Please enter a message (at least 10 characters).');
      isValid = false;
    }

    // --- If all valid, show success message ---
    if (isValid) {
      const successDiv = document.getElementById('form-success');
      if (successDiv) {
        successDiv.removeAttribute('hidden'); // Make success message visible
      }
      form.reset(); // Clear all form fields

      // Hide success message after 6 seconds
      setTimeout(function() {
        if (successDiv) successDiv.setAttribute('hidden', '');
      }, 6000);
    }

  });
}

// Helper: Shows an error message below an input field and marks the field red
function showFormError(errorElementId, inputId, message) {
  const errorEl = document.getElementById(errorElementId);
  const inputEl = document.getElementById(inputId);

  if (errorEl) errorEl.textContent = message;
  if (inputEl) inputEl.classList.add('is-invalid'); // CSS turns border red
}

// Helper: Clears all error messages and red borders
function clearFormErrors() {
  // Remove all error messages
  document.querySelectorAll('.form-error').forEach(function(el) {
    el.textContent = '';
  });
  // Remove all red borders
  document.querySelectorAll('.is-invalid').forEach(function(el) {
    el.classList.remove('is-invalid');
  });
}

// Helper: Checks if an email address has the basic valid format (text@text.text)
// The regex (regular expression) pattern tests this:
// /^[^\s@]+@[^\s@]+\.[^\s@]+$/ means:
//   ^ = start of string
//   [^\s@]+ = one or more characters that are NOT spaces or @
//   @ = literal @ symbol
//   [^\s@]+ = domain part
//   \. = literal dot
//   [^\s@]+$ = top-level domain (.com, .org, etc.)
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}


/* ============================================================
   17. SITEMAP FILTER LINKS
   
   The sitemap has links like:
   <a href="#products" data-filter="vintage">Vintage Watches</a>
   
   When clicked, we:
   1. Navigate to the products section (href does this)
   2. Also trigger the matching filter button to show only that category
   ============================================================ */

function setupSitemapFilterLinks() {

  // Find sitemap links that have a data-filter attribute
  const sitemapFilterLinks = document.querySelectorAll('[data-filter]');

  sitemapFilterLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      const filterValue = link.getAttribute('data-filter');

      // Find the matching filter button in the products section
      const filterBtn = document.querySelector(`.filter-btn[data-category="${filterValue}"]`);

      // Simulate a click on that filter button
      if (filterBtn) {
        // Small delay so the page has time to scroll to the products section first
        setTimeout(function() { filterBtn.click(); }, 300);
      }
    });
  });
}


/* ============================================================
   HELPER UTILITY: capitalise()
   
   Converts a category string like "vintage" into "Vintage".
   The first character is uppercased, the rest stays the same.
   ============================================================ */

function capitalise(str) {
  if (!str) return '';
  // charAt(0) = first character, toUpperCase() = makes it uppercase
  // slice(1) = everything after the first character
  return str.charAt(0).toUpperCase() + str.slice(1);
}


/* ============================================================
   18. INITIALISATION
   
   This is the main function that starts everything.
   It is called at the very bottom of this file.
   
   The DOMContentLoaded event fires when the browser has finished
   reading and building the HTML structure.
   This ensures all HTML elements exist before our JS tries to find them.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {

  // ---- Render all dynamic content ----
  renderProducts();      // Build product cards
  renderPriceList();     // Build price table rows
  renderTechnology();    // Build technology cards
  renderGallery();       // Build gallery images

  // ---- Set up all interactive features ----
  setupProductFiltering();   // Filter buttons in Products section
  setupModalEvents();        // Product detail popup
  setupNavigation();         // Active nav link highlighting
  setupHamburgerMenu();      // Mobile nav toggle
  setupVisitorCounter();     // Browser visit count
  setupGeolocation();        // Request user's location for ticker
  startLiveClock();          // Start the live date/time ticker
  setupContactForm();        // Contact form validation
  setupSitemapFilterLinks(); // Sitemap category links

  // ---- Console message for developers ----
  console.log(
    '%c🕐 Alberto Watch Company Website Loaded Successfully',
    'color: #C9A45C; font-weight: bold; font-size: 14px;'
  );
});
