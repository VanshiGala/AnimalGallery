import animalImages from "./animals";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="container mx-auto py-4 text-center font-semibold text-2xl">
      <h1>Welcome to the world of Animals!</h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-4 mt-4">
        {animalImages.map(({ id, name, src }) => (
          <Link key={id} href={`/photo-feed/${id}`}>
            <div className="relative w-full h-48 overflow-hidden rounded-lg shadow-md transform transition duration-300 hover:scale-105 hover:shadow-xl">
              <Image
                alt={name}
                src={src}
                fill
                className="object-cover"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
