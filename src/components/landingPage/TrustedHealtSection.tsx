


const TrustedHealtSection = () => {
  return (
    <section className="bg-gray-50 py-16 md:py-20 lg:py-24">
      <div className="max-w-[1357px] mx-auto px-6 lg:px-8">

        {/* Why Shop With Us */}


        {/* Trusted by Healthcare Professionals */}
        <div className="mt-6 md:mt-24 text-center bg-[#006CF90D] py-10 px-6 rounded-md ">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Trusted by Healthcare Professionals
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-16">
            Join thousands of healthcare providers who rely on MedSupply Pro
            for quality medical equipment and supplies.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {/* Stat 1 */}
            <div className=" border-2 border-[#006CF90D] p-8 text-center rounded-md">
              <div className="text-4xl md:text-5xl font-semibold text-blue-600 mb-3">
                10,000+
              </div>
              <p className="text-lg font-medium text-gray-700">Products</p>
            </div>

            {/* Stat 2 */}
            <div className="border-2 border-[#006CF90D] p-8 text-center rounded-md">
              <div className="text-4xl md:text-5xl font-semibold text-blue-600 mb-3">
                5,000+
              </div>
              <p className="text-lg font-medium text-gray-700">Customers</p>
            </div>

            {/* Stat 3 */}
            <div className="border-2 border-[#006CF90D] p-8 text-center rounded-md">
              <div className="text-4xl md:text-5xl font-semibold text-blue-600 mb-3">
                98%
              </div>
              <p className="text-lg font-medium text-gray-700">Satisfaction</p>
            </div>

            {/* Stat 4 */}
            <div className="border-2 border-[#006CF90D] p-8 text-center rounded-md">
              <div className="text-4xl md:text-5xl font-semibold text-blue-600 mb-3">
                24/7
              </div>
              <p className="text-lg font-medium text-gray-700">Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedHealtSection;