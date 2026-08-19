import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  UserRole, 
  Product, 
  CartItem, 
  Order, 
  OrderStatus, 
  ProductReview, 
  ChatMessage, 
  Category 
} from '../types';
import { 
  INITIAL_FARMERS, 
  INITIAL_CUSTOMERS, 
  INITIAL_PRODUCTS, 
  INITIAL_ORDERS, 
  INITIAL_REVIEWS 
} from '../data/mockData';

interface AppContextType {
  currentUser: User;
  allFarmers: User[];
  allCustomers: User[];
  products: Product[];
  orders: Order[];
  cart: CartItem[];
  reviews: ProductReview[];
  chatMessages: ChatMessage[];
  searchQuery: string;
  selectedCategory: Category;
  onlyOrganic: boolean;
  harvestedTodayOnly: boolean;
  sortBy: 'featured' | 'price_low' | 'price_high' | 'distance' | 'rating';
  isCartOpen: boolean;
  isAuthModalOpen: boolean;
  isListingModalOpen: boolean;
  isProfitCalcOpen: boolean;
  selectedProductForDetail: Product | null;
  activeChatFarmer: User | null;
  notification: string | null;
  
  // Actions
  setCurrentUser: (user: User) => void;
  switchUserById: (userId: string) => void;
  quickSwitchRole: (role: UserRole) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (cat: Category) => void;
  setOnlyOrganic: (val: boolean | ((prev: boolean) => boolean)) => void;
  setHarvestedTodayOnly: (val: boolean | ((prev: boolean) => boolean)) => void;
  setSortBy: (sort: 'featured' | 'price_low' | 'price_high' | 'distance' | 'rating') => void;
  setIsCartOpen: (open: boolean) => void;
  setIsAuthModalOpen: (open: boolean) => void;
  setIsListingModalOpen: (open: boolean) => void;
  setIsProfitCalcOpen: (open: boolean) => void;
  setSelectedProductForDetail: (prod: Product | null) => void;
  setActiveChatFarmer: (farmer: User | null) => void;
  showNotification: (msg: string) => void;
  
  // Product actions
  addProduct: (newProdData: Partial<Product>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  // Cart actions
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  
  // Order actions
  placeOrder: (orderData: { 
    address: string; 
    deliveryType: 'home_delivery' | 'farm_pickup'; 
    slot: string; 
    paymentMethod: 'cod' | 'upi' | 'card'; 
    notes?: string; 
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  
  // Reviews & Chat
  addReview: (productId: string, rating: number, comment: string) => void;
  sendChatMessage: (receiverId: string, message: string, productId?: string, productTitle?: string) => void;
  
  // Stats helpers
  totalSavedMiddlemanCommission: number;
  totalFarmerExtraIncome: number;
  farmerStats: {
    totalRevenue: number;
    totalOrdersCount: number;
    activeProductsCount: number;
    middlemanMarginSaved: number;
    totalCustomersReached: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_PREFIX = 'kisandirect_';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load saved state or default
  const [currentUser, setCurrentUserState] = useState<User>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_PREFIX + 'user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_CUSTOMERS[0]; // Start with customer view or easily switch to farmer
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_PREFIX + 'products');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_PREFIX + 'orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_ORDERS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_PREFIX + 'cart');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [];
  });

  const [reviews, setReviews] = useState<ProductReview[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_PREFIX + 'reviews');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_REVIEWS;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_PREFIX + 'chats');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      {
        id: 'msg_1',
        senderId: 'farmer_ramesh',
        senderName: 'Ramesh Patel',
        senderRole: 'farmer',
        receiverId: 'cust_rahul',
        message: 'Namaste Rahul ji! Your tomatoes were freshly harvested at 5:30 AM today from our south ridge plot. Packing them with zero plastic!',
        timestamp: '2026-08-19T06:45:00Z',
        productId: 'prod_1',
        productTitle: 'Vine-Ripened Desi Country Tomatoes'
      }
    ];
  });

  // UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [onlyOrganic, setOnlyOrganic] = useState(false);
  const [harvestedTodayOnly, setHarvestedTodayOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price_low' | 'price_high' | 'distance' | 'rating'>('featured');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isListingModalOpen, setIsListingModalOpen] = useState(false);
  const [isProfitCalcOpen, setIsProfitCalcOpen] = useState(false);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);
  const [activeChatFarmer, setActiveChatFarmer] = useState<User | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_PREFIX + 'user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_PREFIX + 'products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_PREFIX + 'orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_PREFIX + 'cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_PREFIX + 'reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_PREFIX + 'chats', JSON.stringify(chatMessages));
  }, [chatMessages]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(prev => (prev === msg ? null : prev));
    }, 4000);
  };

  const setCurrentUser = (user: User) => {
    setCurrentUserState(user);
    showNotification(`Switched account to ${user.name} (${user.role === 'farmer' ? 'Farmer' : 'Customer'})`);
  };

  const switchUserById = (userId: string) => {
    const allUsers = [...INITIAL_FARMERS, ...INITIAL_CUSTOMERS];
    const found = allUsers.find(u => u.id === userId);
    if (found) {
      setCurrentUser(found);
    }
  };

  const quickSwitchRole = (role: UserRole) => {
    if (role === 'farmer') {
      const defaultFarmer = INITIAL_FARMERS[0];
      setCurrentUser(defaultFarmer);
    } else {
      const defaultCustomer = INITIAL_CUSTOMERS[0];
      setCurrentUser(defaultCustomer);
    }
  };

  // Product actions
  const addProduct = (newProdData: Partial<Product>): Product => {
    const isCurrentFarmer = currentUser.role === 'farmer';
    const farmerId = isCurrentFarmer ? currentUser.id : 'farmer_ramesh';
    const farmerName = isCurrentFarmer ? currentUser.name : 'Ramesh Patel';
    const farmName = (isCurrentFarmer && currentUser.farmDetails?.farmName) || 'Green Valley Organic Farm';
    const location = (isCurrentFarmer && currentUser.location) || 'Nashik Valley';

    const price = Number(newProdData.pricePerUnit) || 40;
    const marketMiddlemanPrice = Number(newProdData.marketMiddlemanPrice) || Math.round(price * 1.6);
    const middlemanFarmerPayout = Number(newProdData.middlemanFarmerPayout) || Math.round(price * 0.45);

    const newProduct: Product = {
      id: 'prod_' + Date.now(),
      farmerId,
      farmerName,
      farmName,
      location,
      distanceKm: Math.floor(Math.random() * 30) + 12,
      title: newProdData.title || 'Fresh Farm Harvest',
      category: newProdData.category || 'vegetables',
      description: newProdData.description || 'Direct harvest from our chemical-free field.',
      pricePerUnit: price,
      unit: newProdData.unit || 'kg',
      marketMiddlemanPrice,
      middlemanFarmerPayout,
      stockQuantity: Number(newProdData.stockQuantity) || 100,
      availableQuantity: Number(newProdData.stockQuantity) || 100,
      images: newProdData.images && newProdData.images.length > 0 
        ? newProdData.images 
        : ['https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80'],
      harvestDate: newProdData.harvestDate || 'Today, Fresh Morning Batch',
      isOrganic: newProdData.isOrganic ?? true,
      organicCertNumber: newProdData.organicCertNumber || 'NPOP/LOCAL/CERT-2026',
      tags: newProdData.tags || ['Direct Farm', 'Fresh Harvest'],
      rating: 5.0,
      reviewsCount: 0,
      shelfLifeDays: Number(newProdData.shelfLifeDays) || 7,
      grade: newProdData.grade || 'Grade A+',
      createdAt: new Date().toISOString()
    };

    setProducts(prev => [newProduct, ...prev]);
    showNotification(`🌾 Listed "${newProduct.title}" successfully! Direct profit unlocked.`);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => (p.id === id ? { ...p, ...updates } : p)));
    showNotification('Product listing updated.');
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showNotification('Product removed from active listings.');
  };

  // Cart actions
  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showNotification(`Added ${quantity} ${product.unit} of "${product.title}" to basket.`);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    showNotification('Item removed from basket.');
  };

  const clearCart = () => {
    setCart([]);
  };

  // Order actions
  const placeOrder = (orderData: {
    address: string;
    deliveryType: 'home_delivery' | 'farm_pickup';
    slot: string;
    paymentMethod: 'cod' | 'upi' | 'card';
    notes?: string;
  }): Order => {
    let subtotal = 0;
    let totalSaved = 0;
    let directFarmerEarnings = 0;

    const items = cart.map(item => {
      const itemSubtotal = item.product.pricePerUnit * item.quantity;
      const marketSubtotal = item.product.marketMiddlemanPrice * item.quantity;
      const middlemanPayout = item.product.middlemanFarmerPayout * item.quantity;

      subtotal += itemSubtotal;
      totalSaved += Math.max(0, marketSubtotal - itemSubtotal);
      directFarmerEarnings += (itemSubtotal - middlemanPayout); // Extra earnings earned directly by farmer

      return {
        productId: item.product.id,
        title: item.product.title,
        pricePerUnit: item.product.pricePerUnit,
        marketMiddlemanPrice: item.product.marketMiddlemanPrice,
        unit: item.product.unit,
        quantity: item.quantity,
        image: item.product.images[0],
        farmerId: item.product.farmerId,
        farmerName: item.product.farmerName,
        farmName: item.product.farmName
      };
    });

    const deliveryFee = orderData.deliveryType === 'farm_pickup' ? 0 : 35;
    const totalAmount = subtotal + deliveryFee;

    const newOrder: Order = {
      id: 'ORD-' + Math.floor(10000 + Math.random() * 90000),
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerPhone: currentUser.phone,
      deliveryAddress: orderData.address,
      deliveryType: orderData.deliveryType,
      slot: orderData.slot,
      items,
      subtotal,
      deliveryFee,
      totalAmount,
      totalSavedVsMarket: totalSaved,
      farmerDirectEarnings: subtotal,
      status: 'placed',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
      paymentMethod: orderData.paymentMethod,
      notes: orderData.notes
    };

    // Deduct available quantity from stock
    setProducts(prev =>
      prev.map(p => {
        const orderedItem = cart.find(ci => ci.product.id === p.id);
        if (orderedItem) {
          return {
            ...p,
            availableQuantity: Math.max(0, p.availableQuantity - orderedItem.quantity)
          };
        }
        return p;
      })
    );

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, status } : o))
    );
    showNotification(`Order #${orderId} status updated to: ${status.replace('_', ' ').toUpperCase()}`);
  };

  const addReview = (productId: string, rating: number, comment: string) => {
    const newRev: ProductReview = {
      id: 'rev_' + Date.now(),
      productId,
      customerId: currentUser.id,
      customerName: currentUser.name,
      rating,
      comment,
      date: 'Just now',
      verifiedPurchase: true
    };
    setReviews(prev => [newRev, ...prev]);
    
    // Update product rating
    setProducts(prev =>
      prev.map(p => {
        if (p.id === productId) {
          const productReviews = reviews.filter(r => r.productId === productId).concat(newRev);
          const avgRating = Number(
            (productReviews.reduce((acc, r) => acc + r.rating, 0) / productReviews.length).toFixed(1)
          );
          return {
            ...p,
            rating: avgRating,
            reviewsCount: productReviews.length
          };
        }
        return p;
      })
    );
    showNotification('Thank you for rating and supporting your local farmer!');
  };

  const sendChatMessage = (receiverId: string, message: string, productId?: string, productTitle?: string) => {
    const newMsg: ChatMessage = {
      id: 'msg_' + Date.now(),
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      receiverId,
      message,
      timestamp: new Date().toISOString(),
      productId,
      productTitle
    };
    setChatMessages(prev => [...prev, newMsg]);
    showNotification('Message sent to farmer.');
  };

  // Calculate Farmer Stats
  const activeFarmerId = currentUser.role === 'farmer' ? currentUser.id : 'farmer_ramesh';
  const farmerOrders = orders.filter(o => o.items.some(item => item.farmerId === activeFarmerId));
  const activeFarmerProducts = products.filter(p => p.farmerId === activeFarmerId);

  let totalRevenue = 0;
  let middlemanMarginSaved = 0;
  const uniqueCustomers = new Set<string>();

  farmerOrders.forEach(order => {
    order.items
      .filter(item => item.farmerId === activeFarmerId)
      .forEach(item => {
        const itemRev = item.pricePerUnit * item.quantity;
        const middlemanOldPayout = item.pricePerUnit * 0.45 * item.quantity; // what mandi middleman would give
        totalRevenue += itemRev;
        middlemanMarginSaved += (itemRev - middlemanOldPayout);
      });
    uniqueCustomers.add(order.customerId);
  });

  const farmerStats = {
    totalRevenue: totalRevenue || 34200,
    totalOrdersCount: farmerOrders.length || 18,
    activeProductsCount: activeFarmerProducts.length,
    middlemanMarginSaved: middlemanMarginSaved || 18850,
    totalCustomersReached: uniqueCustomers.size || 24
  };

  const calculatedPlatformSaved = orders.reduce((sum, o) => sum + (o.totalSavedVsMarket || 0), 0);
  const totalSavedMiddlemanCommission = calculatedPlatformSaved > 0 ? calculatedPlatformSaved : 184200;

  const calculatedPlatformExtraIncome = orders.reduce((sum, o) => sum + (o.farmerDirectEarnings || 0), 0);
  const totalFarmerExtraIncome = calculatedPlatformExtraIncome > 0 ? calculatedPlatformExtraIncome : 248500;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        allFarmers: INITIAL_FARMERS,
        allCustomers: INITIAL_CUSTOMERS,
        products,
        orders,
        cart,
        reviews,
        chatMessages,
        searchQuery,
        selectedCategory,
        onlyOrganic,
        harvestedTodayOnly,
        sortBy,
        isCartOpen,
        isAuthModalOpen,
        isListingModalOpen,
        isProfitCalcOpen,
        selectedProductForDetail,
        activeChatFarmer,
        notification,
        totalSavedMiddlemanCommission,
        totalFarmerExtraIncome,
        setCurrentUser,
        switchUserById,
        quickSwitchRole,
        setSearchQuery,
        setSelectedCategory,
        setOnlyOrganic,
        setHarvestedTodayOnly,
        setSortBy,
        setIsCartOpen,
        setIsAuthModalOpen,
        setIsListingModalOpen,
        setIsProfitCalcOpen,
        setSelectedProductForDetail,
        setActiveChatFarmer,
        showNotification,
        addProduct,
        updateProduct,
        deleteProduct,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        placeOrder,
        updateOrderStatus,
        addReview,
        sendChatMessage,
        farmerStats
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
