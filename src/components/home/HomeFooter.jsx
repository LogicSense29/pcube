import { Link } from "react-router-dom";
import Logo from "/pcube-new-logo.png";

const cols = [
  ["Company", [["Home", "/"], ["About", "/about"], ["Projects", "/portfolio"], ["Services", "/services"], ["Blog", "/blog"], ["Career", "/career"], ["Referral", "/referral"]]],
  ["Legal Pages", [["Privacy Policy", "#"], ["Terms of Service", "#"], ["Refund Policy", "#"]]],
  ["Socials", [["Instagram", "#"], ["LinkedIn", "#"], ["TikTok", "#"]]],
];

function HomeFooter() {
  return (
    <footer className='bg-black px-6 pb-10 pt-20 text-white lg:px-16'>
      <div className='mx-auto grid max-w-[1100px] gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]'>
        <div>
          <img src={Logo} alt='Pcube Studio' width={98} height={30} />
          <p className='mt-3 max-w-[220px] text-xs'>
            We are the bridge between your <span className='text-white/60'>perception and your reality</span>
          </p>
        </div>
        {cols.map(([title, items]) => (
          <div key={title}>
            <p className='mb-5 text-sm text-white/60'>{title}</p>
            <ul className='space-y-3 text-sm'>
              {items.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className='transition hover:text-cream'>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className='mt-20 text-center text-xs tracking-[0.4em] text-white/70'>© Thepcubestudio 2026</p>
    </footer>
  );
}

export default HomeFooter;
