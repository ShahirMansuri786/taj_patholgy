import {
  FaUserDoctor,
  FaHouseMedical,
  FaFileMedical,
  FaClock,
} from "react-icons/fa6";

function About() {
  return (
    <section id="about" className="bg-white py-16 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-center">
          About Me
        </h2>

        <p className="text-center text-gray-600 mt-3 max-w-2xl mx-auto">
          I am a certified Medical Laboratory Technician providing reliable
          diagnostic services with home sample collection. My goal is to deliver
          accurate reports, timely service, and a comfortable experience for
          every patient.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-12">

          <div className="bg-blue-50 rounded-2xl p-6 shadow">

            <FaUserDoctor className="text-4xl text-blue-600" />

            <h3 className="font-bold text-xl mt-4">
              Experienced Technician
            </h3>

            <p className="text-gray-600 mt-2">
              8+ years of experience in pathology, blood collection,
              diagnostic testing, and patient care.
            </p>

          </div>

          <div className="bg-green-50 rounded-2xl p-6 shadow">

            <FaHouseMedical className="text-4xl text-green-600" />

            <h3 className="font-bold text-xl mt-4">
              Home Sample Collection
            </h3>

            <p className="text-gray-600 mt-2">
              Convenient home visits for blood collection with proper
              hygiene and safety.
            </p>

          </div>

          <div className="bg-pink-50 rounded-2xl p-6 shadow">

            <FaFileMedical className="text-4xl text-pink-600" />

            <h3 className="font-bold text-xl mt-4">
              Accurate Reports
            </h3>

            <p className="text-gray-600 mt-2">
              Reports are generated using trusted laboratory standards
              with high accuracy.
            </p>

          </div>

          <div className="bg-yellow-50 rounded-2xl p-6 shadow">

            <FaClock className="text-4xl text-yellow-500" />

            <h3 className="font-bold text-xl mt-4">
              Fast Service
            </h3>

            <p className="text-gray-600 mt-2">
              Same-day collection available with quick report delivery,
              depending on the test.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;