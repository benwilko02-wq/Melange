import Image from "next/image";

type Status = "now" | "limited" | "waitlist";

type House = {
  name: string;
  statusLabel: string;
  status: Status;
  price: string;
  blurb: string;
  image: string;
  alt: string;
};

const HOUSES: House[] = [
  {
    name: `House One \u2014 Orrong Road`,
    statusLabel: "Now leasing",
    status: "now",
    price: "From $395/week",
    blurb:
      "A four-bedroom Edwardian behind a clipped hedge, restored to keep its bones. North-facing garden, a long oak table, and a kitchen built for actual cooking.",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80",
    alt: "Light-filled Edwardian living room with a linen sofa, vintage rug and tall bay windows opening onto a garden.",
  },
  {
    name: `House Two \u2014 Mathoura Road`,
    statusLabel: "2 rooms available",
    status: "limited",
    price: "From $420/week",
    blurb:
      "A renovated 1930s home with two bathrooms and a quiet study off the hallway. A short walk to the village, the tram, and the bakery the residents argue about.",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80",
    alt: "Renovated 1930s interior with arched doorway, plaster walls and a long marble dining table.",
  },
  {
    name: `House Three \u2014 Grange Road`,
    statusLabel: "Waitlist",
    status: "waitlist",
    price: "From $445/week",
    blurb:
      "A contemporary build with a designed kitchen, double-height living, and a study most flats would call a second bedroom. Quiet street, ten minutes to the CBD.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
    alt: "Contemporary kitchen and living area with a stone island bench, brass tapware and oak joinery under a double-height ceiling.",
  },
];

function statusClass(status: Status) {
  switch (status) {
    case "now":
      return "text-forest";
    case "limited":
      return "text-brass";
    case "waitlist":
    default:
      return "text-ink/60";
  }
}

export default function Houses() {
  return (
    <section id="houses" className="bg-bone-dark py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-forest">
          The launch lineup
        </p>
        <h2 className="mt-6 font-serif text-4xl md:text-5xl text-ink max-w-3xl leading-tight">
          Three houses to open this season.
        </h2>
        <p className="mt-6 max-w-2xl font-sans text-base md:text-lg text-ink/75 leading-relaxed">
          These are the first homes in our lineup, opening across Toorak between now and
          early next season. If one of them sounds like yours, register your interest and
          we will send you the full brief before it goes live.
        </p>

        <ul className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {HOUSES.map((house) => (
            <li key={house.name}>
              <article className="flex flex-col">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-bone">
                  <Image
                    src={house.image}
                    alt={house.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-6">
                  <p
                    className={`font-sans text-xs uppercase tracking-[0.2em] ${statusClass(
                      house.status
                    )}`}
                  >
                    {house.statusLabel}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl text-ink leading-snug">
                    {house.name}
                  </h3>
                  <p className="mt-3 font-sans text-base text-ink/75 leading-relaxed">
                    {house.blurb}
                  </p>
                  <p className="mt-4 font-sans text-sm tracking-wide text-ink">
                    {house.price}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
