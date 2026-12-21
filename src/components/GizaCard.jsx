export default function GizaCard({
  location = "GIZA PLATEAU",
  title = "The Pyramids at Sunset",
  description = "Private at golden hour —",
  price = "$1,290",
}) {
  return (
    <div className="bg-emerald-dark/40 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl p-4 flex items-center justify-between gap-4 w-[290px] animate-float">
      <div>
        <p className="text-gold-light font-bold tracking-[0.25em] text-[10px]">{location}</p>
        <h3 className="font-display text-[22px] leading-[1.15] font-bold text-white mt-1.5 drop-shadow">{title}</h3>
        <p className="text-white/90 text-[13px] mt-1.5 leading-snug">
          {description}<br />
          from <span className="text-gold-light font-bold text-[16px]">{price}</span>
          <span className="text-gold ml-1.5">→</span>
        </p>
      </div>
      <div className="shrink-0 text-[44px] leading-none text-gold-light drop-shadow">𓂀</div>
    </div>
  );
}