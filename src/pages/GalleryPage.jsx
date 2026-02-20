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
    <section className="w-full px-[15px] py-[70px]">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[15px]">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="aspect-square rounded-xl overflow-hidden relative group"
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
  );
}
