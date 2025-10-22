import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Package, ChevronLeft, ChevronRight, Warehouse, Truck } from 'lucide-react';

export default function UnifiedOperationsPlanner() {
  const [currentWeek, setCurrentWeek] = useState(0);
  
  const initialProducts = [
    { id: 1, name: "Blueberry & Banana Muffins (x8)", category: "muffins", packSize: 8, isBundle: false },
    { id: 2, name: "Carrot 'Cake' Fingers (x8)", category: "muffins", packSize: 8, isBundle: false },
    { id: 3, name: "Cheesy Leek Muffins (x8)", category: "muffins", packSize: 8, isBundle: false },
    { id: 4, name: "Sweet Potato & Carrot Muffins (x8)", category: "muffins", packSize: 8, isBundle: false },
    { id: 5, name: "Squash & Cheddar Frittata (x8)", category: "muffins", packSize: 8, isBundle: false },
    { id: 6, name: "Cheddar & Red Pepper Muffins (x8)", category: "muffins", packSize: 8, isBundle: false },
    { id: 7, name: "Squash & Rice Tots (x8)", category: "muffins", packSize: 8, isBundle: false },
    
    { id: 8, name: "Classic Dishes: Baby Purées (6 Months+)", category: "bundles", isBundle: true, bundleContents: [26, 27, 17, 46], unitsPerItem: 2 },
    { id: 9, name: "Classic Dishes: Baby Purées (9 Months+)", category: "bundles", isBundle: true, bundleContents: [31, 32, 17, 46], unitsPerItem: 2 },
    { id: 10, name: "World Flavours: Baby Purèes 6 Months+", category: "bundles", isBundle: true, bundleContents: [28, 29, 43, 44], unitsPerItem: 2 },
    { id: 11, name: "World Flavours: Baby Purèes 9 Months+", category: "bundles", isBundle: true, bundleContents: [33, 34, 35, 45], unitsPerItem: 2 },
    { id: 12, name: "Stage 1 Weaning: Single Vegetable Purèes (x8)", category: "bundles", isBundle: true, bundleContents: [49, 50, 51, 52, 53, 54, 55, 56], unitsPerItem: 1 },
    
    { id: 13, name: "5 Vegetable Pasta Sauce (x6)", category: "individual", packSize: 6, isBundle: false },
    { id: 14, name: "Cheesy Sauce with Hidden Veg (x6)", category: "individual", packSize: 6, isBundle: false },
    { id: 15, name: "Beef Bolognese Sauce (x6)", category: "individual", packSize: 6, isBundle: false },
    { id: 16, name: "Pork Ragu Sauce (x6)", category: "individual", packSize: 6, isBundle: false },
    { id: 17, name: "Classic Fish Pie 6 Months+ (x6)", category: "individual", packSize: 6, isBundle: false },
    { id: 18, name: "Shepherd's Pie 6 Months+ (x6)", category: "individual", packSize: 6, isBundle: false },
    { id: 19, name: "Raspberry Rice Pudding (x6)", category: "individual", packSize: 6, isBundle: false },
    { id: 20, name: "Spiced Apple Rice Pudding (x6)", category: "individual", packSize: 6, isBundle: false },
    { id: 21, name: "Coconut, Sweet Potato & Tofu Curry (x6)", category: "individual", packSize: 6, isBundle: false },
    
    { id: 26, name: "Green Orzo 6 Months+ (x6)", category: "6month", packSize: 6, isBundle: false },
    { id: 27, name: "Moussaka (v) 6 Months+ (x6)", category: "6month", packSize: 6, isBundle: false },
    { id: 28, name: "Sweet Potato Tagine 6 Months+ (x6)", category: "6month", packSize: 6, isBundle: false },
    { id: 29, name: "Spinach & Coconut Curry 6 Months+ (x6)", category: "6month", packSize: 6, isBundle: false },
    
    { id: 31, name: "Green Orzo 9 Months+ (x6)", category: "9month", packSize: 6, isBundle: false },
    { id: 32, name: "Moussaka (v) 9 Months+ (x6)", category: "9month", packSize: 6, isBundle: false },
    { id: 33, name: "Butternut Squash Dal (x6) 9 Months+", category: "9month", packSize: 6, isBundle: false },
    { id: 34, name: "Spinach & Coconut Curry 9 Months+ (x6)", category: "9month", packSize: 6, isBundle: false },
    { id: 35, name: "Sweet Potato Tagine 9 Months+ (x6)", category: "9month", packSize: 6, isBundle: false },
    
    { id: 37, name: "Squash Macaroni Cheese", category: "adult", packSize: 1, isBundle: false },
    { id: 38, name: "Creamy Chicken Pie", category: "adult", packSize: 1, isBundle: false },
    { id: 39, name: "Mild Veggie & Coconut Curry", category: "adult", packSize: 1, isBundle: false },
    { id: 40, name: "Mexican Sweet Potato & Bean Chilli", category: "adult", packSize: 1, isBundle: false },
    { id: 41, name: "Lara's Cottage Pie", category: "adult", packSize: 1, isBundle: false },
    
    { id: 43, name: "Butternut Squash Dal (x6) 6 Months+", category: "6month", packSize: 6, isBundle: false },
    { id: 44, name: "Mexican Bean Chilli 6 Month", category: "6month", packSize: 6, isBundle: false },
    { id: 45, name: "Mexican Bean Chilli 9 Month", category: "9month", packSize: 6, isBundle: false },
    { id: 46, name: "Cottage Pie Puree", category: "individual", packSize: 6, isBundle: false },
    
    { id: 49, name: "Carrot", category: "vegetables", packSize: 1, isBundle: false },
    { id: 50, name: "Squash", category: "vegetables", packSize: 1, isBundle: false },
    { id: 51, name: "Peas", category: "vegetables", packSize: 1, isBundle: false },
    { id: 52, name: "Spinach", category: "vegetables", packSize: 1, isBundle: false },
    { id: 53, name: "Cauliflower", category: "vegetables", packSize: 1, isBundle: false },
    { id: 54, name: "Courgette", category: "vegetables", packSize: 1, isBundle: false },
    { id: 55, name: "Broccoli", category: "vegetables", packSize: 1, isBundle: false },
    { id: 56, name: "Leek", category: "vegetables", packSize: 1, isBundle: false }
  ];

  const [weeksData, setWeeksData] = useState([{
    weekLabel: "WC 20/10",
    products: initialProducts.map(p => ({ 
      ...p, 
      ourStock: 0, 
      sending: 0, 
      making: 0, 
      thplStockPacks: 0, 
      estimatedSalesPacks: 0,
      actualFinalStock: null // Actual stock count received from 3PL
    }))
  }]);

  const currentWeekData = weeksData[currentWeek];

  // Get starting stock from previous week (dynamically calculated)
  const getStartingStock = (productId, field) => {
    if (currentWeek === 0) {
      return currentWeekData.products.find(p => p.id === productId)?.[field] || 0;
    }
    
    const prevWeek = weeksData[currentWeek - 1];
    const prevProduct = prevWeek.products.find(p => p.id === productId);
    
    if (!prevProduct) return 0;
    
    // Calculate the previous week's enriched data to get final stocks
    const prevOurStock = prevProduct.ourStock || 0;
    const prevMaking = prevProduct.making || 0;
    const prevSending = prevProduct.sending || 0;
    const prevThplStockPacks = prevProduct.thplStockPacks || 0;
    const prevEstimatedSalesPacks = prevProduct.estimatedSalesPacks || 0;
    
    // Calculate bundle deductions for previous week
    let prevOurBundleDeduction = 0;
    prevWeek.products.forEach(p => {
      if (p.isBundle && p.bundleContents?.includes(productId)) {
        prevOurBundleDeduction += (p.sending || 0) * p.unitsPerItem;
      }
    });
    
    const prevPackSending = prevProduct.isBundle ? 0 : (prevSending * (prevProduct.packSize || 1));
    const prevTotalOurSending = prevPackSending + prevOurBundleDeduction;
    const prevOurFinalStock = prevProduct.isBundle ? 0 : (prevOurStock - prevTotalOurSending + prevMaking);
    
    // Calculate 3PL final stock
    const prevPacksSentTo3PL = prevProduct.isBundle ? prevSending : (prevSending * (prevProduct.packSize || 1));
    const prevThplStockRaw = prevProduct.isBundle ? prevThplStockPacks : (prevThplStockPacks * (prevProduct.packSize || 1));
    const prevEstSalesRaw = prevProduct.isBundle ? prevEstimatedSalesPacks : (prevEstimatedSalesPacks * (prevProduct.packSize || 1));
    const prevThplFinalStockRaw = prevThplStockRaw + prevPacksSentTo3PL - prevEstSalesRaw;
    const prevThplFinalStockPacks = prevProduct.isBundle 
      ? prevThplFinalStockRaw 
      : (prevThplFinalStockRaw / (prevProduct.packSize || 1));
    
    // Use actual final if provided, otherwise calculated final
    const prevActualFinal = prevProduct.actualFinalStock;
    const prevHasActualFinal = prevActualFinal !== null && prevActualFinal !== undefined && !isNaN(prevActualFinal);
    
    if (field === 'ourStock') {
      return prevOurFinalStock;
    } else if (field === 'thplStockPacks') {
      return prevHasActualFinal ? prevActualFinal : prevThplFinalStockPacks;
    }
    
    return 0;
  };

  const enrichedProducts = useMemo(() => {
    return currentWeekData.products.map(product => {
      // Get starting stock dynamically from previous week if not week 0
      // BUT allow manual override if user has entered a value
      const ourStock = (product.ourStock !== 0 && product.ourStock !== null && product.ourStock !== undefined)
        ? product.ourStock
        : (currentWeek === 0 
            ? 0
            : getStartingStock(product.id, 'ourStock'));
            
      const thplStockPacks = (product.thplStockPacks !== 0 && product.thplStockPacks !== null && product.thplStockPacks !== undefined)
        ? product.thplStockPacks
        : (currentWeek === 0
            ? 0
            : getStartingStock(product.id, 'thplStockPacks'));
        
      const making = product.making || 0;
      const sending = product.sending || 0;
      const estimatedSalesPacks = product.estimatedSalesPacks || 0;
      
      // Calculate deductions from YOUR warehouse when sending bundles
      let ourBundleDeduction = 0;
      currentWeekData.products.forEach(p => {
        if (p.isBundle && p.bundleContents?.includes(product.id)) {
          // When you send bundles, deduct from individual recipe stock
          ourBundleDeduction += (p.sending || 0) * p.unitsPerItem;
        }
      });
      
      // OUR WAREHOUSE: For bundles, no stock tracking. For recipes, deduct bundle assembly
      const packSending = product.isBundle ? 0 : (sending * (product.packSize || 1));
      const totalOurSending = packSending + ourBundleDeduction;
      const ourFinalStock = product.isBundle ? 0 : (ourStock - totalOurSending + making);
      
      // VALIDATION: Check if we're trying to send more than we have
      const isImpossible = !product.isBundle && (totalOurSending > ourStock + making);
      const shortfall = isImpossible ? totalOurSending - (ourStock + making) : 0;
      
      // 3PL: No bundle deductions - bundles consume warehouse raw stock, not 3PL finished goods
      // Bundles are sent as complete units to 3PL, they don't get assembled there
      
      // 3PL: Convert packs to raw for calculation
      const packsSentTo3PL = product.isBundle ? sending : (sending * (product.packSize || 1));
      const thplStockRaw = product.isBundle ? thplStockPacks : (thplStockPacks * (product.packSize || 1));
      const estSalesRaw = product.isBundle ? estimatedSalesPacks : (estimatedSalesPacks * (product.packSize || 1));
      
      // 3PL: Calculate final stock (no bundle deductions here)
      const thplFinalStockRaw = thplStockRaw + packsSentTo3PL - estSalesRaw;
      const thplFinalStockPacks = product.isBundle 
        ? thplFinalStockRaw 
        : (thplFinalStockRaw / (product.packSize || 1));
      
      // DAYS COVER: Use actual final if provided, otherwise use calculated final
      const actualFinalStock = product.actualFinalStock;
      // Only use actual if it's a valid number (not null, undefined, or empty string)
      // Note: 0 is a valid actual stock count
      const hasActualFinal = actualFinalStock !== null && actualFinalStock !== undefined && !isNaN(actualFinalStock);
      const stockForDaysCover = hasActualFinal
        ? actualFinalStock 
        : thplFinalStockPacks;
      
      const dailySalesPacks = estimatedSalesPacks / 7;
      const daysCover = dailySalesPacks > 0 ? stockForDaysCover / dailySalesPacks : 999;
      
      // Determine status based on days cover
      // Apply status if we have estimated sales (so we can calculate days cover accurately)
      let status = 'good';
      if (estimatedSalesPacks > 0) {
        if (daysCover < 10) {
          status = 'critical';
        } else if (daysCover <= 21) {
          status = 'caution';
        }
      }
      
      return {
        ...product,
        ourStock, // Override with calculated value
        thplStockPacks, // Override with calculated value
        making, // Pass through
        sending, // Pass through
        estimatedSalesPacks, // Pass through
        ourBundleDeduction,
        totalOurSending,
        ourFinalStock,
        thplBundleDeduction: 0, // No longer used
        thplFinalStockPacks: Math.round(thplFinalStockPacks * 10) / 10,
        daysCover: Math.round(daysCover * 10) / 10,
        status,
        isImpossible,
        shortfall,
        hasActualFinal
      };
    });
  }, [currentWeekData, currentWeek, weeksData]);

  const stats = useMemo(() => {
    // Include ALL products (including bundles) in status counts
    const critical = enrichedProducts.filter(p => p.status === 'critical');
    const caution = enrichedProducts.filter(p => p.status === 'caution');
    const good = enrichedProducts.filter(p => p.status === 'good');
    const impossible = enrichedProducts.filter(p => p.isImpossible);
    
    return { critical, caution, good, impossible };
  }, [enrichedProducts]);

  const groupedProducts = useMemo(() => {
    return {
      bundles: { title: "Bundle Products", products: enrichedProducts.filter(p => p.category === "bundles") },
      muffins: { title: "Muffins & Finger Foods", products: enrichedProducts.filter(p => p.category === "muffins") },
      individual: { title: "Individual Meal Pots", products: enrichedProducts.filter(p => p.category === "individual") },
      sixmonth: { title: "6 Month+ Meals", products: enrichedProducts.filter(p => p.category === "6month") },
      ninemonth: { title: "9 Month+ Meals", products: enrichedProducts.filter(p => p.category === "9month") },
      adult: { title: "Adult Portions", products: enrichedProducts.filter(p => p.category === "adult") },
      vegetables: { title: "Single Vegetables", products: enrichedProducts.filter(p => p.category === "vegetables") }
    };
  }, [enrichedProducts]);

  const updateProduct = (productId, field, value) => {
    // Handle actualFinalStock specially - null if empty, otherwise parse as number
    let processedValue;
    if (field === 'actualFinalStock') {
      processedValue = (value === '' || value === null || value === undefined) ? null : parseFloat(value) || null;
    } else {
      processedValue = value === '' ? 0 : parseFloat(value) || 0;
    }
    
    setWeeksData(prev => {
      const newWeeks = [...prev];
      newWeeks[currentWeek] = {
        ...newWeeks[currentWeek],
        products: newWeeks[currentWeek].products.map(p =>
          p.id === productId ? { ...p, [field]: processedValue } : p
        )
      };
      return newWeeks;
    });
  };

  const updateWeekLabel = (newLabel) => {
    setWeeksData(prev => {
      const newWeeks = [...prev];
      newWeeks[currentWeek] = { ...newWeeks[currentWeek], weekLabel: newLabel };
      return newWeeks;
    });
  };

  const addNextWeek = () => {
    const lastWeek = weeksData[weeksData.length - 1];
    const newWeek = {
      weekLabel: `WC ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' })}`,
      products: lastWeek.products.map(p => ({
        ...p,
        ourStock: 0, // Will be calculated dynamically from previous week
        thplStockPacks: 0, // Will be calculated dynamically from previous week
        sending: 0,
        making: 0,
        estimatedSalesPacks: 0,
        actualFinalStock: null // Reset for new week
      }))
    };
    setWeeksData([...weeksData, newWeek]);
    setCurrentWeek(weeksData.length);
  };

  const ProductRow = ({ product, onUpdate }) => {
    const statusColors = {
      critical: 'bg-red-100 border-l-4 border-red-500',
      caution: 'bg-yellow-100 border-l-4 border-yellow-500',
      good: 'bg-white'
    };

    const daysCoverColors = {
      critical: 'bg-red-500 text-white',
      caution: 'bg-yellow-500 text-white',
      good: 'bg-green-500 text-white'
    };

    const DebouncedInput = ({ value, onChange, disabled, field }) => {
      const [localValue, setLocalValue] = useState(value || '');
      const timeoutRef = useRef(null);

      useEffect(() => {
        setLocalValue(value || '');
      }, [value]);

      const handleChange = (e) => {
        const newValue = e.target.value;
        setLocalValue(newValue);

        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
          onChange(newValue);
        }, 500); // Wait 500ms after user stops typing
      };

      return (
        <input
          type="number"
          value={localValue}
          onChange={handleChange}
          className="w-20 px-2 py-1 text-center border rounded"
          disabled={disabled}
        />
      );
    };

    return (
      <tr className={`${statusColors[product.status]} ${product.isImpossible ? 'border-l-4 border-red-700 bg-red-200' : ''}`}>
        <td className="px-3 py-2 text-sm font-medium text-slate-900">
          <div className="flex items-center gap-2">
            {product.name}
            {product.isImpossible && (
              <span className="px-2 py-0.5 bg-red-600 text-white text-xs rounded font-bold">
                ⚠️ IMPOSSIBLE
              </span>
            )}
          </div>
        </td>
        
        {/* Your Warehouse */}
        <td className="px-3 py-2 text-center border-l-2 border-blue-300 bg-blue-50">
          <div className="flex flex-col items-center gap-0.5">
            <DebouncedInput
              value={product.ourStock}
              onChange={(value) => onUpdate(product.id, 'ourStock', value)}
              disabled={product.isBundle}
            />
            {currentWeek > 0 && !product.isBundle && product.ourStock === 0 && (
              <span className="text-xs text-blue-600">← Week {currentWeek}</span>
            )}
            {currentWeek > 0 && !product.isBundle && product.ourStock !== 0 && (
              <span className="text-xs text-orange-600">✎ Manual</span>
            )}
          </div>
        </td>
        <td className="px-3 py-2 text-center bg-blue-50">
          <DebouncedInput
            value={product.making}
            onChange={(value) => onUpdate(product.id, 'making', value)}
            disabled={product.isBundle}
          />
        </td>
        <td className="px-3 py-2 text-center bg-blue-50">
          <DebouncedInput
            value={product.sending}
            onChange={(value) => onUpdate(product.id, 'sending', value)}
            disabled={false}
          />
        </td>
        <td className="px-3 py-2 text-center text-sm text-slate-600 bg-blue-50">
          {product.isBundle ? '-' : (
            product.ourBundleDeduction > 0 ? (
              <span className="text-orange-600 font-semibold">-{product.ourBundleDeduction}</span>
            ) : '-'
          )}
        </td>
        <td className={`px-3 py-2 text-center font-semibold bg-blue-50 ${product.isImpossible ? 'text-red-600' : 'text-slate-900'}`}>
          {product.isBundle ? '-' : (
            product.isImpossible ? (
              <div className="flex flex-col items-center">
                <span>{product.ourFinalStock}</span>
                <span className="text-xs text-red-700 font-bold">({product.shortfall} short)</span>
              </div>
            ) : product.ourFinalStock
          )}
        </td>
        
        {/* 3PL Provider */}
        <td className="px-3 py-2 text-center border-l-2 border-green-300 bg-green-50">
          <div className="flex flex-col items-center gap-0.5">
            <DebouncedInput
              value={product.thplStockPacks}
              onChange={(value) => onUpdate(product.id, 'thplStockPacks', value)}
              disabled={false}
            />
            {currentWeek > 0 && product.thplStockPacks === 0 && (
              <span className="text-xs text-green-600">← Week {currentWeek}</span>
            )}
            {currentWeek > 0 && product.thplStockPacks !== 0 && (
              <span className="text-xs text-orange-600">✎ Manual</span>
            )}
          </div>
        </td>
        <td className="px-3 py-2 text-center bg-green-50">
          <DebouncedInput
            value={product.estimatedSalesPacks}
            onChange={(value) => onUpdate(product.id, 'estimatedSalesPacks', value)}
            disabled={false}
          />
        </td>
        <td className="px-3 py-2 text-center text-sm text-slate-400 bg-green-50">
          -
        </td>
        <td className="px-3 py-2 text-center font-semibold text-slate-900 bg-green-50">
          {product.thplFinalStockPacks}
        </td>
        <td className="px-3 py-2 text-center bg-green-50 border-r-2 border-green-400">
          <DebouncedInput
            value={product.actualFinalStock}
            onChange={(value) => onUpdate(product.id, 'actualFinalStock', value)}
            disabled={false}
          />
        </td>
        <td className="px-3 py-2 text-center font-bold bg-green-50">
          <div className="flex flex-col items-center gap-0.5">
            <span className={`px-3 py-1.5 rounded-lg font-bold ${daysCoverColors[product.status]}`}>
              {product.daysCover === 999 ? '∞' : product.daysCover}
            </span>
            <span className={`text-xs font-semibold ${
              product.hasActualFinal ? 'text-purple-600' : 'text-slate-400'
            }`}>
              {product.hasActualFinal ? 'Actual' : 'Estimated'}
            </span>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-[1800px] mx-auto p-6">
        <header className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Package className="w-10 h-10 text-indigo-600" />
              <h1 className="text-4xl font-bold text-slate-800">Operations Planner</h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentWeek(Math.max(0, currentWeek - 1))}
                disabled={currentWeek === 0}
                className="p-2 rounded-lg bg-slate-200 hover:bg-slate-300 disabled:opacity-50"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="text-center">
                <input
                  type="text"
                  value={currentWeekData.weekLabel}
                  onChange={(e) => updateWeekLabel(e.target.value)}
                  className="text-xl font-bold text-indigo-600 text-center border-b-2 border-indigo-300 focus:outline-none focus:border-indigo-600 bg-transparent px-2"
                />
                <p className="text-sm text-slate-600 mt-1">Week {currentWeek + 1} of {weeksData.length}</p>
              </div>
              <button
                onClick={() => setCurrentWeek(Math.min(weeksData.length - 1, currentWeek + 1))}
                disabled={currentWeek === weeksData.length - 1}
                className="p-2 rounded-lg bg-slate-200 hover:bg-slate-300 disabled:opacity-50"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              {currentWeek === weeksData.length - 1 && (
                <button
                  onClick={addNextWeek}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold"
                >
                  + Add Next Week
                </button>
              )}
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-red-600 text-white rounded-lg p-4 shadow-lg">
              <div className="text-3xl font-bold">{stats.impossible.length}</div>
              <div className="text-sm font-semibold uppercase">Impossible Plans</div>
              <div className="text-xs mt-1 opacity-90">Cannot be fulfilled</div>
            </div>
            <div className="bg-red-500 text-white rounded-lg p-4 shadow-lg">
              <div className="text-3xl font-bold">{stats.critical.length}</div>
              <div className="text-sm font-semibold uppercase">Critical Stock</div>
              <div className="text-xs mt-1 opacity-90">&lt;10 days cover</div>
            </div>
            <div className="bg-yellow-500 text-white rounded-lg p-4 shadow-lg">
              <div className="text-3xl font-bold">{stats.caution.length}</div>
              <div className="text-sm font-semibold uppercase">Low Stock</div>
              <div className="text-xs mt-1 opacity-90">10-21 days cover</div>
            </div>
            <div className="bg-green-500 text-white rounded-lg p-4 shadow-lg">
              <div className="text-3xl font-bold">{stats.good.length}</div>
              <div className="text-sm font-semibold uppercase">Healthy Stock</div>
              <div className="text-xs mt-1 opacity-90">&gt;21 days cover</div>
            </div>
          </div>
        </header>

        {(stats.impossible.length > 0 || stats.critical.length > 0 || stats.caution.length > 0) && (
          <div className="space-y-3 mb-6">
            {stats.impossible.length > 0 && (
              <div className="bg-red-100 border-l-4 border-red-700 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-red-900 mb-2">
                  ⚠️ IMPOSSIBLE PLAN ({stats.impossible.length} items cannot be fulfilled)
                </h3>
                <p className="text-sm text-red-800 mb-2">
                  You're trying to send more than you have available (including bundle usage):
                </p>
                <div className="flex flex-wrap gap-2">
                  {stats.impossible.map(p => (
                    <span key={p.id} className="px-3 py-1 bg-red-200 text-red-900 rounded-full text-sm font-medium">
                      {p.name}: Short by {p.shortfall} units
                    </span>
                  ))}
                </div>
              </div>
            )}
            {stats.critical.length > 0 && (
              <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-red-900 mb-2">
                  Critical Stock Alert ({stats.critical.length} items below 10 days cover)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {stats.critical.map(p => (
                    <span key={p.id} className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                      {p.name}: {p.daysCover === 999 ? '∞' : p.daysCover} days
                    </span>
                  ))}
                </div>
              </div>
            )}
            {stats.caution.length > 0 && (
              <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                  Low Stock Warning ({stats.caution.length} items 10-21 days cover)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {stats.caution.map(p => (
                    <span key={p.id} className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                      {p.name}: {p.daysCover === 999 ? '∞' : p.daysCover} days
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="space-y-6">
          {Object.entries(groupedProducts).map(([category, group]) => (
            group.products.length > 0 && (
              <div key={category} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-indigo-600 px-6 py-3">
                  <h2 className="text-lg font-bold text-white">{group.title}</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-100">
                      <tr>
                        <th rowSpan="2" className="px-3 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Product</th>
                        <th colSpan="5" className="px-3 py-2 text-center text-xs font-semibold text-blue-900 uppercase bg-blue-100 border-l-2 border-blue-300">
                          <div className="flex items-center justify-center gap-2">
                            <Warehouse className="w-4 h-4" />Your Warehouse
                          </div>
                        </th>
                        <th colSpan="6" className="px-3 py-2 text-center text-xs font-semibold text-green-900 uppercase bg-green-100 border-l-2 border-green-300">
                          <div className="flex items-center justify-center gap-2">
                            <Truck className="w-4 h-4" />3PL Provider
                          </div>
                        </th>
                      </tr>
                      <tr>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-blue-50 border-l-2 border-blue-300">Stock</th>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-blue-50">Making</th>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-blue-50">Send</th>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-blue-50">Bundle Use</th>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-blue-50">Final</th>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-green-50 border-l-2 border-green-300">Stock</th>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-green-50">Est Sales</th>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-green-50">-</th>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-green-50">Calc Final</th>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-green-50 border-r-2 border-green-400">Actual Final</th>
                        <th className="px-3 py-2 text-center text-xs font-semibold text-slate-700 uppercase bg-green-50">Days</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {group.products.map(product => (
                        <ProductRow key={product.id} product={product} onUpdate={updateProduct} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )
          ))}
        </div>

        <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <h3 className="font-semibold text-indigo-900 mb-2">How it works:</h3>
          <div className="grid grid-cols-2 gap-4 text-sm text-indigo-800">
            <div>
              <h4 className="font-semibold mb-1">Your Warehouse (Blue):</h4>
              <ul className="space-y-1">
                <li><strong>Stock</strong> = Auto-pulled from previous week (editable)</li>
                <li><strong>Send</strong> = Packs sent to 3PL</li>
                <li><strong>Bundle Use</strong> = Raw items used in bundles</li>
                <li><strong>Final</strong> = Stock - Send - Bundle Use + Making</li>
                <li className="text-orange-600 font-semibold text-xs">✎ Shows "Manual" if you override auto-pull</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-1">3PL Provider (Green):</h4>
              <ul className="space-y-1">
                <li><strong>Stock</strong> = Auto-pulled from previous week (editable)</li>
                <li><strong>Est Sales</strong> = Expected pack sales</li>
                <li><strong>Calc Final</strong> = Stock + Received - Sales (calculated)</li>
                <li><strong>Actual Final</strong> = Real stock count from 3PL (end of week)</li>
                <li><strong>Days</strong> = Uses Actual Final if provided, else Calc Final</li>
                <li className="text-orange-700 font-semibold">✓ Bundles assembled at warehouse, not 3PL</li>
                <li className="text-purple-700 font-semibold">✓ Changes to previous weeks update live!</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
