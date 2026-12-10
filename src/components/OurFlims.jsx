import { useEffect, useState } from "react";
import coupleShoot from "../assets/CinematicPhoto/Couple-Shoot.png";
import babyShoot from "../assets/CinematicPhoto/Baby-Shoot.png";
import preWedding from "../assets/CinematicPhoto/pre-wedding.png";
import celebrityPoster from "../assets/CinematicPhoto/Celebrity-poster.png";
import maternityPoster from "../assets/CinematicPhoto/maternity-poster.png";
import shopOpening from "../assets/CinematicVideo/Shop-OpeningShoot.mp4";
import modelShoot from "../assets/CinematicVideo/Model-shoot.mp4";
import maternityShoot from "../assets/CinematicVideo/Maternity-Shoot.mp4";
import festiveShoot from "../assets/CinematicVideo/festive-shoot.mp4";
import celebrityShoot from "../assets/CinematicVideo/Celebrity-Shoot.mp4";

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  X,
} from "lucide-react";

const filmCollections = {
  images: [
    {
      title: "Couple Shoot",
      description:
        "Beautifully captured moments that reflect your connection, emotions, and story.",
      src: coupleShoot,
    },
    {
      title: "Baby Shoot",
      description:
        "Precious little moments captured naturally to create memories you can cherish forever.",
      src: babyShoot,
    },
    {
      title: "Pre-Wedding Shoot",
      description:
        "A personal photo story capturing your connection before the wedding day.",
      src: preWedding,
    },
  ],

  videos: [
    {
      title: "Celebrity Shoot",
      description:
        "Premium cinematic visuals capturing personality, style, and memorable moments.",
      src: celebrityShoot,
      poster: celebrityPoster,
    },
    {
      title: "Shop Opening",
      description:
        "A cinematic glimpse of your new beginning, celebration, and grand opening.",
      src: shopOpening,
    },
    {
      title: "Festive Shoot",
      description:
        "Colorful celebrations and joyful moments transformed into cinematic memories.",
      src: festiveShoot,
    },
    {
      title: "Model Shoot",
      description:
        "Stylish cinematic visuals created to highlight personality, fashion, and confidence.",
      src: modelShoot,
    },
    {
      title: "Maternity Shoot",
      description:
        "Beautiful moments of motherhood captured with emotion, elegance, and warmth.",
      src: maternityShoot,
      poster: maternityPoster,
    },
  ],
};

const OurFlims = () => {
  const [mediaType, setMediaType] = useState("images");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleSlides, setVisibleSlides] = useState(3);
  const [previewMedia, setPreviewMedia] = useState(null);

  const slides = filmCollections[mediaType];

  // Responsive number of cards
  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth >= 1024) {
        setVisibleSlides(3);
      } else if (window.innerWidth >= 768) {
        setVisibleSlides(2);
      } else {
        setVisibleSlides(1);
      }
    };

    updateSlides();

    window.addEventListener("resize", updateSlides);

    return () => {
      window.removeEventListener("resize", updateSlides);
    };
  }, []);

  // Reset carousel when changing Images / Videos
  useEffect(() => {
    setCurrentIndex(0);
  }, [mediaType]);

  // Close preview using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setPreviewMedia(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const maxIndex = Math.max(0, slides.length - visibleSlides);

  const showNext = () => {
    setCurrentIndex((prev) => {
      if (prev >= maxIndex) return 0;
      return prev + 1;
    });
  };

  const showPrevious = () => {
    setCurrentIndex((prev) => {
      if (prev <= 0) return maxIndex;
      return prev - 1;
    });
  };

  const handleMediaTypeChange = (type) => {
    setMediaType(type);
    setCurrentIndex(0);
  };

  const openPreview = (item) => {
    setPreviewMedia({
      ...item,
      type: mediaType,
    });
  };

  return (
    <>
      <section
        id="our-cinematics"
        className="w-full bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="page-container">
          {/* Section Heading */}
          <div className="mb-10 text-center">
            <p className="section-kicker">
              A look at our work
            </p>

            <h2 className="section-title">
              Our Cinematics
            </h2>

            <p className="section-description mx-auto mt-4">
              Browse a preview of the moments we capture. Choose images or
              films below; finished media can be added here when it is ready.
            </p>
          </div>

          {/* Image / Video Tabs */}
          <div className="mb-10 flex justify-center">
            <div className="flex items-center rounded-full border border-zinc-800 bg-zinc-900/80 p-1">
              <button
                type="button"
                onClick={() => handleMediaTypeChange("images")}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  mediaType === "images"
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Images
              </button>

              <button
                type="button"
                onClick={() => handleMediaTypeChange("videos")}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  mediaType === "videos"
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Videos
              </button>
            </div>
          </div>

          {/* Carousel Header */}
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-zinc-500">
              {slides.length > 0
                ? `${currentIndex + 1} – ${Math.min(
                    currentIndex + visibleSlides,
                    slides.length
                  )} / ${slides.length}`
                : "0 / 0"}
            </p>

            {/* Arrow Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 transition-all duration-300 hover:border-purple-500 hover:bg-purple-600 hover:text-white"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 transition-all duration-300 hover:border-purple-500 hover:bg-purple-600 hover:text-white"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Carousel */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${
                  currentIndex * (100 / visibleSlides)
                }%)`,
              }}
            >
              {slides.map((item, index) => (
                <div
                  key={`${mediaType}-${index}`}
                  className="shrink-0 px-2"
                  style={{
                    width: `${100 / visibleSlides}%`,
                  }}
                >
                  {/* Card */}
                  <div className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 transition-all duration-300 hover:border-purple-500/100">
                    {/* Media Area */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-950">
                      {mediaType === "images" ? (
                        <>
                          <img
                            src={item.src}
                            alt={item.title}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />

                          {/* Image Gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                          {/* Image Preview Icon */}
                          <button
                            type="button"
                            onClick={() => openPreview(item)}
                            aria-label={`Preview ${item.title}`}
                            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-purple-600"
                          >
                            <Maximize2 size={18} />
                          </button>
                        </>
                      ) : (
                        <>
                          <video
                            src={item.src}
                            poster={item.poster}
                            className="h-full w-full object-cover"
                            muted
                            playsInline
                            preload="metadata"
                          />

                          {/* Video Gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

                          {/* Video Play Button */}
                          <button
                            type="button"
                            onClick={() => openPreview(item)}
                            aria-label={`Play ${item.title}`}
                            className="absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-purple-600 text-white shadow-2xl shadow-purple-900/40 transition-all duration-300 hover:scale-110 hover:bg-purple-500"
                          >
                            <Play
                              size={26}
                              fill="currentColor"
                              className="ml-1"
                            />
                          </button>

                          {/* Maximize Icon */}
                          <button
                            type="button"
                            onClick={() => openPreview(item)}
                            aria-label={`Open ${item.title}`}
                            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-purple-600"
                          >
                            <Maximize2 size={18} />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-3 bg-purple-950/20 transition-all duration-300 group-hover:bg-purple-950/40">
                      <h3 className="text-lg font-semibold text-[16px] text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation Dots */}
          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? "w-7 bg-purple-600"
                    : "w-2 bg-zinc-700 hover:bg-zinc-500"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Preview Modal */}
      {previewMedia && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setPreviewMedia(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setPreviewMedia(null)}
            aria-label="Close preview"
            className="absolute right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:bg-purple-600 sm:right-6 sm:top-6"
          >
            <X size={22} />
          </button>

          {/* Preview Container */}
          <div
            className="relative flex h-[90vh] w-full max-w-[500px] items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            {previewMedia.type === "images" ? (
              <img
                src={previewMedia.src}
                alt={previewMedia.title}
                className="max-h-full max-w-full rounded-xl object-contain"
              />
            ) : (
              <video
                src={previewMedia.src}
                poster={previewMedia.poster}
                controls
                autoPlay
                playsInline
                className="max-h-full max-w-full rounded-xl object-contain"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default OurFlims;