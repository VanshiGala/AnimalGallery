import animalImages, { AnimalImage } from "../animals";
import Image from "next/image";

export default async function PhotoDisplay({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo: AnimalImage = animalImages.find((p) => p.id === id)!;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-gray-50">
      {/* Name */}
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6 text-center">
        {photo.name}
      </h1>

      {/* Image */}
      <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl h-80 sm:h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-lg mb-6">
        <Image
          alt={photo.name}
          src={photo.src}
          fill
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Location */}
      <h3 className="text-lg sm:text-xl text-gray-600">{photo.location}</h3>
    </div>
  );
}
