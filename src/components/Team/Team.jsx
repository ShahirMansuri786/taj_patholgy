const team = [
  {
    name: "Fardeen Mansuri",
    role: "Head Of Taj Pathology",
    image: "https://ui-avatars.com/api/?name=Fardeen+Mansuri&background=0D8ABC&color=fff&size=256",
  },
  {
    name: "Kahid Mansuri",
    role: "Head Of Taj X-Ray ",
    image: "https://ui-avatars.com/api/?name=Kahid+Mansuri&background=28A745&color=fff&size=256",
  },
  {
    name: "Shahir Mansuri",
    role: "Software Manager",
    image: "https://ui-avatars.com/api/?name=Shahir+Mansuri&background=6F42C1&color=fff&size=256",
  },
];

export default function Team() {
  return (
    <section id="our-team" className="back-color py-20 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl text-green-400 font-bold text-center  mb-14">
          Our Team
        </h2>

        <div className="flex flex-wrap justify-center gap-12">

          {team.map((member, index) => (
            <div
              key={index}
              className="w-72 text-center group cursor-pointer"
            >
              <img
                src={member.image}
                alt={member.name}
                className="
                  w-44
                  h-44
                  rounded-full
                  object-cover
                  mx-auto
                  border-4
                  border-white
                  shadow-lg
                  transition-all
                  duration-300
                  group-hover:scale-105
                  group-hover:shadow-2xl
                "
              />

              <h3 className="mt-5 text-2xl font-semibold text-green-400">
                {member.name}
              </h3>

              <p className="mt-2 text-lg text-gray-300">
                {member.role}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}