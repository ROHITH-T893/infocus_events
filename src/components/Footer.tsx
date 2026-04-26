"use client";

export default function Footer() {
  return (
    <footer className="border-t border-[#3f2f1a] bg-[#090806] py-14">
      <div className="site-shell">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#deb56d]">InFocus</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">Event Management Division</h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-site-muted">
              Premium planning and management for wedding, birthday, corporate, and engagement events across
              Coimbatore and Chennai.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#deb56d]">Reach Us</p>
            <ul className="mt-4 space-y-2 text-sm text-[#efe2cc]">
              <li>
                <a href="tel:+919841168089" className="hover:text-[#f0bc5b]">+91 98411 68089</a>
              </li>
              <li>
                <a href="mailto:events@infocus.in" className="hover:text-[#f0bc5b]">events@infocus.in</a>
              </li>
              <li>Coimbatore | Chennai</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#deb56d]">Quick Links</p>
            <ul className="mt-4 space-y-2 text-sm text-[#efe2cc]">
              <li><a href="#services" className="hover:text-[#f0bc5b]">Services</a></li>
              <li><a href="#gallery" className="hover:text-[#f0bc5b]">Gallery</a></li>
              <li><a href="#contact" className="hover:text-[#f0bc5b]">Book Consultation</a></li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-[#2b2115] pt-6 text-xs uppercase tracking-[0.16em] text-[#af9b78]">
          © 2026 InFocus Event Management Division. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
