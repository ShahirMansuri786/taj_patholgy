import {
  FaWhatsapp,
  FaPhoneAlt,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className=" back-color bg-blue-50 py-20 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-green-400">
            Contact Us
          </h2>

          <p className="text-1xl text-gray-200 mt-4">
            Book your appointment or ask any questions.
          </p>
        </div>

        <div className="grid gap-6 mt-12 md:grid-cols-2">

          {/* WhatsApp */}
          <a
            href="https://wa.me/918269515304?text=Hello%20I%20would%20like%20to%20book%20a%20blood%20test."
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
            href="tel:+918269515304"
            className="bg-blue-600 text-white rounded-2xl p-6 flex items-center gap-5 hover:bg-blue-700 transition"
          >
            <FaPhoneAlt size={36} />

            <div>
              <h3 className="text-xl font-semibold">
                Call Now
              </h3>

              <p>
                +91 82695 15304
              </p>
            </div>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/tajpathology"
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
            href="https://www.google.com/maps/place/Taj+Pathology+Lab+%26+ECG+Center/@23.5719194,76.4763717,17.29z/data=!4m6!3m5!1s0x397b551af6d1842f:0x930974e50516bf87!8m2!3d23.5713589!4d76.4791161!16s%2Fg%2F11v3nnvd8_?entry=ttu&g_ep=EgoyMDI2MDcyOC4wIKXMDSoASAFQAw%3D%3D"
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