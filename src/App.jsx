import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, Search, Star, Truck, Shield, RotateCcw, Heart, X, Filter, Tag, Clock, DollarSign, ArrowUp, ArrowDown, Eye, MessageCircle, Settings, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [language, setLanguage] = useState('es');
  const [showSettings, setShowSettings] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const settingsRef = useRef(null);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Close settings when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target)) {
        setShowSettings(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getTranslatedText = (esText, enText) => {
    return language === 'es' ? esText : enText;
  };

  const products = [
    // Tops - according to the new categorization
    {
      id: 2,
      name: getTranslatedText("Chaqueta Ralph Lauren Reflectante", "Ralph Lauren Reflective Jacket"),
      price: 45.99,
      originalPrice: 59.99,
      category: "tops",
      image: "https://www.careofcarl.es/bilder/artiklar/zoom/27145911r_1.jpg?m=1724930244",
      rating: 4.6,
      reviews: 89,
      brand: "Ralph Lauren",
      keywords: ["reflective", "premium", "casual", "jacket", "streetwear"],
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      colors: ["Black", "White", "Grey", "Navy"],
      description: getTranslatedText(
        "Chaqueta reflectante premium de Ralph Lauren fabricada con materiales de alta calidad para máxima visibilidad y comodidad. Perfecta para uso diario con estilo urbano moderno.",
        "Premium reflective jacket from Ralph Lauren made from high-quality materials for maximum visibility and comfort. Perfect for everyday wear with modern urban style."
      ),
      details: language === 'es' 
        ? ["Material reflectante", "Lavable a máquina", "Corte regular", "Cremallera frontal", "Bolsillos funcionales"]
        : ["Reflective material", "Machine washable", "Regular fit", "Front zipper", "Functional pockets"]
    },
    {
      id: 13,
      name: getTranslatedText("Puffer Ralph Lauren Gris", "Ralph Lauren Grey Puffer"),
      price: 145.00,
      originalPrice: 165.00,
      category: "tops",
      image: "https://dtcralphlauren.scene7.com/is/image/PoloGSI/s7-1418503_lifestyle?$rl_4x5_pdp$",
      rating: 4.7,
      reviews: 124,
      brand: "Ralph Lauren",
      keywords: ["ralph lauren", "puffer", "grey", "winter", "casual"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Grey", "Black", "Navy", "Red"],
      description: getTranslatedText(
        "Chaqueta puffer clásica de Ralph Lauren en gris, con el icónico logo del jugador de polo. Cálida, cómoda y elegante para uso diario en invierno.",
        "Classic Ralph Lauren grey puffer jacket featuring the iconic polo player logo. Warm, comfortable and stylish for everyday winter wear."
      ),
      details: language === 'es' 
        ? ["Relleno térmico", "Logo del jugador de polo", "Cremallera frontal", "Cuello alto", "Resistente al agua"]
        : ["Thermal padding", "Polo player logo", "Front zipper", "High collar", "Water resistant"]
    },
    {
      id: 17,
      name: getTranslatedText("Chaqueton Zara", "Zara Padded Jacket"),
      price: 59.99,
      originalPrice: 79.99,
      category: "tops",
      image: "https://static.zara.net/assets/public/e154/3a98/71884ddeadce/7699a8e0b01a/03411510800-e1/03411510800-e1.jpg?ts=1758101829074",
      rating: 4.5,
      reviews: 215,
      brand: "Zara",
      keywords: ["zara", "padded jacket", "casual", "fashion", "winter"],
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      colors: ["Black", "Navy", "Green", "Burgundy"],
      description: getTranslatedText(
        "Chaquetón acolchado moderno de Zara, perfecto para crear looks de invierno elegantes y funcionales. Fabricado con materiales resistentes y cálido relleno térmico.",
        "Modern padded jacket from Zara, perfect for creating stylish and functional winter looks. Made from durable materials with warm thermal padding."
      ),
      details: language === 'es' 
        ? ["Relleno térmico", "Cremallera frontal", "Cuello con capucha", "Bolsillos con cremallera", "Corte moderno"]
        : ["Thermal padding", "Front zipper", "Hooded collar", "Zippered pockets", "Modern fit"]
    },
    {
      id: 18,
      name: getTranslatedText("Chaqueta Mukhtar", "Mukhtar Jacket"),
      price: 189.00,
      originalPrice: 220.00,
      category: "tops",
      image: "https://flamingoclothing.nl/cdn/shop/files/Mainimage_05_9ae065f7-6e96-48f3-800b-2fcfee0dec34.jpg?v=1758500319",
      images: [
        "https://flamingoclothing.nl/cdn/shop/files/Mainimage_05_9ae065f7-6e96-48f3-800b-2fcfee0dec34.jpg?v=1758500319",
        "https://www.five-leafs.com/cdn/shop/files/file_17.png?v=1765921172&width=900",
        "https://www.five-leafs.com/cdn/shop/files/Mainimage_06.jpg?v=1765921172&width=800",
        "https://www.five-leafs.com/cdn/shop/files/5711724f-d4e7-43bc-a09e-fb7a2f5f89cb.jpg?v=1765921172&width=1500",
        "https://www.five-leafs.com/cdn/shop/files/fb06d3ce-2bf2-4d54-8566-97caea41276d.jpg?v=1765921172&width=1500"
      ],
      rating: 4.6,
      reviews: 98,
      brand: "Mukhtar",
      keywords: ["mukhtar", "jacket", "denim", "casual", "streetwear"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Grey", "Black"],
      description: getTranslatedText(
        "Chaqueta clásica de Mukhtar, con diseño atemporal y elementos modernos de streetwear. Versátil y duradera para cualquier ocasión casual.",
        "Classic Mukhtar jacket featuring a timeless design with modern streetwear elements. Versatile and durable for any casual occasion."
      ),
      details: language === 'es' 
        ? ["Denim premium", "Cierre frontal con botones", "Cuello con solapa", "Múltiples bolsillos", "Corte regular"]
        : ["Premium denim", "Button front", "Collared neckline", "Multiple pockets", "Regular fit"]
    },
    {
      id: 14,
      name: getTranslatedText("Jersey BurBerry De Lana", "Burberry Wool Jersey"),
      price: 1290.00,
      originalPrice: 1290.00,
      category: "tops",
      image: "https://cdn-images.farfetch-contents.com/26/87/31/57/26873157_56508578_600.jpg",
      rating: 4.8,
      reviews: 98,
      brand: "Burberry",
      keywords: ["burberry", "wool", "jersey", "luxury", "designer"],
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["Black", "Brown", "Navy"],
      description: getTranslatedText(
        "Jersey de lana de lujo de Burberry, fabricado con materiales premium con atención excepcional al detalle. Una pieza atemporal para cualquier guardarropa.",
        "Luxury wool jersey from Burberry, crafted from premium materials with exceptional attention to detail. A timeless piece for any wardrobe."
      ),
      details: language === 'es' 
        ? ["Lana premium", "Interior forrado", "Corte clásico", "Logo distintivo", "Artesanía británica"]
        : ["Premium wool", "Lined interior", "Classic cut", "Distinctive logo", "British craftsmanship"]
    },
    {
      id: 11,
      name: getTranslatedText("Jersey de Lana Saint Laurent", "Saint Laurent Wool Jersey"),
      price: 890.00,
      originalPrice: 950.00,
      category: "tops",
      image: "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/jerseis-saint-laurent-de-lana-negro-51125732-1_2.jpg",
      rating: 4.6,
      reviews: 28,
      brand: "Saint Laurent",
      keywords: ["saint laurent", "wool", "jersey", "luxury", "designer"],
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["Black", "Navy", "White"],
      description: getTranslatedText(
        "Jersey de lana de lujo de Saint Laurent, con la estética minimalista icónica de la marca y artesanía premium.",
        "Luxurious wool jersey from Saint Laurent, featuring the brand's signature minimalist aesthetic and premium craftsmanship."
      ),
      details: language === 'es' 
        ? ["100% Lana", "Diseño minimalista", "Corte regular", "Cuello acanalado", "Hecho en Francia"]
        : ["100% Wool", "Minimalist design", "Regular fit", "Ribbed collar", "Made in France"]
    },
    {
      id: 19,
      name: getTranslatedText("Sudadera Amiri", "Amiri Sweatshirt"),
      price: 450.00,
      originalPrice: 520.00,
      category: "tops",
      image: "https://cdn.wallapop.com/images/10420/jv/q6/__/c10420p1202147447/i6105484286.jpg?pictureSize=W640",
      images: [
        "https://cdn.wallapop.com/images/10420/jv/q6/__/c10420p1202147447/i6105484286.jpg?pictureSize=W640",
        "https://cdn.wallapop.com/images/10420/jv/q6/__/c10420p1202147447/i6105484321.jpg?pictureSize=W640"
      ],
      rating: 4.7,
      reviews: 87,
      brand: "Amiri",
      keywords: ["amiri", "sweatshirt", "luxury", "designer", "streetwear"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Black", "White"],
      description: getTranslatedText(
        "Sudadera premium de Amiri con diseño distintivo y materiales de lujo. Combina estilo streetwear con artesanía de alta costura.",
        "Premium Amiri sweatshirt featuring distinctive design and luxury materials. Combines streetwear style with haute couture craftsmanship."
      ),
      details: language === 'es' 
        ? ["Algodón premium", "Estampado exclusivo", "Cuello redondo", "Mangas acanaladas", "Hecho en EE.UU."]
        : ["Premium cotton", "Exclusive print", "Crew neck", "Ribbed cuffs", "Made in USA"]
    },
    {
      id: 20,
      name: getTranslatedText("Jersey Stussy", "Stussy Jersey"),
      price: 120.00,
      originalPrice: 150.00,
      category: "tops",
      image: "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/jerseis-stussy-de-algodon-negro-40741970-1_3.jpg",
      images: [
        "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/jerseis-stussy-de-algodon-negro-40741970-1_3.jpg",
        "https://images.stockx.com/images/Stussy-Stock-Sweater-Pink-Product.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1744142786"
      ],
      rating: 4.5,
      reviews: 124,
      brand: "Stussy",
      keywords: ["stussy", "jersey", "streetwear", "casual", "fashion"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Black", "Pink"],
      description: getTranslatedText(
        "Jersey icónico de Stussy fabricado en algodón premium con el logo característico de la marca. Un básico esencial para el armario streetwear.",
        "Iconic Stussy jersey made from premium cotton featuring the brand's characteristic logo. An essential basic for any streetwear wardrobe."
      ),
      details: language === 'es' 
        ? ["100% Algodón", "Logo bordado", "Corte regular", "Cuello acanalado", "Estilo casual"]
        : ["100% Cotton", "Embroidered logo", "Regular fit", "Ribbed collar", "Casual style"]
    },
    {
      id: 15,
      name: getTranslatedText("Sudadera Denim Tears", "Denim Tears Sweatshirt"),
      price: 890.00,
      originalPrice: 950.00,
      category: "tops",
      image: "https://cdn-images.farfetch-contents.com/22/46/85/97/22468597_52374439_1000.jpg",
      rating: 4.7,
      reviews: 142,
      brand: "Denim Tears",
      keywords: ["denim tears", "sweatshirt", "luxury", "designer", "streetwear"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Black/White", "White/Black", "Grey/Red"],
      description: getTranslatedText(
        "Sudadera icónica de Denim Tears con diseño único y materiales premium. Una pieza llamativa para streetwear de lujo con mensaje cultural profundo.",
        "Iconic Denim Tears sweatshirt featuring unique design and premium materials. A statement piece for luxury streetwear with deep cultural messaging."
      ),
      details: language === 'es' 
        ? ["Algodón premium", "Estampado artístico", "Cuello redondo", "Mangas acanaladas", "Edición limitada"]
        : ["Premium cotton", "Artistic print", "Crew neck", "Ribbed cuffs", "Limited edition"]
    },
    
    // Shoes - according to the new categorization
    {
      id: 12,
      name: getTranslatedText("Zapatilla Deportiva LV Trainer", "LV Trainer Sport Sneakers"),
      price: 295.00,
      originalPrice: 350.00,
      category: "shoes",
      image: "https://catalogo.designerroom.co/cdn/shop/files/1-1ADF5.jpg?v=1741748330",
      rating: 4.5,
      reviews: 67,
      brand: "Louis Vuitton",
      keywords: ["sneakers", "lv trainer", "luxury", "designer", "sport"],
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
      colors: ["Black", "White", "Red", "Navy"],
      description: getTranslatedText(
        "Zapatillas deportivas premium LV Trainer de Louis Vuitton, combinando lujo y funcionalidad con estilo urbano contemporáneo. Perfectas para entusiastas de la moda vanguardista.",
        "Premium LV Trainer sport sneakers from Louis Vuitton, combining luxury and functionality with contemporary urban style. Perfect for forward-thinking fashion enthusiasts."
      ),
      details: language === 'es' 
        ? ["Cuero premium", "Suela de goma", "Logo LV", "Cómodo acolchado", "Hecho en Italia"]
        : ["Premium leather", "Rubber sole", "LV logo", "Comfortable padding", "Made in Italy"]
    },
    {
      id: 10,
      name: getTranslatedText("Dior B30", "Dior B30"),
      price: 3800.00,
      originalPrice: 3800.00,
      category: "shoes",
      image: "https://images.stockx.com/images/Dior-B30-Black-Black-Product.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1738193358",
      rating: 4.9,
      reviews: 42,
      brand: "Dior",
      keywords: ["dior", "b30", "luxury", "formal", "designer"],
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
      colors: ["Black", "Navy", "Grey"],
      description: getTranslatedText(
        "Zapatillas elegantes de Dior B30 confeccionadas en materiales premium con sastrería icónica. Perfectas para ocasiones formales y uso sofisticado diario.",
        "Elegant Dior B30 sneakers crafted from premium materials with signature tailoring. Perfect for formal occasions and sophisticated everyday wear."
      ),
      details: language === 'es' 
        ? ["Cuero premium", "Suela de goma", "Logo Dior", "Cómodo acolchado", "Hecho en Italia"]
        : ["Premium leather", "Rubber sole", "Dior logo", "Comfortable padding", "Made in Italy"]
    },
    {
      id: 7,
      name: getTranslatedText("Nike Air Force 1", "Nike Air Force 1"),
      price: 110.00,
      originalPrice: 110.00,
      category: "shoes",
      image: "https://images-cdn.ubuy.co.in/6381e0bb2c727d660c2924a3-nike-wmns-air-force-1-07-af1-triple.jpg",
      rating: 4.9,
      reviews: 342,
      brand: "Nike",
      keywords: ["nike", "air force 1", "sneakers", "white", "casual"],
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
      colors: ["White", "Black", "Red"],
      description: getTranslatedText(
        "Las icónicas Nike Air Force 1 en clásico blanco. Una zapatilla atemporal que combina estilo, comodidad y durabilidad.",
        "The iconic Nike Air Force 1 in classic white. A timeless sneaker that combines style, comfort, and durability."
      ),
      details: language === 'es' 
        ? ["Parte superior de cuero integral", "Unidad Air-Sole", "Suela de goma", "Perforaciones para transpirabilidad", "Diseño clásico AF1"]
        : ["Full-grain leather upper", "Air-Sole unit", "Rubber outsole", "Perforations for breathability", "Classic AF1 design"]
    },
    {
      id: 8,
      name: getTranslatedText("Nike Hot Step 2 NOCTA", "Nike Hot Step 2 NOCTA"),
      price: 140.00,
      originalPrice: 160.00,
      category: "shoes",
      image: "https://limitedresell.com/13555-full_default/nike-hot-step-2-drake-nocta-white.jpg",
      images: [
        "https://limitedresell.com/13555-full_default/nike-hot-step-2-drake-nocta-white.jpg",
        "https://ciconceptstore.com/cdn/shop/files/Nike_Hot_Step_2_Drake_NOCTA_Eggplant.png?v=1726577614&width=2048",
        "https://ciconceptstore.com/cdn/shop/files/Nike_Hot_Step_2_NOCTA_Total_Orange3.webp?v=1719657170&width=910",
        "https://frdycrew.com/cdn/shop/files/3B9A8283-C025-4057-A9BC-872E27C1B7B6.webp?v=1729095223&width=533",
        "https://limitedresell.com/16296-home_default/nike-hot-step-2-drake-nocta-mint-foam.jpg",
        "https://ciconceptstore.com/cdn/shop/files/01_9222512c-a3af-4514-9216-b720ad54580d.png?v=1731167454&width=2048"
      ],
      rating: 4.7,
      reviews: 89,
      brand: "Nike x NOCTA",
      keywords: ["nike", "nocta", "drake", "sneakers", "athletic"],
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
      colors: ["White", "Eggplant (Purple)", "Total Orange", "Black", "Mint Foam (Green)", "Brown"],
      description: getTranslatedText(
        "Zapatilla colaborativa de Nike y la marca NOCTA de Drake. Cuenta con diseño innovador con materiales premium y rendimiento atlético.",
        "Collaborative sneaker from Nike and Drake's NOCTA brand. Features innovative design with premium materials and athletic performance."
      ),
      details: language === 'es' 
        ? ["Colaboración NOCTA", "Parte superior de malla transpirable", "Mediasuela acolchada", "Suela con agarre", "Diseño con firma de Drake"]
        : ["NOCTA collaboration", "Breathable mesh upper", "Cushioned midsole", "Grip outsole", "Drake signature design"]
    },

    // Accessories - according to the new categorization
    {
      id: 3,
      name: getTranslatedText("Cinturón Clásico Louis Vuitton", "Louis Vuitton Classic Leather Belt"),
      price: 890.00,
      originalPrice: 890.00,
      category: "accessories",
      image: "https://cdn1.jolicloset.com/img4/detail4b/2022/06/554795-1/cinturones-hombre-louis-vuitton.jpg",
      rating: 4.9,
      reviews: 256,
      brand: "Louis Vuitton",
      keywords: ["luxury", "leather", "classic", "designer", "fashion"],
      sizes: ["S", "M", "L", "XL"],
      colors: ["Brown", "Black"],
      description: getTranslatedText(
        "Cinturón icónico de cuero Louis Vuitton con el patrón monograma y hebilla pulida. Un accesorio atemporal que eleva cualquier atuendo.",
        "Iconic Louis Vuitton leather belt featuring the signature monogram pattern and polished buckle. A timeless accessory that elevates any outfit."
      ),
      details: language === 'es' 
        ? ["Cuero genuino", "Monograma icónico", "Longitud ajustable", "Hebilla metálica", "Hecho en Francia"]
        : ["Genuine leather", "Signature monogram", "Adjustable length", "Metal buckle", "Made in France"]
    },
    {
      id: 4,
      name: getTranslatedText("Sombrero de Lana Gris Louis Vuitton", "Louis Vuitton Wool Grey Hat"),
      price: 420.00,
      originalPrice: 450.00,
      category: "accessories",
      image: "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/sombreros-gorros-louis-vuitton-de-lana-gris-38856057-1_3.jpg",
      rating: 4.7,
      reviews: 42,
      brand: "Louis Vuitton",
      keywords: ["wool", "hat", "winter", "luxury", "fashion"],
      sizes: ["S", "M", "L"],
      colors: ["Grey", "Black", "Navy"],
      description: getTranslatedText(
        "Sombrero de lana de lujo de Louis Vuitton, perfecto para tiempo frío. Cuenta con el patrón monograma icónico y proporciona calor y estilo excepcionales.",
        "Luxurious wool hat from Louis Vuitton, perfect for cold weather. Features the iconic monogram pattern and provides exceptional warmth and style."
      ),
      details: language === 'es' 
        ? ["100% Lana", "Patrón de monograma", "Talla única", "Colección de invierno", "Artesanía de lujo"]
        : ["100% Wool", "Monogram pattern", "One size fits most", "Winter collection", "Luxury craftsmanship"]
    },
    {
      id: 5,
      name: getTranslatedText("Gafas Chrome Hearts Smoke Show Crystal", "Chrome Hearts Smoke Show Crystal Glasses"),
      price: 650.00,
      originalPrice: 720.00,
      category: "accessories",
      image: "https://images.stockx.com/images/Chrome-Hearts-Smoke-Show-Eyeglasses-Crystal-Crystal.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&trimcolor=ffffff&updated_at=1740495906",
      rating: 4.9,
      reviews: 78,
      brand: "Chrome Hearts",
      keywords: ["sunglasses", "chrome hearts", "luxury", "designer", "eyewear"],
      sizes: ["One Size"],
      colors: ["Crystal", "Black", "Silver"],
      description: getTranslatedText(
        "Gafas icónicas Chrome Hearts Smoke Show con incrustaciones de cristal y la estética gótica característica de la marca. Una pieza llamativa para entusiastas de la moda.",
        "Iconic Chrome Hearts Smoke Show eyeglasses featuring crystal embellishments and the brand's signature gothic aesthetic. A statement piece for fashion enthusiasts."
      ),
      details: language === 'es' 
        ? ["Incrustaciones de cristal", "Protección UV", "Logo característico", "Montura de acetato premium", "Incluye estuche"]
        : ["Crystal embellishments", "UV protection", "Signature logo", "Premium acetate frame", "Includes case"]
    }
  ];

  const categories = [
    { id: 'all', name: getTranslatedText('Todos los Productos', 'All Products') },
    { id: 'tops', name: getTranslatedText('Ropa Superior', 'Tops') },
    { id: 'shoes', name: getTranslatedText('Zapatos', 'Shoes') },
    { id: 'accessories', name: getTranslatedText('Accesorios', 'Accessories') }
  ];

  // Apply filters and sorting
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const addToCart = (product) => {
    const productToAdd = { ...product };
    if (selectedSize) productToAdd.selectedSize = selectedSize;
    if (selectedColor) productToAdd.selectedColor = selectedColor;
    productToAdd.quantity = quantity;
    
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => 
        item.id === product.id && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
      );
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id && item.selectedSize === selectedSize && item.selectedColor === selectedColor 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prevItems, { ...productToAdd, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const addToWishlist = (product) => {
    const existingItem = wishlistItems.find(item => item.id === product.id);
    if (!existingItem) {
      setWishlistItems(prevItems => [...prevItems, product]);
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleAddReview = () => {
    if (reviewText.trim() && selectedProduct) {
      // In a real app, this would send to a backend
      alert(getTranslatedText('¡Reseña enviada correctamente!', 'Review submitted successfully!'));
      setReviewText('');
      setReviewRating(5);
    }
  };

  const toggleLanguage = () => {
    setLanguage(prevLang => prevLang === 'es' ? 'en' : 'es');
  };

  const filterOptions = {
    priceRange: getTranslatedText('Rango de Precio', 'Price Range'),
    to: getTranslatedText('a', 'to'),
    relevance: getTranslatedText('Relevancia', 'Relevance'),
    priceLow: getTranslatedText('Precio: Bajo a Alto', 'Price: Low to High'),
    priceHigh: getTranslatedText('Precio: Alto a Bajo', 'Price: High to Low'),
    rating: getTranslatedText('Valoración', 'Rating'),
    newest: getTranslatedText('Más recientes', 'Newest'),
    filters: getTranslatedText('Filtros', 'Filters'),
    size: getTranslatedText('Talla', 'Size'),
    color: getTranslatedText('Color', 'Color'),
    quantity: getTranslatedText('Cantidad', 'Quantity'),
    description: getTranslatedText('Descripción', 'Description'),
    details: getTranslatedText('Detalles', 'Details'),
    addToCart: getTranslatedText('Añadir al Carrito', 'Add to Cart'),
    buyNow: getTranslatedText('Comprar Ahora', 'Buy Now'),
    reviews: getTranslatedText('Reseñas de Clientes', 'Customer Reviews'),
    writeReview: getTranslatedText('Escribir una Reseña', 'Write a Review'),
    submitReview: getTranslatedText('Enviar Reseña', 'Submit Review'),
    verifiedPurchase: getTranslatedText('Compra Verificada', 'Verified Purchase'),
    weeksAgo: getTranslatedText('hace 2 semanas', '2 weeks ago'),
    views: getTranslatedText('vistas', 'views'),
    customerService: getTranslatedText('Servicio al Cliente', 'Customer Service'),
    contact: getTranslatedText('Contacto', 'Contact'),
    returns: getTranslatedText('Devoluciones', 'Returns'),
    privacyPolicy: getTranslatedText('Política de Privacidad', 'Privacy Policy'),
    terms: getTranslatedText('Términos y Condiciones', 'Terms & Conditions'),
    information: getTranslatedText('Información', 'Information'),
    aboutUs: getTranslatedText('Sobre Nosotros', 'About Us'),
    shipping: getTranslatedText('Envíos', 'Shipping'),
    payment: getTranslatedText('Métodos de Pago', 'Payment Methods'),
    faq: getTranslatedText('Preguntas Frecuentes', 'FAQ'),
    premiumAssurance: getTranslatedText('Garantía Premium', 'Premium Assurance'),
    expressDelivery: getTranslatedText('Entrega express • Autenticidad garantizada • Devoluciones sin complicaciones', 'Express delivery • Authenticity guaranteed • Hassle-free returns'),
    shoppingCart: getTranslatedText('Carrito de Compras', 'Shopping Cart'),
    wishlist: getTranslatedText('Lista de Deseos', 'Wishlist'),
    total: getTranslatedText('Total:', 'Total:'),
    proceedCheckout: getTranslatedText('Proceder al Pago', 'Proceed to Checkout'),
    remove: getTranslatedText('Eliminar', 'Remove'),
    qty: getTranslatedText('Cant:', 'Qty:'),
    premiumFashion: getTranslatedText('Moda premium seleccionada para el individuo exigente.', 'Premium fashion curated for the discerning individual.'),
    allRights: getTranslatedText('Todos los derechos reservados.', 'All rights reserved.'),
    noProducts: getTranslatedText('No se encontraron productos', 'No products found'),
    adjustSearch: getTranslatedText('Intenta ajustar tu búsqueda o filtros.', 'Try adjusting your search or filters.'),
    selectSize: getTranslatedText('Por favor selecciona una talla', 'Please select a size'),
    selectColor: getTranslatedText('Por favor selecciona un color', 'Please select a color'),
    yourCart: getTranslatedText('Tu carrito está vacío', 'Your cart is empty'),
    yourWishlist: getTranslatedText('Tu lista de deseos está vacía', 'Your wishlist is empty'),
    languageText: getTranslatedText('Idioma', 'Language')
  };

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-white font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 w-48 bg-gray-200 rounded mb-8"></div>
            <div className="flex flex-wrap gap-4 mb-8">
              {Array(4).fill().map((_, i) => (
                <div key={i} className="h-10 w-32 bg-gray-200 rounded-full"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array(8).fill().map((_, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <div className="h-64 bg-gray-200"></div>
                  <div className="p-4">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-white font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1 className="text-3xl font-light tracking-wider">
                SGT<span className="font-medium text-gray-800">world</span>
              </h1>
            </motion.div>
            
            {/* Settings Button */}
            <div className="flex items-center space-x-4 relative" ref={settingsRef}>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <Settings className="h-5 w-5" />
              </button>
              
              {/* Search Bar */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="hidden md:flex flex-1 max-w-lg"
              >
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder={getTranslatedText("Buscar productos premium...", "Search premium products...")}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-transparent bg-white text-gray-900"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </motion.div>

              {/* Wishlist and Cart Icons */}
              <div className="flex items-center space-x-2">
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
                  onClick={() => setIsWishlistOpen(true)}
                  className="flex items-center p-2 text-gray-600 hover:text-gray-800 transition-colors relative"
                >
                  <Heart className="h-6 w-6" />
                  {wishlistItems.length > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="absolute -top-1 -right-1 bg-gray-800 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
                    >
                      {wishlistItems.length}
                    </motion.span>
                  )}
                </motion.button>
                <motion.button
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                  onClick={() => setIsCartOpen(true)}
                  className="flex items-center p-2 text-gray-600 hover:text-gray-800 transition-colors relative"
                >
                  <ShoppingCart className="h-6 w-6" />
                  {getTotalItems() > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="absolute -top-1 -right-1 bg-gray-800 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
                    >
                      {getTotalItems()}
                    </motion.span>
                  )}
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Settings Popup */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed right-4 top-20 z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-64"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{filterOptions.languageText}</span>
                <button
                  onClick={toggleLanguage}
                  className="flex items-center space-x-2 text-sm px-3 py-1 bg-gray-100 rounded-full"
                >
                  <Globe className="h-4 w-4" />
                  <span>{language === 'es' ? 'ES' : 'EN'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Search */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        className="md:hidden px-4 py-3 bg-white border-b border-gray-200"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder={getTranslatedText("Buscar productos premium...", "Search premium products...")}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-transparent bg-white text-gray-900"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
      >
        <div className="flex flex-wrap gap-4 justify-center">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-black text-white'
                  : 'bg-white text-black border border-gray-300 hover:bg-gray-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Products Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.05, ease: "easeOut" }}
                whileHover={{ 
                  y: -4, 
                  transition: { duration: 0.2, ease: "easeOut" }
                }}
                whileTap={{ scale: 0.98 }}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col cursor-pointer"
                onClick={() => {
                  setSelectedProduct(product);
                  setSelectedSize('');
                  setSelectedColor('');
                  setQuantity(1);
                  setSelectedImageIndex(0);
                }}
              >
                <div className="relative h-64">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-4"
                    onError={(e) => {
                      e.target.src = 'https://placehold.co/400x400/000000/FFFFFF?text=Premium';
                    }}
                  />
                  {product.originalPrice > product.price && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="absolute top-3 left-3 bg-gray-800 text-white px-3 py-1.5 rounded-full text-xs font-medium"
                    >
                      -{(100 - (product.price / product.originalPrice) * 100).toFixed(0)}%
                    </motion.div>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToWishlist(product);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full transition-colors shadow-sm ${
                      wishlistItems.find(item => item.id === product.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white'
                    }`}
                  >
                    <Heart className="h-4 w-4" />
                  </motion.button>
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center mb-3">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-gray-800 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
                  </div>
                  
                  <h3 className="font-medium mb-2 line-clamp-2 text-sm min-h-12">{product.name}</h3>
                  <p className="text-xs text-gray-600 mb-3">{product.brand}</p>
                  
                  <div className="flex items-center justify-between mb-4 mt-auto">
                    <div className="flex items-center">
                      <span className="text-lg font-medium">${product.price}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-gray-500 line-through ml-2">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center py-12"
          >
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium mb-2">{filterOptions.noProducts}</h3>
            <p className="text-gray-600">{filterOptions.adjustSearch}</p>
          </motion.div>
        )}
      </motion.div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 overflow-y-auto"
            onClick={() => setSelectedProduct(null)}
          >
            <div className="absolute inset-0 bg-black bg-opacity-60" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative max-w-4xl mx-auto mt-8 mb-8 bg-white rounded-xl shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-medium">{selectedProduct.name}</h2>
                  <motion.button
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onClick={() => setSelectedProduct(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </motion.button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Product Images */}
                  <div className="space-y-4">
                    <div className="relative">
                      <img
                        src={selectedProduct.images ? selectedProduct.images[selectedImageIndex] : selectedProduct.image}
                        alt={selectedProduct.name}
                        className="w-full h-80 object-contain"
                        onError={(e) => {
                          e.target.src = 'https://placehold.co/600x600/000000/FFFFFF?text=Premium';
                        }}
                      />
                    </div>
                    {selectedProduct.images && (
                      <div className="flex gap-2 overflow-x-auto pb-2">
                        {selectedProduct.images.map((img, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedImageIndex(index)}
                            className={`flex-shrink-0 w-16 h-16 rounded border-2 ${
                              selectedImageIndex === index 
                                ? 'border-black' 
                                : 'border-gray-200'
                            }`}
                          >
                            <img
                              src={img}
                              alt={`View ${index + 1}`}
                              className="w-full h-full object-cover rounded"
                              onError={(e) => {
                                e.target.src = 'https://placehold.co/64x64/000000/FFFFFF?text=Img';
                              }}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {/* Product Details */}
                  <div className="space-y-6">
                    <div>
                      <p className="text-gray-600">{selectedProduct.brand}</p>
                      <div className="flex items-center mt-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-5 w-5 ${
                                i < Math.floor(selectedProduct.rating)
                                  ? 'text-gray-800 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 ml-2">({selectedProduct.reviews} {language === 'es' ? 'reseñas' : 'reviews'})</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <span className="text-2xl font-medium">${selectedProduct.price}</span>
                      {selectedProduct.originalPrice > selectedProduct.price && (
                        <span className="text-lg text-gray-500 line-through ml-3">${selectedProduct.originalPrice}</span>
                      )}
                    </div>
                    
                    {/* Size Selection */}
                    {selectedProduct.sizes && selectedProduct.sizes.length > 0 && (
                      <div>
                        <h3 className="text-sm font-medium mb-3">{filterOptions.size}</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.category === 'shoes' 
                            ? Array.from({length: 9}, (_, i) => i + 38).map((size) => (
                                <button
                                  key={size}
                                  onClick={() => setSelectedSize(size.toString())}
                                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    selectedSize === size.toString()
                                      ? 'bg-black text-white'
                                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                  }`}
                                >
                                  {size}
                                </button>
                              ))
                            : selectedProduct.sizes.map((size) => (
                                <button
                                  key={size}
                                  onClick={() => setSelectedSize(size)}
                                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    selectedSize === size
                                      ? 'bg-black text-white'
                                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                  }`}
                                >
                                  {size}
                                </button>
                              ))
                          }
                        </div>
                      </div>
                    )}
                    
                    {/* Color Selection */}
                    {selectedProduct.colors && selectedProduct.colors.length > 0 && (
                      <div>
                        <h3 className="text-sm font-medium mb-3">{filterOptions.color}</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.colors.map((color) => (
                            <button
                              key={color}
                              onClick={() => setSelectedColor(color)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                selectedColor === color
                                  ? 'bg-black text-white'
                                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                              }`}
                            >
                              {color}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Quantity Selection */}
                    <div>
                      <h3 className="text-sm font-medium mb-3">{filterOptions.quantity}</h3>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                        >
                          -
                        </button>
                        <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    
                    {/* Product Description */}
                    <div>
                      <h3 className="text-sm font-medium mb-2">{filterOptions.description}</h3>
                      <p className="text-gray-600 text-sm">{selectedProduct.description}</p>
                    </div>
                    
                    {/* Product Details */}
                    <div>
                      <h3 className="text-sm font-medium mb-2">{filterOptions.details}</h3>
                      <ul className="text-gray-600 text-sm space-y-1">
                        {selectedProduct.details.map((detail, index) => (
                          <li key={index}>• {detail}</li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <motion.button
                        whileHover={{ backgroundColor: '#1a1a1a' }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        onClick={() => {
                          if (!selectedSize && selectedProduct.sizes && selectedProduct.sizes.length > 0) {
                            alert(filterOptions.selectSize);
                            return;
                          }
                          if (!selectedColor && selectedProduct.colors && selectedProduct.colors.length > 0) {
                            alert(filterOptions.selectColor);
                            return;
                          }
                          addToCart(selectedProduct);
                          setSelectedProduct(null);
                        }}
                        className="flex-1 bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition-colors"
                        disabled={
                          (!selectedSize && selectedProduct.sizes && selectedProduct.sizes.length > 0) ||
                          (!selectedColor && selectedProduct.colors && selectedProduct.colors.length > 0)
                        }
                      >
                        {filterOptions.addToCart}
                      </motion.button>
                      <motion.button
                        whileHover={{ backgroundColor: '#1a1a1a' }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="px-6 bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition-colors"
                      >
                        {filterOptions.buyNow}
                      </motion.button>
                    </div>
                    
                    {/* Wishlist Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      onClick={() => {
                        addToWishlist(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      className={`flex items-center justify-center w-full py-2 rounded-lg font-medium transition-colors ${
                        wishlistItems.find(item => item.id === selectedProduct.id)
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                      }`}
                    >
                      <Heart className="h-4 w-4 mr-2" />
                      {wishlistItems.find(item => item.id === selectedProduct.id)
                        ? getTranslatedText('En lista de deseos', 'In Wishlist')
                        : getTranslatedText('Añadir a lista de deseos', 'Add to Wishlist')}
                    </motion.button>
                  </div>
                </div>
                
                {/* Reviews Section */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-medium">{filterOptions.reviews}</h3>
                    <button className="flex items-center text-gray-600 hover:text-black transition-colors">
                      <MessageCircle className="h-5 w-5 mr-2" />
                      {filterOptions.writeReview}
                    </button>
                  </div>
                  
                  {/* Review Form */}
                  <div className="bg-gray-50 p-6 rounded-lg mb-8">
                    <h4 className="font-medium mb-4">{filterOptions.writeReview}</h4>
                    <div className="flex items-center mb-4">
                      <span className="text-sm text-gray-600 mr-4">
                        {getTranslatedText('Valoración:', 'Rating:')}
                      </span>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setReviewRating(star)}
                            className="text-2xl"
                          >
                            <Star
                              className={`h-6 w-6 ${
                                star <= reviewRating
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder={getTranslatedText("Comparte tus pensamientos sobre este producto...", "Share your thoughts about this product...")}
                      className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-gray-800 focus:border-transparent bg-white text-gray-900"
                      rows="4"
                    />
                    <div className="flex justify-end mt-4">
                      <motion.button
                        whileHover={{ backgroundColor: '#1a1a1a' }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        onClick={handleAddReview}
                        className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                        disabled={!reviewText.trim()}
                      >
                        {filterOptions.submitReview}
                      </motion.button>
                    </div>
                  </div>
                  
                  {/* Existing Reviews */}
                  <div className="space-y-6">
                    {Array.from({ length: Math.min(3, selectedProduct.reviews) }).map((_, index) => (
                      <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                        <div className="flex items-center mb-3">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < Math.floor(selectedProduct.rating)
                                    ? 'text-gray-800 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600 ml-2">{filterOptions.verifiedPurchase}</span>
                        </div>
                        <p className="text-gray-700 text-sm">
                          {language === 'es' 
                            ? "Calidad excepcional y ajuste perfecto. El material se siente premium y el diseño es atemporal. Recomiendo altamente este producto a cualquiera que busque moda de lujo." 
                            : "Exceptional quality and fits perfectly. The material feels premium and the design is timeless. Highly recommend this product to anyone looking for luxury fashion."
                          }
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xs text-gray-500">
                            {language === 'es' ? 'John D. • hace 2 semanas' : 'John D. • 2 weeks ago'}
                          </span>
                          <div className="flex items-center text-gray-500">
                            <Eye className="h-4 w-4 mr-1" />
                            <span className="text-xs">124 {filterOptions.views}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wishlist Sidebar */}
      <AnimatePresence>
        {isWishlistOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 overflow-hidden"
            onClick={() => setIsWishlistOpen(false)}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40" />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                  <h2 className="text-lg font-medium">{filterOptions.wishlist}</h2>
                  <motion.button
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onClick={() => setIsWishlistOpen(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </motion.button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6">
                  {wishlistItems.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="text-center py-8"
                    >
                      <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-600">{filterOptions.yourWishlist}</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="space-y-4"
                    >
                      {wishlistItems.map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
                          className="flex gap-4"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-contain p-2 rounded border border-gray-200"
                            onError={(e) => {
                              e.target.src = 'https://placehold.co/64x64/000000/FFFFFF?text=Item';
                            }}
                          />
                          <div className="flex-1">
                            <h3 className="font-medium text-sm line-clamp-2">{item.name}</h3>
                            <p className="text-gray-800 font-medium">${item.price}</p>
                            <div className="flex items-center justify-between mt-2">
                              <motion.button
                                whileHover={{ backgroundColor: '#1a1a1a' }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                onClick={() => {
                                  addToCart(item);
                                  setIsWishlistOpen(false);
                                }}
                                className="text-xs bg-black text-white px-2 py-1 rounded"
                              >
                                {getTranslatedText('Comprar', 'Buy')}
                              </motion.button>
                              <motion.button
                                whileHover={{ color: '#ef4444' }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                onClick={() => removeFromWishlist(item.id)}
                                className="text-red-500 hover:text-red-700 text-xs font-medium"
                              >
                                {filterOptions.remove}
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shopping Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 overflow-hidden"
            onClick={() => setIsCartOpen(false)}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40" />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                  <h2 className="text-lg font-medium">{filterOptions.shoppingCart}</h2>
                  <motion.button
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onClick={() => setIsCartOpen(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </motion.button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6">
                  {cartItems.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="text-center py-8"
                    >
                      <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-600">{filterOptions.yourCart}</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="space-y-4"
                    >
                      {cartItems.map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
                          className="flex gap-4"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-contain p-2 rounded border border-gray-200"
                            onError={(e) => {
                              e.target.src = 'https://placehold.co/64x64/000000/FFFFFF?text=Item';
                            }}
                          />
                          <div className="flex-1">
                            <h3 className="font-medium text-sm line-clamp-2">{item.name}</h3>
                            <p className="text-gray-800 font-medium">${item.price}</p>
                            {(item.selectedSize || item.selectedColor) && (
                              <p className="text-xs text-gray-600">
                                {item.selectedSize && `Talla: ${item.selectedSize}`}
                                {item.selectedColor && ` ${item.selectedSize ? '• ' : ''}Color: ${item.selectedColor}`}
                              </p>
                            )}
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-gray-600">
                                {filterOptions.qty} {item.quantity}
                              </span>
                              <motion.button
                                whileHover={{ color: '#ef4444' }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-500 hover:text-red-700 text-xs font-medium"
                              >
                                {filterOptions.remove}
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>
                
                {cartItems.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                    className="border-t border-gray-200 p-6"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-medium">{filterOptions.total}</span>
                      <span className="text-xl font-medium">${getTotalPrice().toFixed(2)}</span>
                    </div>
                    <motion.button
                      whileHover={{ 
                        backgroundColor: '#1a1a1a', 
                        y: -2,
                        transition: { duration: 0.2, ease: "easeOut" }
                      }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="w-full bg-black hover:bg-gray-800 text-white py-3.5 rounded-lg font-light tracking-wide transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      {filterOptions.proceedCheckout}
                    </motion.button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
        className="bg-black text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-light tracking-wider mb-4">
                SGT<span className="font-medium">world</span>
              </h3>
              <p className="text-gray-400">{filterOptions.premiumFashion}</p>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-gray-300">{filterOptions.customerService}</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">{filterOptions.contact}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{filterOptions.returns}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{filterOptions.privacyPolicy}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{filterOptions.terms}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-gray-300">{filterOptions.information}</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">{filterOptions.aboutUs}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{filterOptions.shipping}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{filterOptions.payment}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{filterOptions.faq}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-gray-300">{filterOptions.premiumAssurance}</h4>
              <div className="flex space-x-4 text-gray-400">
                <Truck className="h-6 w-6" />
                <Shield className="h-6 w-6" />
                <RotateCcw className="h-6 w-6" />
              </div>
              <p className="text-xs text-gray-500 mt-2">{filterOptions.expressDelivery}</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; 2025 SGTworld. {filterOptions.allRights}</p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default App;
