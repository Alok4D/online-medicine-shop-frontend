"use client";

interface MetricCard {
  value: string;
  label: string;
}

interface TrustedBySectionProps {
  title?: string;
  description?: string;
  metrics?: MetricCard[];
  className?: string;
}

const defaultMetrics: MetricCard[] = [
  { value: "10,000+", label: "Products" },
  { value: "5,000+", label: "Customers" },
  { value: "98%", label: "Satisfaction" },
  { value: "24/7", label: "Support" },
];

export function TrustedBySection({
  title = "Trusted by Healthcare Professionals",
  description = "Join thousands of healthcare providers who rely on MedSupply Pro for quality medical equipment",
  metrics = defaultMetrics,
  className,
}: TrustedBySectionProps) {
  return (
    <section
      className={`bg-[#F3F8FF] rounded-xl py-12 sm:py-16 md:py-20 ${className || ""}`}
    >
      <div className="max-w-[1357px] w-[95%] mx-auto">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-700 mb-4">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto">
            {description}
          </p>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className=" rounded-xl border border-gray-200 shadow-sm p-6 sm:p-8 text-center"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#006CF9] mb-3">
                {metric.value}
              </div>
              <div className="text-sm sm:text-base text-gray-600 font-medium">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
