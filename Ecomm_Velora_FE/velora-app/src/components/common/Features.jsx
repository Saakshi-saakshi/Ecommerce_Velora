import { Truck, ShieldCheck, Headphones, RotateCcw } from "lucide-react";

function Features() {
  const features = [
    {
      icon: <Truck size={36} className="text-[#ff823a]" />,
      title: "Fast Delivery",
      desc: "Get your products delivered quickly and safely at your doorstep.",
    },
    {
      icon: <ShieldCheck size={36} className="text-[#ff823a]" />,
      title: "Secure Shopping",
      desc: "Shop with confidence with our secure payment and checkout systems.",
    },
    {
      icon: <RotateCcw size={36} className="text-[#ff823a]" />,
      title: "Easy Returns",
      desc: "Enjoy hassle-free 7 days return policy on all eligible products.",
    },
    {
      icon: <Headphones size={36} className="text-[#ff823a]" />,
      title: "24/7 Customer Support",
      desc: "We’re here for you anytime you need help or have queries.",
    },
  ];

  return (
    <section className="my-16">
      <h2 className="text-2xl font-bold text-center mb-10">
        Why Shop with <span className="text-[#ff823a]">Velora</span>?
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-4">
        {features.map((item, index) => (
          <div
  key={index}
  className="bg-gray-50 shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition transform hover:-translate-y-1"
  >
  <div className="flex justify-center mb-3">{item.icon}</div>
  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
  <p className="text-gray-600 text-sm">{item.desc}</p>
</div>
        ))}
      </div>
    </section>
  );
}

export default Features;
