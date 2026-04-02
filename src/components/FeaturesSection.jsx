import menuIcon from "../image/dinner.svg";
import freshIcon from "../image/ingredients.svg";
import chefIcon from "../image/chef.svg";

const features = [
  {
    icon: menuIcon,
    title: "MENU FOR EVERY TASTE",
    desc: "A Delicious Variety to Satisfy Every Craving",
  },
  {
    icon: freshIcon,
    title: "ALWAYS FRESH INGREDIENTS",
    desc: "We believe that great food starts with great ingredients.",
  },
  {
    icon: chefIcon,
    title: "EXPERIENCED CHEFS",
    desc: "Crafted by an Expert - Inspired by Passion",
  },
];

function FeaturesSection() {
  return (
    <section className="py-12 md:py-20 bg-white overflow-hidden">
      
      {/* top dotted line */}
      <div className="mx-4 sm:mx-8 md:mx-[110px] h-[1px] bg-[linear-gradient(to_right,#9ca3af_0,#9ca3af_5px,transparent_5px,transparent_12px)] bg-[length:12px_2px] bg-repeat-x" />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-14 pb-10">
        
        {/* small gold line */}
        <div className="w-14 h-[3px] bg-[#da8700] mx-auto mb-3" />

        <p className="text-black text-sm font-cinzel font-semibold tracking-wider uppercase text-center mb-3 ">
          FEATURES
        </p>

        <h2 className="text-2xl font-cinzel font-bold text-black uppercase text-center mb-4 leading-snug tracking-wider">
          <span className="text-3xl">W</span>HY PEOPLE CHOOSE US
        </h2>

        <p className="text-gray-800 text-center text-lg max-w-2xl mx-auto mb-14 px-2">
          Our guests choose us not just for the food, but for the complete
          experience.
        </p>

        {/* features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {features.map((f) => (
            <div key={f.title} className="text-center max-w-sm mx-auto">
              
              {/* SVG Image */}
              <img
                src={f.icon}
                alt={f.title}
                className="w-32 h-16 mx-auto mb-5 scale-150"
              />

              <h3 className="text-lg md:text-xl font-bold text-black uppercase mb-2 mt-10">
                {f.title}
              </h3>

              <p className="text-black text-base md:text-lg font-bold">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* bottom dotted line */}
      <div className="mx-4 sm:mx-8 md:mx-[110px] h-[2px] bg-[linear-gradient(to_right,#9ca3af_0,#9ca3af_5px,transparent_5px,transparent_12px)] bg-[length:12px_2px] bg-repeat-x" />
    </section>
  );
}

export default FeaturesSection;