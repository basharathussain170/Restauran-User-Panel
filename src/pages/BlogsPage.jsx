import { useEffect, useState } from "react";

/* ------------ DUMMY BLOG DATA ------------ */
const DUMMY_BLOGS = [
  {
    id: 1,
    title: "The Second Wife Bites – The Comfort of a Second-Home",
    desc: "When you hear the name “The Second Wife Bites,” you might raise an eyebrow—and that’s exactly part of the charm.",
    img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Indian Food in San Jose",
    desc: "Explore the best Indian food in San Jose—from traditional curries and biryanis to homestyle meals.",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop",
  },
];

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // simulate API delay
    setTimeout(() => {
      setBlogs(DUMMY_BLOGS);
      setLoading(false);
    }, 1200);
  }, []);

  return (
    <section className="w-full lg:mt-10 bg-[#efefef] py-[50px] px-[15px] min-h-[60vh]">
      
      {/*  HEADING */}
      <h2 className="text-center text-[20px] font-semibold text-[#c87400] mb-8">
        The Second Wife's Featured Blogs
      </h2>

      {/*  LOADER (LIKE ORIGINAL SITE) */}
      {loading && (
        <div className="flex justify-center items-center mt-10">
          <div className="bg-black rounded-lg p-5">
            <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      )}

      {/*  BLOGS */}
      {!loading && blogs.length > 0 && (
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="
                flex items-center gap-4
                bg-[#f7f7f7]
                border border-[#dddddd]
                rounded-[18px]
                px-5 py-4
              "
            >
              <img
                src={blog.img}
                alt={blog.title}
                className="w-[120px] h-[75px] object-cover rounded-[12px]"
              />

              <div>
                <h3 className="text-[#c87400] text-[16px] font-medium">
                  {blog.title}
                </h3>

                <p className="text-[#666] text-[13px] mt-1 leading-[1.6]">
                  {blog.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/*  NO BLOGS FOUND */}
      {!loading && blogs.length === 0 && (
        <p className="text-center text-gray-500 mt-6">
          No Blogs Found
        </p>
      )}
    </section>
  );
}
