// import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

// function LandingPage() {
//   return (
//     <section
//       id="home"
//       className="relative min-h-screen bg-cover bg-center"
//       style={{
//         backgroundImage: "url('/background.jpg')",
//       }}
//     >
//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/70"></div>

//       {/* ================= NAVBAR ================= */}

//       <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/10">

//         <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12 py-5">

//           {/* Logo */}

//           <div className="flex items-center gap-3">

//             <div className="bg-green-500 text-white w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-bold">
//               TP
//             </div>

//             <div>
//               <h2 className="text-white text-xl font-bold">
//                 TajPathology
//               </h2>

//               <p className="text-green-400 text-xs">
//                 Diagnostic Laboratory
//               </p>
//             </div>

//           </div>

//           {/* Navigation */}

//           <ul className="hidden lg:flex items-center gap-10 text-white font-semibold">

//             <li>
//               <a href="#home" className="hover:text-green-400 duration-300">
//                 Home
//               </a>
//             </li>

//             <li>
//               <a href="#about" className="hover:text-green-400 duration-300">
//                 About Us
//               </a>
//             </li>

//             <li>
//               <a href="#services" className="hover:text-green-400 duration-300">
//                 Services
//               </a>
//             </li>

//             <li>
//               <a href="#why" className="hover:text-green-400 duration-300">
//                 Why Choose Us
//               </a>
//             </li>

//             <li>
//               <a href="#contact" className="hover:text-green-400 duration-300">
//                 Contact Us
//               </a>
//             </li>

//           </ul>

//         </div>

//       </nav>

//       {/* ================= HERO ================= */}

//       <div className="relative z-20 max-w-7xl mx-auto min-h-screen flex items-center pt-24">

//         <div className="grid lg:grid-cols-2 items-center gap-10 px-6 lg:px-12 w-full">

//           {/* Left Side */}

//           <div>

//             <p className="text-green-400 font-semibold uppercase tracking-widest">
//               Welcome To
//             </p>

//             <h1 className="text-5xl lg:text-7xl font-extrabold text-white mt-4 leading-tight">

//               Taj

//               <span className="text-green-400">
//                 Pathology
//               </span>

//             </h1>

//             <h2 className="text-3xl text-white mt-5 font-semibold">
//               Trusted Pathology &
//               <br />
//               Diagnostic Laboratory
//             </h2>

//             <p className="text-gray-300 mt-8 text-lg leading-8 max-w-xl">

//               We provide accurate blood tests, ECG, X-Ray,
//               urine tests, home sample collection and
//               fast digital reports with professional
//               healthcare services.

//             </p>

//             <div className="flex flex-wrap gap-5 mt-10">

             

//             </div>

//           </div>

//           {/* Right Side */}

//           <div className="hidden lg:flex justify-center">

//             <img
//               src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqlExknN_7E4BL-ESzytIBxDNG3uGw003Wo08Qig8Fbw&s=10"
//               alt="Doctor"
//               className="w-[480px] drop-shadow-2xl"
//             />

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }

// export default LandingPage;


import { useState } from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

function LandingPage() {
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const phone = form.phone.value;
    const city = form.city.value;
    const agree = form.agree.checked;

    if (!agree) {
      alert("Please accept the terms before submitting.");
      return;
    }

    const message = `Hello Taj Pathology,

I would like to book a test.

Name: ${name}
Mobile: ${phone}
City: ${city}`;

    window.open(
      `https://wa.me/918269515304?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setShowModal(false);
    form.reset();
  };

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: "url('/background.jpg')",
        }}
      >
        {/* Overlay */}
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

            {/* Menu */}

            <ul className="hidden lg:flex items-center gap-10 text-white font-semibold">

              <li>
                <a href="#home" className="hover:text-green-400">
                  Home
                </a>
              </li>

              <li>
                <a href="#our-team" className="hover:text-green-400">
                  About Us
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-green-400">
                  Services
                </a>
              </li>

              <li>
                <a href="#why" className="hover:text-green-400">
                  Why Choose Us
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-green-400">
                  Contact Us
                </a>
              </li>

            </ul>
          </div>
        </nav>

        {/* ================= HERO ================= */}

        <div className="relative z-20 max-w-7xl mx-auto min-h-screen flex items-center pt-24">

          <div className="grid lg:grid-cols-2 items-center gap-10 px-6 lg:px-12 w-full">

            {/* Left */}

            <div>

              <p className="text-green-400 font-semibold uppercase tracking-widest">
                Welcome To
              </p>

              <h1 className="text-5xl lg:text-7xl font-extrabold text-white mt-4">
                Taj
                <span className="text-green-400">Pathology & X-ray</span>
              </h1>

              <h2 className="text-3xl text-white mt-5 font-semibold">
                Trusted Pathology
                <br />
                Diagnostic Laboratory
              </h2>

              <p className="text-gray-300 mt-8 text-lg leading-8 max-w-xl">
                We provide accurate Blood Tests, ECG,
                X-Ray, Home Collection, Urine Tests,
                Health Packages and Digital Reports with
                professional healthcare services.
              </p>

              {/* Buttons */}

              <div className="flex flex-wrap gap-5 mt-10">

                <button
                  onClick={() => setShowModal(true)}
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition"
                >
                  Book Your Test
                </button>

                <a
                  href="#contact"
                  className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-full font-semibold transition"
                >
                  Contact Us
                </a>

              </div>

            </div>

            {/* Right */}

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

      {/* ================= BOOK TEST MODAL ================= */}

      {showModal && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[999] px-4">

          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative">

            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-5 text-3xl text-gray-500 hover:text-red-500"
            >
              ×
            </button>

            <h2 className="text-3xl font-bold text-center text-green-600 mb-8">
              Book Your Test Today
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                name="name"
                type="text"
                required
                placeholder="Full Name"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                name="phone"
                type="tel"
                required
                placeholder="Mobile Number"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                name="city"
                type="text"
                required
                placeholder="City"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <label className="flex items-start gap-3 text-sm text-gray-600">

                <input
                  name="agree"
                  type="checkbox"
                  className="mt-1 accent-green-500"
                />

                <span>
                  I agree to receive updates and messages
                  on <b>WhatsApp</b>, <b>SMS</b> and
                  <b> Email</b>.
                </span>

              </label>

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition"
              >
                Submit
              </button>

              <p className="text-center text-xs text-gray-500">
                *Prices are subject to change as per city.
              </p>

            </form>

          </div>

        </div>

      )}
    </>
  );
}

export default LandingPage;