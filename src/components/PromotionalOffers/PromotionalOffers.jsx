import { siGooglepay, siMastercard, siPaypal, siVisa } from 'simple-icons'

const offers = [
  {
    partner: 'eSewa',
    benefit: '5% discount',
    description: 'Save on every CineHub booking with eSewa wallet payments.',
    accent: 'from-emerald-500/25 via-teal-500/20 to-cyan-500/20',
    badge: 'Wallet Offer',
    icon: siGooglepay,
  },
  {
    partner: 'Khalti',
    benefit: '7% discount',
    description: 'Unlock a premium movie night with Khalti checkout savings.',
    accent: 'from-violet-500/25 via-fuchsia-500/20 to-pink-500/20',
    badge: 'Top Deal',
    icon: siMastercard,
  },
  {
    partner: 'IME Pay',
    benefit: 'Cashback up to Rs.200',
    description: 'Get instant cashback on select bookings throughout the week.',
    accent: 'from-orange-500/25 via-rose-500/20 to-red-500/20',
    badge: 'Cashback',
    icon: siPaypal,
  },
  {
    partner: 'Visa Cards',
    benefit: 'Weekend Movie Offer',
    description: 'Enjoy added benefits when you pay with Visa on weekends.',
    accent: 'from-sky-500/25 via-blue-500/20 to-indigo-500/20',
    badge: 'Card Perk',
    icon: siVisa,
  },
]

function PromotionalOffers() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="grid gap-2">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Promotions</p>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Payment Partner Offers</h2>
            <p className="max-w-2xl text-sm leading-7 text-slate-300">
              Save more when you book with trusted Nepal payment partners.
            </p>
          </div>
        </div>

        <div className="grid gap-4 overflow-x-auto pb-2 md:grid-cols-2 xl:grid-cols-4 xl:overflow-visible">
          {offers.map((offer) => (
            <article
              key={offer.partner}
              className={`min-w-[260px] rounded-[1.5rem] border border-white/10 bg-gradient-to-br ${offer.accent} p-5 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5 p-3">
                    <svg role="img" viewBox="0 0 24 24" className="h-8 w-8" fill={`#${offer.icon.hex}`} aria-label={offer.partner}>
                      <path d={offer.icon.path} />
                    </svg>
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-white">{offer.partner}</p>
                    <p className="text-sm text-slate-200">{offer.badge}</p>
                  </div>
                </div>
                <span className="rounded-full border border-red-100 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#C62828]">
                  {offer.benefit}
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-100/90">{offer.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PromotionalOffers