import {
  FaWhatsapp,
  FaPhoneAlt,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="bg-blue-50 py-20 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-800">
            Contact Me
          </h2>

          <p className="text-gray-500 mt-4">
            Book your appointment or ask any questions.
          </p>
        </div>

        <div className="grid gap-6 mt-12 md:grid-cols-2">

          {/* WhatsApp */}
          <a
            href="https://wa.me/917354525047?text=Hello%20I%20would%20like%20to%20book%20a%20blood%20test."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white rounded-2xl p-6 flex items-center gap-5 hover:bg-green-600 transition"
          >
            <FaWhatsapp size={40} />

            <div>
              <h3 className="text-xl font-semibold">
                WhatsApp
              </h3>

              <p>
                Chat with us instantly.
              </p>
            </div>
          </a>

          {/* Call */}
          <a
            href="tel:+917354525047"
            className="bg-blue-600 text-white rounded-2xl p-6 flex items-center gap-5 hover:bg-blue-700 transition"
          >
            <FaPhoneAlt size={36} />

            <div>
              <h3 className="text-xl font-semibold">
                Call Now
              </h3>

              <p>
                +91 98765 43210
              </p>
            </div>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/shahir_078"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-pink-500 text-white rounded-2xl p-6 flex items-center gap-5 hover:bg-pink-600 transition"
          >
            <FaInstagram size={38} />

            <div>
              <h3 className="text-xl font-semibold">
                Instagram
              </h3>

              <p>
                Follow our latest updates.
              </p>
            </div>
          </a>

          {/* Google Maps */}
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-500 text-white rounded-2xl p-6 flex items-center gap-5 hover:bg-red-600 transition"
          >
            <FaMapMarkerAlt size={38} />

            <div>
              <h3 className="text-xl font-semibold">
                Location
              </h3>

              <p>
                View on Google Maps
              </p>
            </div>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;