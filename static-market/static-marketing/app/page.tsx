import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#f5f0e6] text-gray-900">
 {/* 🏠 Hero Section */}
<section
  className="relative h-screen bg-cover bg-center flex flex-col items-center justify-center text-center text-[#3d2906]"
  style={{ backgroundImage: "url('/bg1.jpg')" }}
>
  <h2 className="text-5xl font-bold mb-4 drop-shadow-lg">Tailored Sportswear. Designed Around You.</h2>
  <p className="text-lg max-w-2xl mx-auto drop-shadow-md">
    Discover premium sportswear designed for performance, comfort, and timeless style — from gymwear to casuals.
  </p>
  <div className="mt-8">
    <a
      href="/products"
      className="px-6 py-3 bg-[#8c7853] hover:bg-[#6e5f3b] text-white rounded-lg font-semibold transition-colors"
    >
      Explore Collection
    </a>
  </div>
  
 
</section>


      {/* 🧵 About / Brand Story */}
      <section className="py-20 max-w-5xl mx-auto text-center px-4">
        <h3 className="text-3xl font-bold text-[#3d2906] mb-6">Our Story</h3>
         <p className="text-lg text-[#4a3a20] leading-relaxed">
      Kaleem & Sons was born from a simple belief — that true style isn’t about
      trends, it’s about **you**. Every person moves differently, works
      differently, and dreams differently. So why should their sportswear be the
      same?
    </p>

    <p className="text-lg text-[#4a3a20] leading-relaxed mt-6">
      What started as a small workshop crafting quality wear for local athletes
      has grown into a brand that celebrates individuality. Every stitch, every
      fabric, and every design we create is a promise — a promise to deliver
      comfort, confidence, and craftsmanship made just for you.
    </p>

    <p className="text-lg text-[#4a3a20] leading-relaxed mt-6">
      We don’t just make clothes. We make **your second skin** — tailored to your
      passion, your movement, and your journey. Because when you wear something
      made with heart, you don’t just look good — you feel unstoppable.
    </p>
      </section>

      {/* 🏋️ Product Categories Grid */}
      <section className="py-20 bg-[#f5f0e6]">
        <h3 className="text-3xl font-bold text-center mb-10 text-[#3d2906]">
          Explore Our Collections
        </h3>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          {[
            { name: "Gymwear", img: "/gym.jpg", path: "/products/gymwear" },
            { name: "Casualwear", img: "/casual.jpg", path: "/products/casualwear" },
            { name: "Accessories", img: "/t1.jpg", path: "/products/accessories" },
          ].map((cat) => (
            <a
              key={cat.name}
              href={cat.path}
              className="block bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden group"
            >
              <Image
                src={cat.img}
                alt={cat.name}
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition"
              />
              <h4 className="text-xl font-semibold p-4 text-center text-[#8c7853]">
                {cat.name}
              </h4>
            </a>
          ))}
        </div>
      </section>

      {/* ⭐ Best Sellers Section */}
<section className="py-20 bg-[#f5f0e6]">
  <div className="max-w-6xl mx-auto px-6 text-center">
    <h3 className="text-4xl font-bold text-[#3d2906] mb-12">Best Sellers</h3>

    {/* Container that makes it stand out */}
    <div className="bg-white border border-[#d7c8b6] rounded-2xl shadow-2xl p-10">
      <div className="grid md:grid-cols-3 gap-10">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-[#fdfaf6] rounded-xl shadow-md hover:shadow-lg overflow-hidden transition-transform transform hover:scale-105"
          >
            <Image
              src={`/product${i}.jpg`}
              alt={`Product ${i}`}
              width={400}
              height={300}
              className="w-full h-64 object-cover"
            />
            <div className="p-5">
              <h4 className="text-xl font-semibold text-[#3d2906]">
                Premium Hoodie #{i}
              </h4>
              <p className="text-[#6b5b43] mt-1">$49.99</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
 {/* 💪 Why Choose Us */}
<section className="py-20 bg-[#f5f0e6]">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse items-center gap-12 px-6">
    
    {/* 🖼️ Right Side Image */}
    <div className="w-full md:w-1/2 flex justify-center">
      <Image
        src="/gym.jpg" // 💡 Replace with your actual image file in /public
        alt="Why Choose Kaleem & Sons"
        width={600}
        height={400}
        className="rounded-2xl shadow-lg object-cover md:h-[420px] md:w-full"
      />
    </div>

    {/* 💬 Left Side Text */}
    <div className="w-full md:w-1/2 text-gray-800">
      <h3 className="text-3xl font-bold text-[#8c7853] mb-6 text-center md:text-left">
        Why Choose Kaleem & Sons?
      </h3>
      <p className="text-lg text-gray-700 mb-10 leading-relaxed text-center md:text-left">
        From generations of craftsmanship to modern innovation, we combine heritage,
        quality, and care. Every piece we make carries the warmth of tradition and the
        precision of excellence — made to stand out and last.
      </p>

      {/* ✅ Feature List */}
      <div className="grid grid-cols-2 gap-6">
        {[
          { icon: "🧵", title: "Premium Quality Fabric", text: "Sourced from trusted suppliers for long-lasting comfort." },
          { icon: "⚡", title: "Made for Performance", text: "Engineered for both durability and elegance." },
          { icon: "🌍", title: "Sustainably Crafted", text: "Committed to responsible production practices." },
          { icon: "🚚", title: "Worldwide Shipping", text: "Fast, reliable, and safely delivered to your door." },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition text-center md:text-left"
          >
            <div className="text-4xl mb-3 text-[#8c7853]">{item.icon}</div>
            <h4 className="font-semibold text-lg mb-1 text-gray-800">{item.title}</h4>
            <p className="text-gray-600 text-sm">{item.text}</p>
          </div>
        ))}
      </div>
    </div>

  </div>
</section>


      {/* 💬 Testimonials */}
      <section className="py-20 max-w-5xl mx-auto text-center px-4">
        <h3 className="text-3xl font-bold text-[#3d2906] mb-10">
          What Our Customers Say
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Ayesha Khan",
              review:
                "Absolutely love the quality! The gymwear is comfortable and durable — worth every rupee!",
            },
            {
              name: "Hamza Malik",
              review:
                "The designs are stylish yet practical. I wear Kaleem & Sons gear daily at the gym.",
            },
            {
              name: "Sara Ali",
              review:
                "Superb service and fabric quality. Definitely my go-to brand for sportswear.",
            },
          ].map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition"
            >
              <p className="italic text-gray-700 mb-4">“{t.review}”</p>
              <p className="font-semibold text-[#8c7853]">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 📣 CTA Banner */}
      <section className="text-center py-10 bg-[#cdbaa3]">
        <h3 className="text-3xl font-bold mb-4">Let’s Go Further Together</h3>
        <p className="text-gray-700 mb-6">
          Sign up for exclusive offers and latest releases.
        </p>
        <a
          href="mailto:info@kaleemandsons.com?subject=Inquiry%20About%20Our%20Products"
          className="px-6 py-3 bg-[#8c7853] hover:bg-[#6e5f3b] text-white rounded-lg font-semibold"
        >
          Shop Now
        </a>
      </section>

     
    </div>
  );
}
