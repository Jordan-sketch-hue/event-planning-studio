const eventTypes = [
  {
    title: 'Luxury Weddings',
    blurb: 'Signature celebrations with cinematic detail and seamless guest flow.',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Corporate Gatherings',
    blurb: 'Executive dinners, launches, and immersive brand experiences.',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Private Milestones',
    blurb: 'Birthday soirées, anniversaries, and intimate cultural moments.',
    image:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
  },
]

const videoReels = [
  {
    title: 'Moonlight Gala',
    label: 'Signature event reel',
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'City Edition',
    label: 'Brand launch film',
    image:
      'https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Studio Soirée',
    label: 'Private celebration',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
  },
]

const team = [
  { name: 'Ava Moreno', role: 'Creative Director' },
  { name: 'Noah Bennett', role: 'Operations Lead' },
  { name: 'Mina Alvarez', role: 'Client Experience' },
]

const gallery = [
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
]

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#fffaf5,_#f4e8dd_45%,_#ebdccb)] text-stone-900">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-stone-500">
            Lumen & Lace
          </p>
          <p className="text-sm text-stone-600">Event planning studio</p>
        </div>
        <nav className="hidden gap-6 text-sm text-stone-700 md:flex">
          <a href="#events" className="transition hover:text-stone-950">Events</a>
          <a href="#studio" className="transition hover:text-stone-950">Studio</a>
          <a href="#membership" className="transition hover:text-stone-950">Membership</a>
          <a href="#contact" className="transition hover:text-stone-950">Contact</a>
        </nav>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-16 lg:px-8">
        <section className="grid gap-8 rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
          <div className="flex flex-col justify-center">
            <span className="mb-4 inline-flex w-fit rounded-full border border-stone-300 bg-stone-100 px-3 py-1 text-xs font-medium uppercase tracking-[0.3em] text-stone-600">
              Modern hosting, elevated
            </span>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-[-0.03em] text-stone-950 sm:text-5xl lg:text-6xl">
              Beautiful events designed for unforgettable moments.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-stone-600">
              We craft immersive weddings, brand launches, and private celebrations with editorial style and calm precision.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-stone-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-800">
                Book a consultation
              </a>
              <a href="#studio" className="rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-900 hover:text-stone-950">
                Explore the studio
              </a>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <p className="text-2xl font-semibold text-stone-950">300+</p>
                <p className="text-sm text-stone-600">Events hosted</p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <p className="text-2xl font-semibold text-stone-950">4.9/5</p>
                <p className="text-sm text-stone-600">Client ratings</p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <p className="text-2xl font-semibold text-stone-950">24/7</p>
                <p className="text-sm text-stone-600">Planning support</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[1.75rem]">
            <img
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80"
              alt="Stylish event setup with warm lighting"
              className="h-full min-h-[420px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/45 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/30 bg-white/80 p-4 backdrop-blur-md">
              <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Signature service</p>
              <p className="mt-1 text-xl font-semibold text-stone-950">From concept to guest delight in one seamless journey.</p>
            </div>
          </div>
        </section>

        <section id="events" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Our events</p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-stone-950">Crafted for every kind of gathering</h2>
            </div>
            <a href="#contact" className="text-sm font-medium text-stone-700 transition hover:text-stone-950">
              Start your brief →
            </a>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {eventTypes.map((event) => (
              <article key={event.title} className="overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white shadow-sm">
                <img src={event.image} alt={event.title} className="h-48 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-stone-950">{event.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{event.blurb}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="studio" className="rounded-[2rem] border border-stone-200 bg-stone-950 p-8 text-stone-100 shadow-[0_20px_80px_rgba(15,23,42,0.16)] lg:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-stone-400">Video showcase</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em]">A cinematic scroll of our latest experiences</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-stone-400">
              Our reel highlights immersive designs, refined styling, and moments that feel effortlessly elevated.
            </p>
          </div>

          <div className="mt-8 flex gap-4 overflow-x-auto pb-3">
            {videoReels.map((reel) => (
              <div key={reel.title} className="min-w-[280px] max-w-[280px] flex-1 snap-start rounded-[1.3rem] border border-white/15 bg-white/10 p-3 backdrop-blur">
                <div className="relative overflow-hidden rounded-[1rem]">
                  <img src={reel.image} alt={reel.title} className="h-44 w-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-stone-950 shadow-lg">
                      ▶
                    </div>
                  </div>
                </div>
                <div className="px-1 pb-1 pt-4">
                  <p className="text-sm uppercase tracking-[0.24em] text-stone-400">{reel.label}</p>
                  <p className="mt-1 text-lg font-semibold text-white">{reel.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Meet the team</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-stone-950">A close-knit team with exceptional taste</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {team.map((member) => (
                <div key={member.name} className="rounded-[1.2rem] border border-stone-200 bg-stone-50 p-4">
                  <div className="mb-3 h-24 rounded-[0.9rem] bg-[linear-gradient(135deg,_#e8d6c0,_#d1b7a0)]" />
                  <p className="font-semibold text-stone-950">{member.name}</p>
                  <p className="text-sm text-stone-600">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Store</p>
              <h3 className="mt-2 text-2xl font-semibold text-stone-950">Curated style pieces and planning essentials</h3>
              <p className="mt-3 text-sm leading-6 text-stone-600">From statement stationery to elevated hosting guides, every piece is selected to bring calm, elegance, and flow.</p>
            </div>
            <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Gallery</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {gallery.map((image) => (
                  <img key={image} src={image} alt="Event gallery preview" className="h-24 w-full rounded-[0.9rem] object-cover" />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="membership" className="rounded-[2rem] border border-stone-200 bg-[linear-gradient(135deg,_#f7efe8,_#efe0cf)] p-8 shadow-sm lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Membership club</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-stone-950">Private access to planning insight, inspiration, and early bookings.</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-stone-600">
                Join the club for seasonal style guides, priority venue access, and a calm planning concierge that keeps every detail moving.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-stone-300 bg-white/80 p-6 backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Club benefits</p>
                  <p className="mt-2 text-xl font-semibold text-stone-950">Members receive</p>
                </div>
                <div className="rounded-full bg-stone-950 px-3 py-1 text-sm font-medium text-white">From $180/mo</div>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-stone-700">
                <li>• Priority access to new event dates</li>
                <li>• Monthly planning workshops and styling notes</li>
                <li>• A dedicated relationship manager for your calendar</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="studio" className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Unified backoffice</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-stone-950">One system for website content, client records, and planning workflow.</h2>
              <p className="mt-4 text-base leading-7 text-stone-600">
                The platform combines CMS and CRM so your team can publish new pages, update gallery content, track enquiries, and manage membership status in one place.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-stone-200 bg-stone-950 p-5 text-stone-100">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1rem] border border-white/10 bg-white/10 p-4">
                  <p className="text-sm uppercase tracking-[0.24em] text-stone-400">Website</p>
                  <p className="mt-2 font-semibold">Edit hero content, pages, gallery, and membership messaging.</p>
                </div>
                <div className="rounded-[1rem] border border-white/10 bg-white/10 p-4">
                  <p className="text-sm uppercase tracking-[0.24em] text-stone-400">CRM</p>
                  <p className="mt-2 font-semibold">Track inquiries, client preferences, follow-ups, and bookings.</p>
                </div>
                <div className="rounded-[1rem] border border-white/10 bg-white/10 p-4 sm:col-span-2">
                  <p className="text-sm uppercase tracking-[0.24em] text-stone-400">Operations</p>
                  <p className="mt-2 font-semibold">Assign tasks, launch campaigns, and manage the full event lifecycle from one dashboard.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="grid gap-8 rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Contact us</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-stone-950">Let’s plan your next extraordinary experience.</h2>
            <p className="mt-4 text-base leading-7 text-stone-600">Tell us about your vision, your date, and your guest count. We’ll shape the concept and guide the experience from there.</p>
            <div className="mt-6 space-y-3 text-sm text-stone-700">
              <p>hello@lumenandlace.com</p>
              <p>+1 (415) 555-0148</p>
              <p>Available worldwide for destination experiences</p>
            </div>
          </div>

          <form className="grid gap-4 rounded-[1.5rem] border border-stone-200 bg-stone-50 p-6">
            <input className="rounded-full border border-stone-200 bg-white px-4 py-3 text-sm outline-none ring-0" placeholder="Your name" />
            <input className="rounded-full border border-stone-200 bg-white px-4 py-3 text-sm outline-none ring-0" placeholder="Email address" />
            <textarea className="min-h-28 rounded-[1rem] border border-stone-200 bg-white px-4 py-3 text-sm outline-none ring-0" placeholder="Tell us about your event" />
            <button className="rounded-full bg-stone-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-800">
              Request a proposal
            </button>
          </form>
        </section>
      </main>
    </div>
  )
}

export default App
