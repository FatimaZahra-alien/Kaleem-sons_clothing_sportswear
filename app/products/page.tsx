import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Gymwear", image: "/gym.jpg", path: "/products/gymwear" },
  { name: "Casualwear", image: "/casual.jpg", path: "/products/casualwear" },
  { name: "Accessories", image: "/t1.jpg", path: "/products/accessories" },
];

export default function Products() {
  return (
    <section className="py-10">
      <h2 className="text-3xl font-bold text-center mb-8 text-[#3d2906]">
        Our Product Categories
      </h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={cat.path}
            className="group block bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden"
          >
            <Image
              src={cat.image}
              alt={cat.name}
              width={300}
              height={200}
              className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
            />
            <h3 className="text-lg font-semibold p-3 text-center text-[#3d2906]">
              {cat.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
