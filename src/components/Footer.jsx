import { IMAGES } from '../config'

function Footer() {
  return (
    <footer className="mt-auto bg-neutral-900 text-white py-8 text-center" id="contact">
      <div className="max-w-6xl mx-auto">
        <div className="font-serif text-xl mb-2 flex items-center justify-center gap-2">
          <img
            src={IMAGES.logo}
            alt=""
            className="w-8 h-8"
            onError={(e) => { e.target.style.display = 'none' }}
          />
          <span>The Second Wife</span>
        </div>
        <p className="text-sm opacity-80 mb-4">Life, love & delicious bites</p>
        <div>
          <a
            href="https://www.secondwifebites.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:opacity-90 transition-opacity"
          >
            secondwifebites.com
          </a>
        </div>
        <p className="mt-8 text-xs opacity-60">
          &copy; {new Date().getFullYear()} The Second Wife
        </p>
      </div>
    </footer>
  )
}

export default Footer
