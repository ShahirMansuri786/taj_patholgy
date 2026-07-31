import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

function LandingPage() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/background.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* ================= NAVBAR ================= */}

      <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/10">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12 py-5">

          {/* Logo */}

          <div className="flex items-center gap-3">

            <div className="bg-green-500 text-white w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-bold">
              TP
            </div>

            <div>
              <h2 className="text-white text-xl font-bold">
                TajPathology
              </h2>

              <p className="text-green-400 text-xs">
                Diagnostic Laboratory
              </p>
            </div>

          </div>

          {/* Navigation */}

          <ul className="hidden lg:flex items-center gap-10 text-white font-semibold">

            <li>
              <a href="#home" className="hover:text-green-400 duration-300">
                Home
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-green-400 duration-300">
                About Us
              </a>
            </li>

            <li>
              <a href="#services" className="hover:text-green-400 duration-300">
                Services
              </a>
            </li>

            <li>
              <a href="#why" className="hover:text-green-400 duration-300">
                Why Choose Us
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-green-400 duration-300">
                Contact Us
              </a>
            </li>

          </ul>

        </div>

      </nav>

      {/* ================= HERO ================= */}

      <div className="relative z-20 max-w-7xl mx-auto min-h-screen flex items-center pt-24">

        <div className="grid lg:grid-cols-2 items-center gap-10 px-6 lg:px-12 w-full">

          {/* Left Side */}

          <div>

            <p className="text-green-400 font-semibold uppercase tracking-widest">
              Welcome To
            </p>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-white mt-4 leading-tight">

              Taj

              <span className="text-green-400">
                Pathology
              </span>

            </h1>

            <h2 className="text-3xl text-white mt-5 font-semibold">
              Trusted Pathology &
              <br />
              Diagnostic Laboratory
            </h2>

            <p className="text-gray-300 mt-8 text-lg leading-8 max-w-xl">

              We provide accurate blood tests, ECG, X-Ray,
              urine tests, home sample collection and
              fast digital reports with professional
              healthcare services.

            </p>

            <div className="flex flex-wrap gap-5 mt-10">

             

            </div>

          </div>

          {/* Right Side */}

          <div className="hidden lg:flex justify-center">

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqlExknN_7E4BL-ESzytIBxDNG3uGw003Wo08Qig8Fbw&s=10"
              alt="Doctor"
              className="w-[480px] drop-shadow-2xl"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default LandingPage;