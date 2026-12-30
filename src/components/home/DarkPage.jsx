import HomeHeader from "./HomeHeader";
import HomeFooter from "./HomeFooter";

// Shared shell for the dark inner pages (About, Services, Portfolio, Blog, Career, Referral):
// same header/footer as the home page, near-black content area.
function DarkPage({ children }) {
  return (
    <>
      <HomeHeader />
      <main className='bg-[#0c0c0c] px-6 pb-28 pt-40 text-white lg:px-16'>{children}</main>
      <HomeFooter />
    </>
  );
}

export default DarkPage;
