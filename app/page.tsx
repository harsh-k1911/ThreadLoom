import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F5EDE0] text-[#2B211A]">
      {/* Nav */}
      <header className="max-w-[1080px] mx-auto px-7 py-6 flex items-center justify-between">
        <div className="font-serif text-xl font-semibold tracking-tight">
          thread<span className="text-[#8C2F39]">loom</span>
        </div>
        <nav className="flex items-center gap-5">
          <Link href="/login" className="text-sm text-[#6B5F52] hover:text-[#2B211A]">
            Sign in
          </Link>
          <Link
            href="/signup"
            className="bg-[#8C2F39] text-[#FDFBF6] text-sm font-medium px-4 py-2 rounded hover:opacity-90"
          >
            Open your shop
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-[1080px] mx-auto px-7 pt-10 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#B8863B] mb-4">
            For WhatsApp Status sellers
          </div>
          <h1 className="font-serif text-[40px] md:text-[52px] font-medium leading-[1.08] tracking-tight mb-5">
            Post it once.
            <br />
            Never repeat the price again.
          </h1>
          <p className="text-[#6B5F52] text-[17px] leading-relaxed max-w-[420px] mb-8">
            Threadloom turns your WhatsApp Status into a live catalog. A
            customer texts the code on the photo — they get the price, sizes
            and stock back instantly. You never lift a finger.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/signup"
              className="bg-[#8C2F39] text-[#FDFBF6] font-medium px-6 py-3 rounded hover:opacity-90"
            >
              Open your shop
            </Link>
            <Link
              href="/login"
              className="text-[#2B211A] font-medium px-2 py-3 hover:text-[#8C2F39]"
            >
              I already have one →
            </Link>
          </div>
        </div>

        {/* Hero illustration */}
        <div className="flex justify-center md:justify-end">
          <svg
            width="440"
            height="380"
            viewBox="0 0 440 380"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="max-w-full h-auto"
          >
            {/* dotted thread connecting tag to chat bubble */}
            <path
              d="M 165 190 C 220 140, 260 220, 320 150"
              stroke="#B8863B"
              strokeWidth="2"
              strokeDasharray="1 8"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="165" cy="190" r="4" fill="#B8863B" />
            <circle cx="320" cy="150" r="4" fill="#B8863B" />

            {/* tag card, tilted */}
            <g transform="rotate(-7 150 210)">
              <rect
                x="40"
                y="120"
                width="190"
                height="180"
                rx="6"
                fill="#FDFBF6"
                stroke="#E4D8C4"
                strokeWidth="1.5"
              />
              {/* punch hole */}
              <circle
                cx="205"
                cy="145"
                r="7"
                fill="#F5EDE0"
                stroke="#D8CAB2"
                strokeWidth="1.5"
              />
              <line x1="205" y1="152" x2="205" y2="168" stroke="#C9BBA6" strokeWidth="1.5" />
              {/* photo block */}
              <rect x="58" y="180" width="154" height="90" rx="3" fill="#EFE6D6" />
              {/* text lines */}
              <text x="58" y="292" fontFamily="Georgia, serif" fontSize="17" fill="#2B211A" fontWeight="600">
                Ombre Kurta
              </text>
              <text x="58" y="312" fontFamily="Georgia, serif" fontSize="15" fill="#8C2F39" fontWeight="700">
                ₹1,200
              </text>
              <rect x="180" y="298" width="32" height="16" rx="2" fill="#F5EDE0" />
              <text x="187" y="310" fontFamily="monospace" fontSize="10" fill="#2B211A">
                #23
              </text>
            </g>

            {/* chat bubble reply, tilted */}
            <g transform="rotate(4 340 150)">
              <path
                d="M 270 100 h 130 a 10 10 0 0 1 10 10 v 60 a 10 10 0 0 1 -10 10 h -95 l -18 18 v -18 h -17 a 10 10 0 0 1 -10 -10 v -60 a 10 10 0 0 1 10 -10 Z"
                fill="#3F5B44"
              />
              <text x="288" y="130" fontFamily="Georgia, serif" fontSize="13" fill="#FDFBF6">
                In stock — M, L
              </text>
              <text x="288" y="150" fontFamily="Georgia, serif" fontSize="13" fill="#FDFBF6" fontWeight="700">
                ₹1,200 · 2 left
              </text>
              <text x="288" y="170" fontFamily="monospace" fontSize="10" fill="#CBE0CE">
                sent in 12s
              </text>
            </g>
          </svg>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-dashed border-[#C9BBA6]">
        <div className="max-w-[1080px] mx-auto px-7 py-16">
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#B8863B] mb-3">
            How it works
          </div>
          <h2 className="font-serif text-[28px] font-medium mb-12 max-w-[480px]">
            Three steps. Nothing about how you already sell has to change.
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect x="8" y="6" width="24" height="28" rx="3" stroke="#8C2F39" strokeWidth="2" />
                <circle cx="26" cy="13" r="2.5" fill="#8C2F39" />
                <line x1="14" y1="22" x2="26" y2="22" stroke="#8C2F39" strokeWidth="2" strokeLinecap="round" />
                <line x1="14" y1="27" x2="22" y2="27" stroke="#8C2F39" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <h3 className="font-serif text-lg font-medium mt-4 mb-2">Tag your pieces</h3>
              <p className="text-[#6B5F52] text-sm leading-relaxed">
                Add each item once — photo, price, sizes, stock. Threadloom
                gives it a code automatically.
              </p>
            </div>

            <div>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="14" stroke="#B8863B" strokeWidth="2" strokeDasharray="3 4" />
                <circle cx="20" cy="20" r="6" fill="#B8863B" />
              </svg>
              <h3 className="font-serif text-lg font-medium mt-4 mb-2">Post to Status</h3>
              <p className="text-[#6B5F52] text-sm leading-relaxed">
                Same photo, same Status update you already post. Just note
                the code on it.
              </p>
            </div>

            <div>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path
                  d="M 8 10 h 20 a 4 4 0 0 1 4 4 v 12 a 4 4 0 0 1 -4 4 h -14 l -6 6 v -6 a 4 4 0 0 1 -4 -4 v -12 a 4 4 0 0 1 4 -4 Z"
                  stroke="#3F5B44"
                  strokeWidth="2"
                />
                <path d="M 14 20 l 3 3 l 7 -7" stroke="#3F5B44" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3 className="font-serif text-lg font-medium mt-4 mb-2">They text the code</h3>
              <p className="text-[#6B5F52] text-sm leading-relaxed">
                Price, sizes and stock, sent back automatically. No typing,
                no double-selling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-dashed border-[#C9BBA6]">
        <div className="max-w-[1080px] mx-auto px-7 py-16 text-center">
          <h2 className="font-serif text-[28px] font-medium mb-3">
            Your catalog, woven for WhatsApp.
          </h2>
          <p className="text-[#6B5F52] mb-8">
            Free to start. Set up your first product in under two minutes.
          </p>
          <Link
            href="/signup"
            className="inline-block bg-[#8C2F39] text-[#FDFBF6] font-medium px-7 py-3 rounded hover:opacity-90"
          >
            Open your shop
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dashed border-[#C9BBA6]">
        <div className="max-w-[1080px] mx-auto px-7 py-8 flex items-center justify-between">
          <div className="font-serif text-sm font-semibold">
            thread<span className="text-[#8C2F39]">loom</span>
          </div>
          <div className="text-xs text-[#6B5F52]">
            © {new Date().getFullYear()} Threadloom
          </div>
        </div>
      </footer>
    </div>
  )
}