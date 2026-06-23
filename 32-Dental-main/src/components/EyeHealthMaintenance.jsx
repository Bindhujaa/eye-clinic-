import React from "react";

const items = [
  {
    title: "Follow the 20-20-20 rule (Look 20ft away every 20 mins for 20s)",
    icon: "https://img.icons8.com/ios/100/monitor.png",
  },
  {
    title: "Wear UV-blocking sunglasses outdoors",
    icon: "https://img.icons8.com/ios/100/sun-glasses.png",
  },
  {
    title: "Eat green leafy veggies and carrot nutrients",
    icon: "https://img.icons8.com/ios/100/carrot.png",
  },
  {
    title: "Keep screen at an arm's distance",
    icon: "https://img.icons8.com/ios/100/ruler.png",
  },
  {
    title: "Blink consciously and frequently",
    icon: "https://img.icons8.com/ios/100/visible.png",
  },
  {
    title: "Ensure adequate room illumination",
    icon: "https://img.icons8.com/ios/100/idea.png",
  },
  {
    title: "Avoid rubbing eyes with unwashed hands",
    icon: "https://img.icons8.com/ios/100/clean.png",
  },
  {
    title: "Schedule routine yearly eye checks",
    icon: "https://img.icons8.com/ios/100/doctor-male.png",
  },
];

const EyeHealthMaintenance = () => {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-4xl font-extrabold text-slate-900 mb-2">
        Eye Health Maintenance
      </h2>
      <div className="w-24 h-1 bg-eyeGold-400 mx-auto rounded-full mb-12"></div>
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-12 gap-x-6 px-4">
        {items.map((item, index) => (
          <div key={index} className="flex flex-col items-center text-center group">
            <div className="w-24 h-24 mb-4 rounded-full bg-eyeTeal-50 flex items-center justify-center border border-eyeTeal-100 group-hover:bg-eyeGold-100 transition-colors duration-300">
              <img src={item.icon} alt={item.title} className="w-12 h-12 object-contain" />
            </div>
            <p className="text-sm font-semibold text-slate-700 leading-snug max-w-[200px]">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EyeHealthMaintenance;
