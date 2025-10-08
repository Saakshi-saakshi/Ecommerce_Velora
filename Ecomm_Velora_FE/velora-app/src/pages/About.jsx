function About() {
  return (
    <div className="min-h-screen bg-[#fafafa] pt-28 pb-16 px-6 sm:px-12">
      {/* ---------- Hero Section ---------- */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bricolage font-bold text-gray-900 mb-3">
          About <span className="text-[#ff823a]">Velora</span>
        </h1>
        <p className="text-gray-600 text-lg font-medium">
          Where every card meets <span className="text-[#ff823a] font-semibold">value</span> and{" "}
          <span className="font-semibold">aura</span>.
        </p>
      </div>

      {/* ---------- Mission Section ---------- */}
      <section className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8 mb-10">
        <h2 className="text-2xl font-bricolage font-semibold text-gray-800 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-600 leading-relaxed">
          At <span className="font-semibold">Velora</span>, our mission is to redefine the way people
          shop online — by blending value, trust, and elegance. We aim to create an
          ecosystem where every purchase brings satisfaction, transparency, and
          inspiration. Whether it’s discovering new brands, supporting local
          sellers, or finding your next favorite product, Velora stands for quality
          that feels personal and rewarding.
        </p>
      </section>

      {/* ---------- What We Offer ---------- */}
      <section className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8 mb-10">
        <h2 className="text-2xl font-bricolage font-semibold text-gray-800 mb-4">
          What We Offer
        </h2>
        <ul className="list-disc ml-6 text-gray-600 space-y-2">
          <li>🛍️ A wide range of quality products from verified sellers.</li>
          <li>💳 Secure checkout and transparent pricing with no hidden costs.</li>
          <li>🚚 Fast, reliable delivery services across multiple regions.</li>
          <li>🤝 A seller platform that empowers businesses to grow.</li>
          <li>🌟 Personalized recommendations and seamless shopping experience.</li>
        </ul>
      </section>

      {/* ---------- Our Story ---------- */}
      <section className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8 mb-10">
        <h2 className="text-2xl font-bricolage font-semibold text-gray-800 mb-4">
          Our Story
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Founded with a passion for innovation, <span className="font-semibold">Velora</span> was built to 
          simplify shopping for customers while giving every seller an equal opportunity
          to shine. Our name, derived from "Value" and "Aura", reflects our belief 
          that every transaction can create something meaningful — an experience that
          resonates with both trust and delight.
        </p>
      </section>

      {/* ---------- Our Promise ---------- */}
      <section className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8 mb-10">
        <h2 className="text-2xl font-bricolage font-semibold text-gray-800 mb-4">
          Our Promise
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We promise to keep evolving with your needs — enhancing your shopping journey
          with secure technology, real-time updates, and meaningful customer support.
          Every card, every click, every product you see on Velora carries our assurance
          of authenticity and satisfaction.
        </p>
      </section>

      {/* ---------- Contact Section ---------- */}
      <section className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8">
        <h2 className="text-2xl font-bricolage font-semibold text-gray-800 mb-4">
          Get in Touch
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Have questions or feedback? We’d love to hear from you.  
          Your trust drives us forward every single day.
        </p>
        <p className="text-gray-700 font-medium">
          📧 Email: <a href="mailto:support@velora.com" className="text-[#ff823a] hover:underline">support@velora.com</a>
        </p>
        <p className="text-gray-700 font-medium mt-1">
          📍 Location: Bengaluru, India
        </p>
      </section>
    </div>
  );
}

export default About;
