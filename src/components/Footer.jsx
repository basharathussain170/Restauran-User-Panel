export default function Footer() {
  return (
    <footer className="bg-black text-white pt-10">

      {/* MAIN CONTENT */}
      <div className="max-w-[800px] mx-auto px-6 text-center">

        {/* LOGO */}
        <img
          src="src\image\logo.png"   // 👈 Put logo inside public folder
          alt="The Second Wife"
          className="mx-auto w-[150px] "
        />

        {/* TAGLINE */}
        <p className="text-[14px] tracking-wide text-white/90 ">
          She ate in peace—because The Second Wife cooked in style!
        </p>

        {/* DESCRIPTION */}
        <p className="text-[13px] leading-[1.6] text-white/80 max-w-[700px] mx-auto">
          She deserves more than just a break—she deserves flavor crafted with care.
          At The Second Wife, every dish is a love letter from our kitchen to your table.
          Let her sit back, savor, and be truly served — because The Second Wife cherish
          and honors her devotion, resilience and wisdom.
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-7 mt-7 text-[20px] text-white/90">

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d88900] transition"
          >
            <i className="fa-brands fa-facebook"></i>
          </a>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d88900] transition"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>

          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d88900] transition"
          >
            <i className="fa-brands fa-x-twitter"></i>
          </a>

          <a
            href="https://www.pinterest.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d88900] transition"
          >
            <i className="fa-brands fa-pinterest"></i>
          </a>

          <a
            href="https://www.threads.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d88900] transition"
          >
            <i className="fa-brands fa-threads"></i>
          </a>

        </div>
      </div>

      {/* ORANGE DIVIDER */}
      <div className="border-t border-[#d88900] mt-10"></div>

      {/* COPYRIGHT BAR */}
      <div className="bg-[#0f1620] text-center text-[13px] py-2 tracking-wide">
        COPYRIGHT © 2026 THE SECOND WIFE. ALL RIGHTS RESERVED.
      </div>

    </footer>
  );
}