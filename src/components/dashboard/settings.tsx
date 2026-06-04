'use client';

import { useState } from 'react';

interface ShippingRegion {
  id: string;
  name: string;
  rate: number;
  enabled: boolean;
}

export default function SettingsPage() {
  const [creditCardEnabled, setCreditCardEnabled] = useState(true);
  const [stripeEnabled, setStripeEnabled] = useState(true);
  const [freeShippingEnabled, setFreeShippingEnabled] = useState(false);
  const [standardShippingEnabled, setStandardShippingEnabled] = useState(true);
  const [expressShippingEnabled, setExpressShippingEnabled] = useState(false);
  
  const [shippingRegions, setShippingRegions] = useState<ShippingRegion[]>([
    { id: '1', name: 'Dhaka', rate: 10.99, enabled: false }
  ]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalOrdersOver, setModalOrdersOver] = useState('');
  const [modalShippingRate, setModalShippingRate] = useState('');
  const [editingRegionId, setEditingRegionId] = useState<string | null>(null);
  
  const [defaultTaxRate, setDefaultTaxRate] = useState('10.00');
  const [taxLabel, setTaxLabel] = useState('Sales Tax');
  const [includeTaxInPrice, setIncludeTaxInPrice] = useState(false);

  const handleAddRegion = () => {
    setEditingRegionId(null);
    setModalOrdersOver('');
    setModalShippingRate('');
    setIsModalOpen(true);
  };

  const handleEditRegion = (region: ShippingRegion) => {
    setEditingRegionId(region.id);
    setModalOrdersOver('');
    setModalShippingRate(region.rate.toString());
    setIsModalOpen(true);
  };

  const handleDeleteRegion = (id: string) => {
    setShippingRegions(shippingRegions.filter(region => region.id !== id));
  };

  const handleSaveModal = () => {
    if (editingRegionId) {
      setShippingRegions(shippingRegions.map(region => 
        region.id === editingRegionId 
          ? { ...region, rate: parseFloat(modalShippingRate) || 0 }
          : region
      ));
    } else {
      const newRegion: ShippingRegion = {
        id: Date.now().toString(),
        name: 'New Region',
        rate: parseFloat(modalShippingRate) || 0,
        enabled: false
      };
      setShippingRegions([...shippingRegions, newRegion]);
    }
    setIsModalOpen(false);
  };

  const toggleRegion = (id: string) => {
    setShippingRegions(shippingRegions.map(region =>
      region.id === id ? { ...region, enabled: !region.enabled } : region
    ));
  };

  const handleSaveSettings = () => {
    // console.log('Settings saved:', {
    //   creditCardEnabled,
    //   stripeEnabled,
    //   freeShippingEnabled,
    //   standardShippingEnabled,
    //   expressShippingEnabled,
    //   shippingRegions,
    //   defaultTaxRate,
    //   taxLabel,
    //   includeTaxInPrice
    // });
    alert('Settings saved successfully!');
  };

  const handleReset = () => {
    setCreditCardEnabled(true);
    setStripeEnabled(true);
    setFreeShippingEnabled(false);
    setStandardShippingEnabled(true);
    setExpressShippingEnabled(false);
    setShippingRegions([{ id: '1', name: 'Dhaka', rate: 10.99, enabled: false }]);
    setDefaultTaxRate('10.00');
    setTaxLabel('Sales Tax');
    setIncludeTaxInPrice(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 gap-8">
          {/* Left Column - Payment Methods */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="2"/>
              </svg>
              <h2 className="text-lg font-semibold">Payment Methods</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <div className="font-medium">Credit/Debit Card</div>
                  <div className="text-sm text-gray-500">Active</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={creditCardEnabled}
                    onChange={(e) => setCreditCardEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <div className="font-medium">Stripe</div>
                  <div className="text-sm text-gray-500">Active</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={stripeEnabled}
                    onChange={(e) => setStripeEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Methods (Shipping) */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="2"/>
                </svg>
                <h2 className="text-lg font-semibold">Payment Methods</h2>
              </div>
              <button className="text-gray-600 hover:text-gray-800">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <div className="font-medium">Free Shipping</div>
                  <div className="text-sm text-gray-500">Orders over $100</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={freeShippingEnabled}
                    onChange={(e) => setFreeShippingEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <div className="font-medium">Standard Shipping</div>
                  <div className="text-sm text-gray-500">$3.99 flat rate</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={standardShippingEnabled}
                    onChange={(e) => setStandardShippingEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b">
                <div>
                  <div className="font-medium">Express Shipping</div>
                  <div className="text-sm text-gray-500">$19.99 flat rate</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={expressShippingEnabled}
                    onChange={(e) => setExpressShippingEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 mb-4">
              <button
                onClick={() => handleDeleteRegion(shippingRegions[0]?.id)}
                className="text-red-500 hover:text-red-700"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
              <button
                onClick={() => shippingRegions[0] && handleEditRegion(shippingRegions[0])}
                className="text-gray-600 hover:text-gray-800"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
            </div>

            <div className="mb-4">
              <h3 className="font-semibold mb-3">Location-Based Shipping</h3>
              {shippingRegions.map((region) => (
                <div key={region.id} className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg mb-2">
                  <div>
                    <div className="font-medium">{region.name}</div>
                    <div className="text-sm text-gray-500">${region.rate.toFixed(2)} flat rate</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={region.enabled}
                      onChange={() => toggleRegion(region.id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>

            <button
              onClick={handleAddRegion}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              Add Region
            </button>
          </div>
        </div>

        {/* Tax Configuration */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-8">
          <div className="flex items-center gap-2 mb-6">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-lg font-semibold">Tax / VAT Configuration</h2>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Default Tax Rate (%)</label>
              <input
                type="text"
                value={defaultTaxRate}
                onChange={(e) => setDefaultTaxRate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Tax Label</label>
              <input
                type="text"
                value={taxLabel}
                onChange={(e) => setTaxLabel(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 mb-6">
            <input
              type="checkbox"
              id="includeTax"
              checked={includeTaxInPrice}
              onChange={(e) => setIncludeTaxInPrice(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="includeTax" className="text-sm text-gray-700">
              Include tax in product prices
            </label>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSaveSettings}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Save Settings
            </button>
            <button
              onClick={handleReset}
              className="bg-white text-gray-700 px-6 py-2 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
            <h3 className="text-lg font-semibold mb-4">Location-Based Shipping</h3>
            
            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-2">Orders Over</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-500">$</span>
                <input
                  type="text"
                  value={modalOrdersOver}
                  onChange={(e) => setModalOrdersOver(e.target.value)}
                  className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-600 mb-2">Shipping Rate ($)</label>
              <input
                type="text"
                value={modalShippingRate}
                onChange={(e) => setModalShippingRate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
              />
            </div>

            <button
              onClick={handleSaveModal}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}