// "use client";

// import Footer from "../components/Footer";
// import Header from "../components/Header";

// export default function Contact() {
//   return (
//     <div>
//       <Header />

//       {/* Hero Section */}
//       <section className="bg-sky-50 py-16 px-6 mt-20 text-center">
//         <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//           Contact <span className="text-yellow-500">Us</span>
//         </h1>
//         <p className="text-gray-600 max-w-2xl mx-auto">
//           Have a question or want to book an appointment?  
//           We’d love to hear from you! Fill out the form below or reach us through our contact details.
//         </p>
//       </section>

//       {/* Contact Form Section */}
//       <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
//         {/* Contact Info */}
//         <div className="bg-white shadow-lg rounded-2xl p-8">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-4">
//             Get in Touch
//           </h2>
//           <p className="text-gray-600 mb-6">
//             Our team is always ready to assist you with your car care needs.
//           </p>

//           <div className="space-y-4">
//             <p className="text-gray-700">
//               📍 <span className="font-medium">Address:</span> Karachi, Pakistan
//             </p>
//             <p className="text-gray-700">
//               📞 <span className="font-medium">Phone:</span> +92 300 1234567
//             </p>
//             <p className="text-gray-700">
//               ✉️ <span className="font-medium">Email:</span> info@cardetailing.com
//             </p>
//           </div>
//         </div>

//         {/* Contact Form */}
//         <form className="bg-white shadow-lg rounded-2xl p-8 space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Full Name
//             </label>
//             <input
//               type="text"
//               placeholder="Enter your name"
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Email Address
//             </label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Message
//             </label>
//             <textarea
//               rows="5"
//               placeholder="Write your message..."
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
//             ></textarea>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-lg transition"
//           >
//             Send Message
//           </button>
//         </form>
//       </section>

//       <Footer />
//     </div>
//   );
// }







"use client";

import { useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    webName: "Home Town Car Detailing" // You can change this based on your site
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("https://car-detailling-dashboard.vercel.app/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          message: "",
          webName: "Home Town Car Detailing"
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Header />

      {/* Hero Section */}
      <section className="bg-sky-50 py-16 px-6 mt-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Contact <span className="text-yellow-500">Us</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Have a question or want to book an appointment?  
          We love to hear from you! Fill out the form below or reach us through our contact details.
        </p>
      </section>

      {/* Contact Form Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-6">
            Our team is always ready to assist you with your car care needs.
          </p>

          <div className="space-y-4">
            <p className="text-gray-700">
              📍 <span className="font-medium">Address:</span> Texas, USA
            </p>
            <p className="text-gray-700">
              📞 <span className="font-medium">Phone:</span> 817-210-3644
            </p>
            <p className="text-gray-700">
              ✉️ <span className="font-medium">Email:</span>  hometownautodetailer@gmail.com
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-2xl p-8 space-y-6">
          {/* Status Messages */}
          {submitStatus === "success" && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              Thank you for your message! Well get back to you soon.
            </div>
          )}
          
          {submitStatus === "error" && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              Sorry, there was an error sending your message. Please try again.
            </div>
          )}

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-300 text-white font-semibold py-2 rounded-lg transition"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </section>

      <Footer />
    </div>
  );
}