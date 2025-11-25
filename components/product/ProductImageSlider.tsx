"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import { StrapiImage, getImageUrl } from "@/lib/api";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface ProductImageSliderProps {
  imagenes: StrapiImage[];
  nombre: string;
}

export function ProductImageSlider({
  imagenes,
  nombre,
}: ProductImageSliderProps) {
  if (!imagenes || imagenes.length === 0) {
    return (
      <div className="relative w-full aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
        <span className="text-gray-400">Sin imágenes</span>
      </div>
    );
  }

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={0}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      className="rounded-lg"
    >
      {imagenes.map((imagen) => (
        <SwiperSlide key={imagen.id}>
          <div className="relative w-full aspect-square">
            <Image
              src={getImageUrl(imagen)}
              alt={imagen.attributes.alternativeText || nombre}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

