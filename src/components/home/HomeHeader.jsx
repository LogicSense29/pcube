import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MenuIcon, X } from "lucide-react";
import Logo from "/pcube-new-logo.png";
import PillButton from "./PillButton";

const links = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Portfolio", to: "/portfolio" },
  { name: "Services", to: "/services" },
  { name: "Blog", to: "/#blog" },
  { name: "Career", to: "/#career" },
  { name: "Referral", to: "/#referral" },
];

function HomeHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <header className='absolute inset-x-0 top-0 z-50 text-white'>
      <div className='mx-auto flex max-w-[1400px] items-center justify-between px-6 py-8 lg:px-16'>
        <Link to='/'>
          <img src={Logo} alt='Pcube Studio' width={98} height={30} />
        </Link>

        <nav className='hidden gap-10 text-xs lg:flex'>
          {links.map((l) => (
            <Link
              key={l.name}
              to={l.to}
              className={`pb-1 transition hover:text-cream ${
                l.to === pathname ? "border-b-2 border-cream" : ""
              }`}>
              {l.name}
            </Link>
          ))}
        </nav>

        <div className='hidden lg:block'>
          <PillButton text='Talk to us' small />
        </div>

        <button
          className='lg:hidden'
          aria-label='Toggle menu'
          onClick={() => setOpen(!open)}>
          {open ? <X /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div className='mx-6 space-y-4 rounded-2xl bg-dark/95 p-6 backdrop-blur lg:hidden'>
          {links.map((l) => (
            <Link key={l.name} to={l.to} onClick={() => setOpen(false)} className='block text-sm'>
              {l.name}
            </Link>
          ))}
          <PillButton text='Talk to us' small />
        </div>
      )}
    </header>
  );
}

export default HomeHeader;
