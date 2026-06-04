import { Truck, ShieldCheck, Clock, MapPin } from 'lucide-react';
import React from 'react';

const ShippingPolicy = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden mt-12">
                {/* Header */}
                <div className="bg-[#0f172a] py-12 px-8 text-center text-white relative">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Truck size={120} />
                    </div>
                    <h1 className="text-4xl font-extrabold uppercase tracking-tight">Shipping Policy</h1>
                    <p className="text-blue-400 mt-2 font-medium">Reliable Delivery for Vital Medical Supplies</p>
                </div>

                <div className="p-8 sm:p-12 space-y-12">
                    {/* Processing Time */}
                    <div className="flex gap-6 items-start">
                        <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                            <Clock size={28} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">Order Processing Time</h2>
                            <p className="text-gray-600 leading-relaxed">
                                All orders are processed within <strong>1-2 business days</strong>. Orders are not shipped or delivered on weekends or holidays. If we are experiencing a high volume of orders, shipments may be delayed by a few days. Please allow additional days in transit for delivery.
                            </p>
                        </div>
                    </div>

                    {/* Shipping Rates & Estimates */}
                    <div className="flex gap-6 items-start">
                        <div className="bg-green-100 p-3 rounded-xl text-green-600">
                            <Truck size={28} />
                        </div>
                        <div className="w-full">
                            <h2 className="text-xl font-bold text-gray-900 mb-3">Shipping Rates & Delivery Estimates</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-gray-200">
                                            <th className="py-3 font-semibold text-gray-900">Shipping Method</th>
                                            <th className="py-3 font-semibold text-gray-900">Estimated Delivery</th>
                                            <th className="py-3 font-semibold text-gray-900">Shipping Cost</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-gray-600">
                                        <tr className="border-b border-gray-100">
                                            <td className="py-4">Standard Shipping</td>
                                            <td className="py-4">3-5 Business Days</td>
                                            <td className="py-4 font-medium text-green-600">Free over $100</td>
                                        </tr>
                                        <tr className="border-b border-gray-100">
                                            <td className="py-4">Expedited Shipping</td>
                                            <td className="py-4">1-2 Business Days</td>
                                            <td className="py-4 text-blue-600">$15.00</td>
                                        </tr>
                                        <tr>
                                            <td className="py-4">Medical Priority</td>
                                            <td className="py-4">Next Business Day</td>
                                            <td className="py-4 text-blue-600">$35.00</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Shipment Confirmation & Tracking */}
                    <div className="flex gap-6 items-start">
                        <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
                            <ShieldCheck size={28} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">Shipment Confirmation & Order Tracking</h2>
                            <p className="text-gray-600 leading-relaxed">
                                You will receive a Shipment Confirmation email once your order has shipped containing your tracking number(s). The tracking number will be active within 24 hours. You can also track your order directly through our <a href="/track-order" className="text-blue-600 hover:underline">Track Order</a> page.
                            </p>
                        </div>
                    </div>

                    {/* International Shipping */}
                    <div className="flex gap-6 items-start">
                        <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
                            <MapPin size={28} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">International Shipping Policy</h2>
                            <p className="text-gray-600 leading-relaxed">
                                We currently ship to a limited number of countries outside the United States. International orders may be subject to import duties and taxes (including VAT), which are incurred once a shipment reaches your destination country. E&E Medicals is not responsible for these charges if they are applied and are your responsibility as the customer.
                            </p>
                        </div>
                    </div>

                    {/* Damages Block */}
                    <div className="bg-red-50 p-6 rounded-2xl border border-red-100 italic text-red-800">
                        <h3 className="font-bold mb-2 not-italic">Damages & Lost Packages</h3>
                        E&E Medicals is not liable for any products damaged or lost during shipping. If you received your order damaged, please contact the shipment carrier to file a claim. Please save all packaging materials and damaged goods before filing a claim.
                    </div>

                    {/* Contact Info Footer */}
                    <div className="pt-10 border-t border-gray-100 text-center">
                        <p className="text-gray-500 mb-2">Need assistance with your shipment?</p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6 text-sm font-semibold">
                            <span className="text-gray-900">Email: sales@eemedicals.com</span>
                            <span className="text-gray-900">Support: 1-800-305-6069</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShippingPolicy;
