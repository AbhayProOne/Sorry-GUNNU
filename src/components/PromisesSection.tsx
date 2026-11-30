import { useState } from 'react';

interface PromiseItem {
  number: string;
  title: string;
  body: string;
}

const PROMISES: PromiseItem[] = [
  {
    number: '01.',
    title: 'Soch Samajh Ke Tease Karunga',
    body: 'Mazaak sirf tumhe hasane ke liye hoga, kabhi hurt ya uncomfortable karne ke liye nahi.',
  },
  {
    number: '02.',
    title: 'Tumhari Feelings Sabse Pehle',
    body: 'Kabhi “bas joke tha” bolke baat nahi taalunga. Jo tumhe bura lage, woh mere liye serious hai.',
  },
  {
    number: '03.',
    title: 'Hamesha Pyaar Se Rakhunga',
    body: 'Har din tumhe yaad dilaunga ki tum meri zindagi mein kitni khaas ho.',
  },
];

const TWILIGHT_IMAGE_URL = '/src/assets/images/evening_lanterns_walk_1796066396247.jpg';

export function PromisesSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="promises" className="relative z-20 border-t border-[#E8D5CF] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A5A64]">
            02
            <span aria-hidden="true" className="mx-2">·</span>
            Mere Vaade
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#2A181B] text-balance sm:text-4xl">
            Teen chhote vaade jo main hamesha nibhaunga.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROMISES.map((item) => (
            <div
              key={item.number}
              className="flex flex-col rounded-2xl border border-[#E8D5CF] bg-[#F6EBE6]/70 p-7 transition-colors duration-200 hover:border-[#D9A79C]"
            >
              <span className="font-serif text-2xl font-semibold text-[#9E2A4B] tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#2A181B]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#573A40]">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-[#E8D5CF] bg-[#2A181B]">
          <div className="relative h-72 w-full sm:h-96">
            {!imageError ? (
              <img
                src={TWILIGHT_IMAGE_URL}
                alt="Romantic garden terrace lit by warm amber string lights and flower petals at twilight"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-r from-[#3D1E26] via-[#592836] to-[#2A181B]" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1D0F12]/90 via-[#1D0F12]/45 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
              <p className="max-w-2xl font-serif text-2xl italic leading-snug text-[#FDF8F5] sm:text-3xl">
                “Kabhi kabhi main stupid baat bol deta hoon, par mera dil hamesha sirf
                tumhara hi rehta hai.”
              </p>
              <p className="mt-3 text-xs tracking-wide text-[#EBD6DC]">
                Hamesha tumhara · Aaj aur roz
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
