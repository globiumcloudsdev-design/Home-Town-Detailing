import { FaStar, FaCarSide } from "react-icons/fa";
import { GiPaintRoller } from "react-icons/gi";
import { TbSunset2 } from "react-icons/tb";

export default function ServiceTestimonials() {
  const testimonials = [
    {
      service: "Car Detailing",
      highlight: "Perfect shine & spotless finish",
      name: "Ahmed Khan",
      rating: 5,
    },
    {
      service: "Ceramic Coating",
      highlight: "Mirror-like gloss & long-term protection",
      name: "Sara Malik",
      rating: 5,
    },
    {
      service: "Window Tinting",
      highlight: "Cooler rides with sleek style",
      name: "Bilal Hussain",
      rating: 4,
    },
  ];

  return (
    <div className="px-6 max-w-6xl mx-auto mt-10 mb-10">
      <h2 className="text-4xl font-serif font-bold text-center text-gray-900 mb-10">
        Trusted By Our Customers
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="bg-gray-900 text-yellow-500 rounded-xl shadow-lg p-6 
                       border border-yellow-500 hover:shadow-2xl hover:scale-105 
                       transition-transform duration-300"
          >
            <div className="flex flex-col items-center">
              {t.icon}
              {/* Rating Stars */}
              <div className="flex gap-1 my-3">
                {[...Array(t.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-500" />
                ))}
              </div>
              {/* Highlight */}
              <p className="text-lg font-medium text-center mb-4">
                {t.highlight}
              </p>
              {/* Name + Service */}
              <h4 className="font-bold text-xl">{t.name}</h4>
              <span className="text-sm text-gray-400">{t.service}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
