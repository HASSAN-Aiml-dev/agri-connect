import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Camera, 
  Upload, 
  Image as ImageIcon, 
  Sparkles, 
  Check, 
  Trash2, 
  Plus, 
  Leaf, 
  TrendingUp,
  Clock,
  ShieldCheck,
  Scale
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Category } from '../../types';
import { PHOTO_SAMPLE_PRESETS } from '../../data/mockData';

export const ProductListingModal: React.FC = () => {
  const { 
    isListingModalOpen, 
    setIsListingModalOpen, 
    addProduct, 
    currentUser, 
    showNotification 
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('vegetables');
  const [description, setDescription] = useState('');
  const [pricePerUnit, setPricePerUnit] = useState<number | ''>(40);
  const [unit, setUnit] = useState<'kg' | 'g' | 'bunch' | 'dozen' | 'liter' | 'crate' | 'pack'>('kg');
  const [marketMiddlemanPrice, setMarketMiddlemanPrice] = useState<number | ''>(65);
  const [middlemanFarmerPayout, setMiddlemanFarmerPayout] = useState<number | ''>(18);
  const [stockQuantity, setStockQuantity] = useState<number | ''>(150);
  const [images, setImages] = useState<string[]>([]);
  const [harvestDate, setHarvestDate] = useState('Today, 5:30 AM (Sunrise Harvest)');
  const [isOrganic, setIsOrganic] = useState(true);
  const [grade, setGrade] = useState<'Grade A+' | 'Grade A' | 'Export Quality' | 'Farm Fresh Standard'>('Grade A+');
  const [shelfLifeDays, setShelfLifeDays] = useState(7);
  const [tags, setTags] = useState<string[]>(['Fresh Morning Harvest', 'Zero Chemicals']);

  const [activeTab, setActiveTab] = useState<'upload' | 'presets'>('presets');
  const [isDragging, setIsDragging] = useState(false);

  if (!isListingModalOpen) return null;

  // Handle image upload from user device / camera
  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setImages((prev) => [...prev, e.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
    showNotification('Product photo uploaded successfully!');
  };

  const handleSelectPreset = (preset: typeof PHOTO_SAMPLE_PRESETS[0]) => {
    setImages([preset.url]);
    setTitle(preset.defaultTitle);
    setCategory(preset.category);
    setUnit(preset.defaultUnit);
    setPricePerUnit(preset.defaultPrice);
    setMarketMiddlemanPrice(preset.marketPrice);
    setMiddlemanFarmerPayout(preset.middlemanPayout);
    setDescription(`Freshly harvested ${preset.name} straight from ${currentUser.farmDetails?.farmName || 'our farm'}. Grown naturally without toxic synthetic pesticides.`);
    showNotification(`Selected ${preset.name} photo and autofilled harvest details.`);
  };

  const toggleTag = (tag: string) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      showNotification('Please enter a crop/produce name.');
      return;
    }

    if (images.length === 0) {
      // default to first preset if no image
      images.push(PHOTO_SAMPLE_PRESETS[0].url);
    }

    const price = Number(pricePerUnit) || 40;
    const mktPrice = Number(marketMiddlemanPrice) || Math.round(price * 1.5);
    const mmPayout = Number(middlemanFarmerPayout) || Math.round(price * 0.45);

    addProduct({
      title: title.trim(),
      category,
      description: description.trim() || 'Direct freshly picked farm produce.',
      pricePerUnit: price,
      unit,
      marketMiddlemanPrice: mktPrice,
      middlemanFarmerPayout: mmPayout,
      stockQuantity: Number(stockQuantity) || 100,
      availableQuantity: Number(stockQuantity) || 100,
      images,
      harvestDate,
      isOrganic,
      organicCertNumber: currentUser.farmDetails?.certNumber || 'NPOP/CERT-2026',
      tags,
      grade,
      shelfLifeDays
    });

    setIsListingModalOpen(false);
  };

  const calculatedExtraGainPerUnit = Number(pricePerUnit || 0) - Number(middlemanFarmerPayout || 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-3xl overflow-hidden my-6 max-h-[92vh] flex flex-col"
        >
          {/* Modal Header */}
          <div className="bg-gradient-to-r from-emerald-800 via-emerald-900 to-stone-900 text-white p-5 sm:p-6 shrink-0 relative">
            <button
              onClick={() => setIsListingModalOpen(false)}
              className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
              <Camera className="w-4 h-4" />
              <span>Easy Farmer Photo Listing</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display">Post Fresh Harvest for Direct Sale</h2>
            <p className="text-stone-300 text-xs mt-0.5">
              Snap photos of your harvest, set your own fair price, and start selling directly to local families.
            </p>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="overflow-y-auto p-5 sm:p-6 space-y-6 flex-1">
            {/* Step 1: Photos Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] flex items-center justify-center font-bold">1</span>
                  Produce Photos (Direct Camera / Upload)
                </label>
                <div className="flex items-center bg-stone-100 p-1 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTab('presets')}
                    className={`px-3 py-1 rounded-lg transition ${
                      activeTab === 'presets' ? 'bg-white shadow-sm text-emerald-800' : 'text-stone-600'
                    }`}
                  >
                    ⚡ Quick Photo Presets
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('upload')}
                    className={`px-3 py-1 rounded-lg transition ${
                      activeTab === 'upload' ? 'bg-white shadow-sm text-emerald-800' : 'text-stone-600'
                    }`}
                  >
                    📷 Camera & File Upload
                  </button>
                </div>
              </div>

              {/* Photo Presets Grid */}
              {activeTab === 'presets' && (
                <div className="bg-stone-50 p-3.5 rounded-2xl border border-stone-200 space-y-2">
                  <p className="text-xs text-stone-600">
                    Click any sample harvest photo to instantly auto-fill realistic crop details:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {PHOTO_SAMPLE_PRESETS.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`group relative rounded-xl overflow-hidden border-2 text-left transition p-1.5 bg-white ${
                          images.includes(preset.url) ? 'border-emerald-600 ring-2 ring-emerald-500/30' : 'border-stone-200 hover:border-emerald-300'
                        }`}
                      >
                        <div className="aspect-square rounded-lg overflow-hidden relative">
                          <img
                            src={preset.url}
                            alt={preset.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          {images.includes(preset.url) && (
                            <div className="absolute top-1 right-1 bg-emerald-600 text-white p-1 rounded-full shadow">
                              <Check className="w-3 h-3" />
                            </div>
                          )}
                        </div>
                        <p className="text-[11px] font-bold text-stone-800 mt-1 truncate">{preset.name}</p>
                        <p className="text-[10px] text-emerald-700 font-semibold">₹{preset.defaultPrice}/{preset.defaultUnit}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Direct Camera / File Upload Box */}
              {activeTab === 'upload' && (
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleFileUpload(e.dataTransfer.files);
                  }}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center transition ${
                    isDragging ? 'border-emerald-600 bg-emerald-50/50' : 'border-stone-300 hover:border-emerald-400 bg-stone-50'
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={(e) => handleFileUpload(e.target.files)}
                    multiple
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                  />
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <Camera className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-stone-800">
                        Take Live Photo or Upload from Device
                      </p>
                      <p className="text-xs text-stone-500 mt-0.5">
                        JPEG, PNG, WEBP from your phone camera or gallery
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-sm transition flex items-center gap-1.5"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Choose Photos</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Active Selected Images Strip */}
              {images.length > 0 && (
                <div className="flex items-center gap-2.5 overflow-x-auto py-1">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative group shrink-0 w-20 h-20 rounded-xl overflow-hidden border border-stone-300">
                      <img src={img} alt="Produce" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setImages(images.filter((_, i) => i !== idx))}
                        className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition shadow"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="shrink-0 w-20 h-20 rounded-xl border-2 border-dashed border-stone-300 hover:border-emerald-500 flex flex-col items-center justify-center text-stone-500 hover:text-emerald-700 transition"
                  >
                    <Plus className="w-5 h-5" />
                    <span className="text-[10px] font-medium mt-0.5">Add more</span>
                  </button>
                </div>
              )}
            </div>

            {/* Step 2: Produce Details */}
            <div className="space-y-4 pt-2 border-t border-stone-200">
              <label className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] flex items-center justify-center font-bold">2</span>
                Harvest Details
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Produce Name / Variety *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Vine-Ripened Desi Country Tomatoes"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Produce Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm font-medium bg-white"
                  >
                    <option value="vegetables">🥦 Fresh Vegetables</option>
                    <option value="fruits">🍎 Fresh Fruits & Orchards</option>
                    <option value="grains">🌾 Grains, Flours & Millets</option>
                    <option value="dairy">🥛 Fresh Farm Dairy & Cold Pressed Oils</option>
                    <option value="herbs">🌿 Fresh Herbs & Spices</option>
                    <option value="pulses">🫘 Desi Pulses & Lentils</option>
                    <option value="honey_organics">🍯 Raw Wild Honey & Forest Produce</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Produce Story / Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your soil, harvest timing, water source, and natural flavor notes..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm"
                />
              </div>

              {/* Harvest Time & Freshness Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Harvest Timing
                  </label>
                  <input
                    type="text"
                    value={harvestDate}
                    onChange={(e) => setHarvestDate(e.target.value)}
                    placeholder="e.g. Today, 5:30 AM"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Produce Grade
                  </label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium bg-white"
                  >
                    <option value="Grade A+">Grade A+ (Premium Handpicked)</option>
                    <option value="Export Quality">Export Quality</option>
                    <option value="Grade A">Grade A</option>
                    <option value="Farm Fresh Standard">Farm Fresh Standard</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Shelf Life (Days)
                  </label>
                  <input
                    type="number"
                    value={shelfLifeDays}
                    onChange={(e) => setShelfLifeDays(Number(e.target.value))}
                    min={1}
                    max={365}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium"
                  />
                </div>
              </div>

              {/* Organic & Quick Tag Chips */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-700">Purity & Farming Badges:</span>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isOrganic}
                      onChange={(e) => setIsOrganic(e.target.checked)}
                      className="w-4 h-4 accent-emerald-600 rounded"
                    />
                    <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                      <Leaf className="w-3.5 h-3.5 text-emerald-600" /> 100% Chemical-Free / Organic
                    </span>
                  </label>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Fresh Morning Harvest',
                    'Zero Pesticide',
                    'Desi Heirloom',
                    'Drip-Irrigated',
                    'Hydroponic',
                    'Tree-Ripened',
                    'GI Tagged',
                    'Stone Milled'
                  ].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition ${
                        tags.includes(tag)
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                          : 'bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200'
                      }`}
                    >
                      {tags.includes(tag) ? '✓ ' : '+ '}
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Fair Price & Middleman Comparison */}
            <div className="space-y-3 pt-2 border-t border-stone-200">
              <label className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] flex items-center justify-center font-bold">3</span>
                Direct Pricing & Middleman Comparison
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold text-emerald-900 mb-1">
                    Your Direct Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={pricePerUnit}
                    onChange={(e) => setPricePerUnit(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border-2 border-emerald-500 bg-emerald-50/40 text-emerald-900 font-bold text-base focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Per Unit
                  </label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium bg-white h-[42px]"
                  >
                    <option value="kg">per Kilogram (kg)</option>
                    <option value="g">per 250g / 500g</option>
                    <option value="bunch">per Bunch (Gaddi)</option>
                    <option value="dozen">per Dozen (12 pcs)</option>
                    <option value="liter">per Liter</option>
                    <option value="pack">per Jar / Pack</option>
                    <option value="crate">per Crate / Box</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Available Stock ({unit})
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium h-[42px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-red-700 mb-1">
                    Old Mandi Payout (₹)
                  </label>
                  <input
                    type="number"
                    value={middlemanFarmerPayout}
                    onChange={(e) => setMiddlemanFarmerPayout(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-red-200 bg-red-50/40 text-red-900 text-xs font-medium h-[42px]"
                    placeholder="Mandi rate"
                  />
                </div>
              </div>

              {/* Instant Gain Pill */}
              <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-emerald-900">
                  <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    Your Extra Profit vs Middleman: <strong>+₹{calculatedExtraGainPerUnit > 0 ? calculatedExtraGainPerUnit : 0} / {unit}</strong>
                  </span>
                </div>
                <span className="text-[11px] bg-emerald-200 text-emerald-900 px-2.5 py-0.5 rounded-full font-bold">
                  Zero Broker Commission
                </span>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsListingModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 text-xs font-semibold transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-600/30 text-sm transition flex items-center gap-2"
              >
                <span>Publish Harvest Listing 🚀</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
