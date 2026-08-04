import {
  FaUserMd,
  FaHome,
  FaClock,
  FaShieldAlt,
  FaFileMedical,
  FaSmile,
} from "react-icons/fa";

const features = [
  {
    icon: <FaUserMd className="text-5xl text-blue-600" />,
    title: "Experienced Technician",
    description: "Professional medical laboratory technician with years of practical experience.",
  },
  {
    icon: <FaHome className="text-5xl text-green-600" />,
    title: "Home Sample Collection",
    description: "Comfortable and safe blood collection service at your home.",
  },
  {
    icon: <FaClock className="text-5xl text-orange-500" />,
    title: "Quick Service",
    description: "Fast appointment scheduling and timely sample collection.",
  },
  {
    icon: <FaShieldAlt className="text-5xl text-purple-600" />,
    title: "Safe & Hygienic",
    description: "Strict hygiene standards followed during every visit.",
  },
  {
    icon: <FaFileMedical className="text-5xl text-red-500" />,
    title: "Accurate Reports",
    description: "Reliable reports from trusted diagnostic laboratories.",
  },
  {
    icon: <FaSmile className="text-5xl text-pink-500" />,
    title: "Friendly Support",
    description: "Easy communication through WhatsApp and phone support.",
  },
];

function WhyChooseUs() {
  return (
    <section id="why" className="back-color py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center">
          <h2 className="text-4xl text-green-500 font-bold">
            Why Choose Us?
          </h2>

          <p className="text-white mt-4">
            Trusted healthcare services with quality, care and convenience.
          </p>
        </div>

        <div className="grid gap-8 mt-14 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => (
            <div
              key={index}
              className=" card-color bg-gray-50 rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mb-5">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold">
                {feature.title}
              </h3>

              <p className="text-gray-500 mt-3 leading-7">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;