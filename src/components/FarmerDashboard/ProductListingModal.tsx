import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Camera, 
  Upload, 
  Leaf, 
  Sparkles, 
  Check, 
  AlertCircle, 
  Info,
  Calendar,
  Layers,
  MapPin,
  ChevronRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Category, ProductGrade } from '../../types';

interface PresetCrop {
  name: string;
  category: Category;
  unit: string;
  defaultPrice: number;
  marketMiddlemanPrice: number;
  sampleImages: string[];
  description: string;
  tags: string[];
}

const PRESET_CROPS: PresetCrop[] = [
  {
    name: 'Nashik Red Onions (Export Grade)',
    category: 'vegetables',
    unit: 'kg',
    defaultPrice: 32,
    marketMiddlemanPrice: 48,
    sampleImages: [
      'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Crisp, pungent red onions sorted and sun-cured for optimal shelf life.',
    tags: ['Sun-Cured', 'Chemical-Free', 'Export Grade']
  },
  {
    name: 'Vine-Ripened Organic Tomatoes',
    category: 'vegetables',
    unit: 'kg',
    defaultPrice: 40,
    marketMiddlemanPrice: 65,
    sampleImages: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Naturally ripened on vines without artificial ethylene spraying.',
    tags: ['Vine Ripened', 'Zero Carbide', 'Sweet & Juicy']
  },
  {
    name: 'Farm-Fresh Green Capsicum',
    category: 'vegetables',
    unit: 'kg',
    defaultPrice: 55,
    marketMiddlemanPrice: 85,
    sampleImages: [
      'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Crisp green bell peppers harvested fresh with morning dew.',
    tags: ['Polyhouse Fresh', 'Crisp']
  },
  {
    name: 'Ratnagiri Alphonso Mangoes (GI Tag)',
    category: 'fruits',
    unit: 'dozen',
    defaultPrice: 650,
    marketMiddlemanPrice: 950,
    sampleImages: [
      'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80'
    ],
    description: 'Authentic Ratnagiri orchard king of mangoes, grass-hay ripened.',
    tags: ['GI Tagged', 'Hay Ripened', 'Aroma Rich']
  },
  {
    name: 'Pure Raw Mustard Honey (Unprocessed)',
    category: 'honey_organics',
    unit: '500g jar',
    defaultPrice: 320,
    marketMiddlemanPrice: 490,
    sampleImages: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80'
    ],
    description: '100% Raw unprocessed honey straight from apiary boxes in organic fields.',
    tags: ['Unpasteurized', 'Raw Bee Pollen', 'No Added Sugar']
  }
];

export const ProductListingModal: React.FC = () => {
  const { isListingModalOpen, setIsListingModalOpen, addProduct, currentUser, showNotification } = useApp();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('vegetables');
  const [description, setDescription] = useState('');
  const [pricePerUnit, setPricePerUnit] = useState<number>(45);
  const [marketMiddlemanPrice, setMarketMiddlemanPrice] = useState<number>(70);
  const [unit, setUnit] = useState('kg');
  const [availableQuantity, setAvailableQuantity] = useState<number>(200);
  const [isOrganic, setIsOrganic] = useState(true);
  const [grade, setGrade] = useState<ProductGrade>('Grade A+ (Premium Export)');
  const [harvestDate, setHarvestDate] = useState('Harvested Today Morning (6:00 AM)');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80'
  ]);
  const [tagsInput, setTagsInput] = useState('Zero Chemical, Direct Farm, 100% Fresh');
  const [isUploading, setIsUploading] = useState(false);

  if (!isListingModalOpen) return null;

  const handleApplyPreset = (preset: PresetCrop) => {
    setTitle(preset.name);
    setCategory(preset.category);
    setUnit(preset.unit);
    setPricePerUnit(preset.defaultPrice);
    setMarketMiddlemanPrice(preset.marketMiddlemanPrice);
    setDescription(preset.description);
    setImages(preset.sampleImages);
    setTagsInput(preset.tags.join(', '));
    showNotification(`Applied preset: ${preset.name}`);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const newImages: string[] = [];

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          newImages.push(reader.result);
          if (newImages.length === files.length) {
            setImages((prev) => [...newImages, ...prev]);
            setIsUploading(false);
            showNotification(`📸 ${files.length} field photo(s) added!`);
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleCameraSnap = () => {
    const farmPics = [
      'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80'
    ];
    const randomPic = farmPics[Math.floor(Math.random() * farmPics.length)];
    setImages((prev) => [randomPic, ...prev]);
    showNotification('📸 Harvest photo captured!');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || images.length === 0) {
      showNotification('Please enter a crop title and at least 1 photo.');
      return;
    }

    const calculatedMiddlemanPayout = Math.round(pricePerUnit * 0.62);

    addProduct({
      farmerId: currentUser.id,
      farmerName: currentUser.name,
      farmName: currentUser.farmDetails?.farmName || `${currentUser.name}'s Farm`,
      title: title.trim(),
      category,
      description: description.trim() || `Fresh, direct from ${currentUser.name}'s estate in ${currentUser.location}. 100% natural.`,
      pricePerUnit: Number(pricePerUnit),
      marketMiddlemanPrice: Number(marketMiddlemanPrice) || Math.round(pricePerUnit * 1.5),
      middlemanFarmerPayout: calculatedMiddlemanPayout,
      unit,
      availableQuantity: Number(availableQuantity),
      images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80'],
      isOrganic,
      grade,
      harvestDate: harvestDate.trim() || 'Harvested Today Morning',
      location: currentUser.location,
      distanceKm: Math.floor(Math.random() * 25) + 4,
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean)
    });

    setIsListingModalOpen(false);
  };

  const estimatedExtraProfitPerUnit = Math.max(0, pricePerUnit - Math.round(pricePerUnit * 0.62));
  const estimatedTotalExtraGain = estimatedExtraProfitPerUnit * availableQuantity;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-[32px] shadow-2xl border border-[#E5E2D9] w-full max-w-3xl overflow-hidden my-6 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1B2A16] to-[#2D332A] text-white p-5 sm:p-6 relative shrink-0">
            <button
              onClick={() => setIsListingModalOpen(false)}
              className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E5E2D9] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 text-[#D4A373] text-xs font-bold uppercase tracking-wider mb-1">
              <Camera className="w-4 h-4" />
              <span>Easy Direct Listing</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif">Post Fresh Produce Directly</h2>
            <p className="text-xs text-[#E5E2D9] mt-0.5">
              Take a field photo, set your direct price, and bypass middleman broker fees completely.
            </p>
          </div>

          {/* Body */}
          <div className="overflow-y-auto p-5 sm:p-6 space-y-6 flex-1 bg-[#F9F7F2]">
            {/* 1-Click Crop Presets */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1B2A16] uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
                  ⚡ Quick Auto-Fill Templates:
                </span>
                <span className="text-[11px] text-[#7C7A74]">Click to populate fields</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {PRESET_CROPS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white hover:bg-[#F5F5F0] text-[#1B2A16] border border-[#E5E2D9] whitespace-nowrap transition cursor-pointer shadow-sm"
                  >
                    + {preset.name}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Photo Upload Section */}
              <div className="bg-white p-4 sm:p-5 rounded-[24px] border border-[#E5E2D9] space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#1B2A16] uppercase tracking-wider flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-[#4A6741]" />
                    <span>Field & Crop Photos *</span>
                  </label>
                  <span className="text-[11px] text-[#7C7A74]">Customers love authentic field shots</span>
                </div>

                {/* Upload Actions */}
                <div className="flex flex-wrap gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handlePhotoUpload}
                    multiple
                    accept="image/*"
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 min-w-[140px] bg-[#F5F5F0] hover:bg-white border-2 border-dashed border-[#E5E2D9] hover:border-[#4A6741] text-[#1B2A16] py-3 px-4 rounded-[20px] text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-[#4A6741]" />
                    <span>Upload From Device</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCameraSnap}
                    className="bg-[#4A6741] hover:bg-[#3d5536] text-white py-3 px-4 rounded-full text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-md shadow-[#4A674120]"
                  >
                    <Camera className="w-4 h-4 text-[#D4A373]" />
                    <span>Snap Farm Photo</span>
                  </button>
                </div>

                {/* Photo Previews */}
                <div className="flex items-center gap-2 overflow-x-auto pt-2">
                  {images.map((img, index) => (
                    <div key={index} className="relative w-20 h-20 rounded-[18px] overflow-hidden border-2 border-[#E5E2D9] group shrink-0">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setImages(images.filter((_, i) => i !== index))}
                        className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-1 opacity-80 hover:opacity-100 transition"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Crop Title & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#1B2A16] uppercase tracking-wider mb-1">
                    Crop / Produce Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Organic Gala Apples / Fresh Young Broccoli"
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E5E2D9] text-xs font-medium bg-white focus:outline-none focus:border-[#4A6741]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1B2A16] uppercase tracking-wider mb-1">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E5E2D9] text-xs font-medium bg-white focus:outline-none focus:border-[#4A6741]"
                  >
                    <option value="vegetables">🥦 Vegetables</option>
                    <option value="fruits">🍎 Orchard Fruits</option>
                    <option value="grains">🌾 Grains & Flours</option>
                    <option value="dairy">🥛 Dairy & Cold Pressed Oils</option>
                    <option value="herbs">🌿 Herbs & Spices</option>
                    <option value="honey_organics">🍯 Raw Honey & Organics</option>
                  </select>
                </div>
              </div>

              {/* Pricing & Middleman Advantage Calculation */}
              <div className="bg-white p-4 sm:p-5 rounded-[24px] border border-[#E5E2D9] space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#1B2A16] uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#4A6741]" />
                    <span>Transparent Direct Pricing</span>
                  </p>
                  <span className="text-[11px] text-[#4A6741] font-bold">100% Goes To You</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#1B2A16] mb-1">
                      Your Direct Price (₹) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#7C7A74]">₹</span>
                      <input
                        type="number"
                        required
                        min="1"
                        value={pricePerUnit}
                        onChange={(e) => setPricePerUnit(Number(e.target.value))}
                        className="w-full pl-7 pr-3 py-2 rounded-xl border border-[#E5E2D9] text-xs font-bold text-[#1B2A16] bg-[#F5F5F0]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#1B2A16] mb-1">
                      Selling Unit
                    </label>
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E5E2D9] text-xs font-semibold bg-[#F5F5F0]"
                    >
                      <option value="kg">Per kg</option>
                      <option value="unit">Per unit / piece</option>
                      <option value="dozen">Per dozen</option>
                      <option value="crate (20kg)">Per crate (20kg)</option>
                      <option value="500g jar">Per 500g jar</option>
                      <option value="liter">Per liter</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#1B2A16] mb-1">
                      Available Stock ({unit})
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={availableQuantity}
                      onChange={(e) => setAvailableQuantity(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-[#E5E2D9] text-xs font-bold text-[#1B2A16] bg-[#F5F5F0]"
                    />
                  </div>
                </div>

                {/* Direct Profit Calculation Highlight */}
                <div className="bg-[#F5F5F0] p-3.5 rounded-[20px] border border-[#E5E2D9] text-xs space-y-1 text-[#2D332A]">
                  <div className="flex justify-between">
                    <span>Traditional Mandi Broker Payout:</span>
                    <span className="text-[#7C7A74] line-through font-mono">₹{Math.round(pricePerUnit * 0.62)}/{unit}</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#1B2A16]">
                    <span>Your Direct Direct Gain:</span>
                    <span className="text-[#4A6741] font-mono font-extrabold">+₹{estimatedExtraProfitPerUnit}/{unit} more</span>
                  </div>
                  <div className="pt-1.5 border-t border-[#E5E2D9] flex justify-between font-extrabold text-[#1B2A16]">
                    <span>Total Extra Pocket Profit on this batch:</span>
                    <span className="text-sm font-serif text-[#4A6741]">₹{(estimatedTotalExtraGain || 0).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Description & Tags */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#1B2A16] uppercase tracking-wider mb-1">
                    Harvest & Quality Notes for Customers
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. Picked freshly at dawn. Rich natural aroma and zero synthetic fertilizers used."
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E5E2D9] text-xs font-medium bg-white focus:outline-none focus:border-[#4A6741]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#1B2A16] uppercase tracking-wider mb-1">
                      Harvest Timestamp
                    </label>
                    <input
                      type="text"
                      value={harvestDate}
                      onChange={(e) => setHarvestDate(e.target.value)}
                      placeholder="e.g. Harvested Today Morning (6:00 AM)"
                      className="w-full px-4 py-2 rounded-xl border border-[#E5E2D9] text-xs font-medium bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1B2A16] uppercase tracking-wider mb-1">
                      Farming Method
                    </label>
                    <div className="flex items-center gap-3 pt-2">
                      <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isOrganic}
                          onChange={(e) => setIsOrganic(e.target.checked)}
                          className="rounded text-[#4A6741] focus:ring-[#4A6741] w-4 h-4"
                        />
                        <span>100% Certified Organic</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsListingModalOpen(false)}
                  className="px-5 py-2.5 rounded-full text-xs font-bold text-[#7C7A74] hover:bg-[#E5E2D9]/50 transition cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-[#4A6741] hover:bg-[#3d5536] text-white font-bold px-8 py-2.5 rounded-full text-xs sm:text-sm shadow-lg shadow-[#4A674120] transition flex items-center gap-2 active:scale-95 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#D4A373]" />
                  <span>Publish Direct Harvest</span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
