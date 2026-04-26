"use client";

export default function Footer() {
  return (
    <footer className="bg-black py-32 border-t border-white/5">
      <div className="container flex flex-col items-center text-center">
        <div className="text-2xl font-serif tracking-[0.4em] text-primary mb-12">
          INFOCUS-THESTUDIO
        </div>
        
        <div className="flex flex-wrap justify-center gap-12 mb-16">
          {[
            { label: "Phone", value: "+91 9841168089", href: "tel:+919841168089" },
            { label: "Email", value: "infocusthestudio0912@gmail.com", href: "mailto:infocusthestudio0912@gmail.com" },
            { label: "Instagram", value: "@infocusthestudio", href: "#" },
          ].map((item, index) => (
            <div key={index} className="flex flex-col gap-2">
              <span className="label-caps text-[10px] text-primary/50">{item.label}</span>
              <a href={item.href} className="font-serif text-white hover:text-primary transition-colors text-sm tracking-widest">
                {item.value}
              </a>
            </div>
          ))}
        </div>

        <div className="w-20 h-[1px] bg-primary mb-12" />

        <p className="font-serif text-xs tracking-widest text-on-surface-variant/50 max-w-xl leading-loose">
          © 2024 INFOCUS-THESTUDIO. ALL RIGHTS RESERVED. <br />
          WE CAPTURE EMOTIONS, NOT JUST MOMENTS.
        </p>
      </div>
    </footer>
  );
}
