export default function Contact() {
  return (
    <section id="contact" className=" scroll-m-20 relative py-24 bg-linear-to-b from-rose-50 via-pink-100 to-rose-50 overflow-hidden">

      {/* Glow blobs */}
      <div className="absolute w-60 h-60 bg-rose-200 rounded-full blur-3xl opacity-40 top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-rose-300 rounded-full blur-3xl opacity-40 bottom-10 right-10"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* LEFT COLUMN */}
        <div>
          <h2 className="text-4xl font-semibold text-rose-700 mb-6">
            Contact Us
          </h2>

          {/* Contact info */}
          <div className="space-y-4 text-rose-700 text-lg">
            <p className="flex items-center space-x-3">
              <span>📞</span>
              <span>(813) 987-2267</span>
            </p>

            <p className="flex items-center space-x-3">
              <span>📍</span>
              <span>4941 E Busch Blvd Suite 160, Tampa, FL 33617</span>
            </p>
          </div>

          {/* Business hours */}
          <h3 className="text-2xl font-semibold text-rose-700 mt-10 mb-3">
            Business Hours
          </h3>

          <div className="text-rose-600 space-y-2 text-lg">
            <p>Mon–Fri: 10AM – 7PM</p>
            <p>Saturday: 10AM – 7PM</p>
            <p>Sunday: 11AM – 5PM</p>
          </div>
        </div>

        {/* RIGHT COLUMN — MAP */}
        <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-lg border border-rose-200 overflow-hidden">
          <iframe
            className="w-full h-[350px] rounded-3xl"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3519.82588!2d-82.5185!3d27.96102!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c2c2557bb29abc%3A0xa741d2b3b4f0b95a!2sTampa!5e0!3m2!1sen!2sus!4v123456789"
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </section>
  );
}
