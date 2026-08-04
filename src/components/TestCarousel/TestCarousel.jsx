// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";

// import {
//   FaLungs,
//   FaHeartbeat,
//   FaTint,
//   FaAllergies,
// } from "react-icons/fa";

// import {
//   GiKidneys,
//   GiLiver,
//   GiMicroscope,
//   GiTestTubes,
// } from "react-icons/gi";

// const tests = [
//   {
//     name: "Infertility",
//     icon: <GiMicroscope />,
//   },
//   {
//     name: "Allergy",
//     icon: <FaAllergies />,
//   },
//   {
//     name: "Liver",
//     icon: <GiLiver />,
//   },
//   {
//     name: "Heart",
//     icon: <FaHeartbeat />,
//   },
//   {
//     name: "Lungs",
//     icon: <FaLungs />,
//   },
//   {
//     name: "Kidney",
//     icon: <GiKidneys />,
//   },
//   {
//     name: "CBC",
//     icon: <FaTint />,
//   },
//   {
//     name: "Thyroid",
//     icon: <GiTestTubes />,
//   },
// ];

// export default function TestSlider() {
//   return (
//     <section className="py-20 back-color">

//       <Swiper
//         modules={[Pagination]}
//         pagination={{ clickable: true }}
//         spaceBetween={25}
//         slidesPerView={2}
//         breakpoints={{
//           640: {
//             slidesPerView: 3,
//           },
//           768: {
//             slidesPerView: 4,
//           },
//           1024: {
//             slidesPerView: 6,
//           },
//         }}
//       >
//         {tests.map((item, index) => (
//           <SwiperSlide key={index}>

//             <div className="flex flex-col items-center">

//               <div
//                 className="
//                   w-40
//                   h-40
//                   rounded-full
//                   bg-[#F5F3F3]
//                   flex
//                   justify-center
//                   items-center
//                   transition
//                   duration-300
//                   hover:shadow-xl
//                   cursor-pointer
//                 "
//               >
//                 <div className="text-[70px] text-blue-700">
//                   {item.icon}
//                 </div>
//               </div>

//               <h3 className="mt-5 text-lg font-medium text-blue-700">
//                 {item.name}
//               </h3>

//             </div>

//           </SwiperSlide>
//         ))}
//       </Swiper>

//     </section>
//   );
// }


import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import {
  FaLungs,
  FaHeartbeat,
  FaTint,
  FaAllergies,
} from "react-icons/fa";

import {
  GiKidneys,
  GiLiver,
  GiMicroscope,
  GiTestTubes,
} from "react-icons/gi";

const tests = [
  {
    name: "Infertility",
    icon: <GiMicroscope />,
  },
  {
    name: "Allergy",
    icon: <FaAllergies />,
  },
  {
    name: "Liver",
    icon: <GiLiver />,
  },
  {
    name: "Heart",
    icon: <FaHeartbeat />,
  },
  {
    name: "Lungs",
    icon: <FaLungs />,
  },
  {
    name: "Kidney",
    icon: <GiKidneys />,
  },
  {
    name: "CBC",
    icon: <FaTint />,
  },
  {
    name: "Thyroid",
    icon: <GiTestTubes />,
  },
];

export default function TestSlider() {
  return (
    <section id="tests" className="py-20 back-color">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center mb-14 text-lg text-gray-300 mt-3">
          We provide the below mantioned popular Tests
        </h2>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={25}
          slidesPerView={2}
          breakpoints={{
            640: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 6,
            },
          }}
        >
          {tests.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center group cursor-pointer">

                {/* Circle */}
                <div
                  className="
                    w-40
                    h-40
                    rounded-full
                    bg-green-50
                    border-2
                    border-green-500
                    flex
                    items-center
                    justify-center
                    shadow-md
                    transition-all
                    duration-300
                    group-hover:bg-green-500
                    group-hover:scale-105
                    group-hover:shadow-xl
                  "
                >
                  <div
                    className="
                      text-[70px]
                      text-green-600
                      transition-all
                      duration-300
                      group-hover:text-white
                    "
                  >
                    {item.icon}
                  </div>
                </div>

                {/* Name */}
                <h3
                  className="
                    mt-5
                    text-lg
                    font-semibold
                    text-green-600
                    transition-all
                    duration-300
                    group-hover:text-green-400
                  "
                >
                  {item.name}
                </h3>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );
}