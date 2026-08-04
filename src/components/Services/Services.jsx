import {
  FaTint,
  FaHeartbeat,
  FaHome,
  FaSyringe,
  FaFileMedical,
  FaFlask,
} from "react-icons/fa";

const services = [
  {
    title: "Blood Test",
    icon: <FaTint className="text-4xl text-red-500" />,
    desc: "CBC, Blood Sugar, Lipid Profile and other laboratory tests.",
  },
  {
    title: "ECG",
    icon: <FaHeartbeat className="text-4xl text-pink-500" />,
    desc: "Professional ECG testing at your home.",
  },
  {
    title: "Urine Test",
    icon: <FaFlask className="text-4xl text-yellow-500" />,
    desc: "Routine urine examination and laboratory testing.",
  },
  {
    title: "Home Collection",
    icon: <FaHome className="text-4xl text-green-600" />,
    desc: "Convenient home sample collection service.",
  },
  {
    title: "X-Ray Service",
    icon: <FaSyringe className="text-4xl text-blue-600" />,
    desc: "Safe and accurate X-Ray service.",
  },
  {
    title: "Health Packages",
    icon: <FaFileMedical className="text-4xl text-purple-600" />,
    desc: "Complete body health check-up packages.",
  },
];

function Services() {
  return (
    <section id="services" className="back-color bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-green-400 ">
            Our Services
          </h2>

          <p className="text-white mt-3">
            We provide reliable and professional laboratory services at your
            doorstep.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-color bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 text-center"
            >
              <div className="flex justify-center mb-4">
                {service.icon}
              </div>

              <h3 className="text-xl font-semibold text-gray-800">
                {service.title}
              </h3>

              <p className="text-gray-500 mt-3">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;