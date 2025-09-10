"use client";

import Image from "next/image";
import animalImages, { AnimalImage } from "../../animals";
import Modal from "@/components/modal";

export default function PhotoModal({
  params: { id },
}: {
  params: { id: string };
}) {
  const photo: AnimalImage = animalImages.find((p) => p.id === id)!;

  return (
    <Modal>
      <div className="flex flex-col items-center text-center p-6">
        <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={photo.src}
            alt={photo.name}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
        <div className="mt-6">
          <h2 className="text-2xl font-bold text-gray-800">{photo.name}</h2>
          <h3 className="text-lg text-gray-600">{photo.location}</h3>
        </div>
      </div>
    </Modal>
  );
}
