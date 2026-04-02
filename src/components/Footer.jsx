import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaPinterest } from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";
export default function Footer() {
  return (
    <footer className="bg-[#181A1F] text-white pt-10">

      {/* MAIN CONTENT */}
      <div className="max-w-[800px] mx-auto px-6 text-center">

        {/* LOGO */}
        <img
          src="src\image\logo_white.png"
          alt="The Second Wife"
          className="mx-auto w-[210px] "
        />

        {/* TAGLINE */}
        <p className="text-[15px] mt-2 tracking-wide text-white font-cinzel mb-4">
          She ate in peace—because The Second Wife cooked in style!
        </p>

        {/* DESCRIPTION */}
        <p className="text-[15px] leading-[1.2] text-white max-w-[700px] mx-auto font-cinzel">
          She deserves more than just a break—she deserves flavor crafted with care.
          At The Second Wife, every dish is a love letter from our kitchen to your table.
          Let her sit back, savor, and be truly served — because The Second Wife cherish
          and honors her devotion, resilience and wisdom.
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-7 mt-7 text-[20px] text-white">

          <a
            href="https://www.facebook.com/thesecondwifeusa"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook size={25}/>
          </a>

          <a
            href="https://www.instagram.com/thesecondwifeusa/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram size={25}/>
          </a>

          <a
            href="https://x.com/thesecondwifee"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BsTwitterX size={20}/>
          </a>

          <a
            href="https://www.pinterest.com/thesecondwifeusa/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaPinterest size={25}/>
          </a>

          <a
            href="https://www.threads.com/@thesecondwifeusa"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaThreads size={25}/>
          </a>

        </div>
      </div>

      {/* ORANGE DIVIDER */}
      <div className="border-t border-[#d88900] mt-10"></div>

      {/* COPYRIGHT BAR */}
      <div className="bg-[#181A1F] text-center text-[13px] py-4 tracking-wide font-cinzel">
        COPYRIGHT © 2026 THE SECOND WIFE. ALL RIGHTS RESERVED.
      </div>

    </footer>
  );
}