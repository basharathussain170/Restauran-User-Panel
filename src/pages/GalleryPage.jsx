import { useEffect, useState } from "react";

/* ------------ RESTAURANT DUMMY DATA ------------ */
const DUMMY_GALLERY = [
  { id: 1, img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=900&auto=format&fit=crop" },
  { id: 2, img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=900&auto=format&fit=crop" },
  { id: 3, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=900&auto=format&fit=crop" },
  { id: 4, img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=900&auto=format&fit=crop" },
  { id: 5, img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=900&auto=format&fit=crop" },
  { id: 6, img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=900&auto=format&fit=crop" },
  { id: 7, img: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=900&auto=format&fit=crop" },
  { id: 8, img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=900&auto=format&fit=crop" },
];

/* ------------ SHIMMER CARD ------------ */
function ShimmerCard() {
  return (
    <div className="aspect-square rounded-xl bg-gray-200 animate-pulse"></div>
  );
}

export default function GalleryPage() {
  const [pageLoading, setPageLoading] = useState(true); // full loader
  const [gallery, setGallery] = useState([]);
  const [imagesLoaded, setImagesLoaded] = useState({}); // shimmer control
  const [lightboxImg, setLightboxImg] = useState(null); // fullscreen image

  useEffect(() => {
    setTimeout(() => {
      setGallery(DUMMY_GALLERY);
      setPageLoading(false);
    }, 1000);
  }, []);

  /* FULL SCREEN LOADER */
  if (pageLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-gray-300 border-t-orange-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <section className="w-full mt-10 px-[15px] py-[70px]">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[15px]">
          {gallery.map((item) => (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => setLightboxImg(item.img)}
              onKeyDown={(e) => e.key === "Enter" && setLightboxImg(item.img)}
              className="aspect-square rounded-xl overflow-hidden relative group cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            >
              {/* ⭐ SHIMMER UNTIL IMAGE LOAD */}
              {!imagesLoaded[item.id] && (
                <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
              )}

              <img
                src={item.img}
                alt="restaurant-gallery"
                loading="lazy"
                onLoad={() =>
                  setImagesLoaded((prev) => ({
                    ...prev,
                    [item.id]: true,
                  }))
                }
                className={`
                  w-full h-full object-cover
                  ${imagesLoaded[item.id] ? "opacity-100" : "opacity-0"}
                `}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Fullscreen lightbox with close (X) */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxImg(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image fullscreen view"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxImg(null);
            }}
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={lightboxImg}
            alt="Gallery fullscreen"
            className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
