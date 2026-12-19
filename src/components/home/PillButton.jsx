import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

// Yellow pill with a purple arrow disc, as used for "Talk to us" / "Start a project".
function PillButton({ text, to = "/contact-us", small }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-4 rounded-full bg-cream p-1.5 pr-7 font-bold uppercase tracking-widest text-primary shadow-[0_0_30px_rgba(255,235,140,0.25)] transition hover:scale-105 active:scale-95 ${
        small ? "text-[10px]" : "text-xs"
      }`}>
      <span className='grid h-9 w-9 place-items-center rounded-full bg-dark text-white'>
        <ChevronRight size={16} />
      </span>
      {text}
    </Link>
  );
}

export default PillButton;
