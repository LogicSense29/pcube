import DarkPage from "../components/home/DarkPage";
import PageHero from "../components/home/PageHero";
import EmailCta from "../components/home/EmailCta";

// Add posts here when there are some: { slug, title, excerpt, date, tag, image }.
const posts = [];

function Blog() {
  return (
    <DarkPage>
      <PageHero eyebrow='Blog' title='Notes from the studio'>
        Thoughts on branding, content and building a brand people remember.
      </PageHero>

      {posts.length === 0 ? (
        <EmailCta label='Tell us what to cover' subject='Blog topic suggestion'>
          Our first posts are on the way. Want a topic covered, or want to be notified when we publish? Drop us a line.
        </EmailCta>
      ) : (
        <section className='mx-auto mt-20 grid max-w-[1200px] gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {posts.map((p) => (
            <article key={p.slug} className='group'>
              <h2 className='text-2xl font-medium tracking-tight'>{p.title}</h2>
              <p className='mt-2 text-sm text-white/60'>{p.excerpt}</p>
            </article>
          ))}
        </section>
      )}
    </DarkPage>
  );
}

export default Blog;
