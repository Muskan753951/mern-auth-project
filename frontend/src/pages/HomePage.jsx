import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const featuredDishes = [
  {
    category: "Bowl",
    name: "Harvest Bowl",
    description: "Sweet potato, grains, greens, and tahini drizzle.",
    price: "$15",
    image:
      "https://images.unsplash.com/photo-1762631383556-7fa1365898b7?auto=format&fit=crop&w=1200&q=80"
  },
  {
    category: "Salad",
    name: "Green Crunch",
    description: "Cucumber, avocado, lettuce, feta, and herbs.",
    price: "$13",
    image:
      "https://images.unsplash.com/photo-1676976198166-0d806df0d0ef?auto=format&fit=crop&w=1200&q=80"
  },
  {
    category: "Plate",
    name: "Chicken Plate",
    description: "Grilled chicken, seasoned rice, and fresh sides.",
    price: "$18",
    image:
      "https://images.unsplash.com/photo-1698556410824-4059a7ba055d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    category: "Wrap",
    name: "Herb Wrap",
    description: "Soft wrap packed with greens and roasted filling.",
    price: "$12",
    image:
      "https://images.unsplash.com/photo-1671572579845-52270341950f?auto=format&fit=crop&w=1200&q=80"
  }
];

function HomePage() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="space-y-16">
      <section className="grid gap-8 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-5">
          <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">
            Fresh meals daily
          </span>
          <div className="space-y-4">
            <h1 className="max-w-xl font-display text-4xl leading-tight text-amber-900 sm:text-[3.25rem]">
              Order food that looks as good as it tastes.
            </h1>
            <p className="max-w-lg text-base leading-7 text-stone-600 sm:text-lg">
              Clean meals, fast checkout, and a simple account area to keep track of your orders.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to={isAuthenticated ? "/dashboard" : "/signup"}
              className="rounded-full bg-stone-900 px-6 py-3 font-semibold text-white transition hover:bg-stone-700"
            >
              {isAuthenticated ? "Open Account" : "Start Ordering"}
            </Link>
            <Link
              to="/login"
              className="rounded-full border border-stone-300 bg-white px-6 py-3 font-semibold text-amber-900 transition hover:border-stone-400"
            >
              Sign In
            </Link>
          </div>

          {user ? (
            <p className="text-sm font-medium text-emerald-700">
              Signed in as {user.name} ({user.email})
            </p>
          ) : null}
        </div>

        <div className="rounded-3xl bg-[#f6ead7] p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-2xl bg-white">
              <img
                src="https://images.unsplash.com/photo-1762631383556-7fa1365898b7?auto=format&fit=crop&w=1200&q=80"
                alt="Avocado Grain Bowl"
                className="h-44 w-full object-cover"
              />
              <div className="p-5">
              <p className="text-sm text-stone-500">Popular</p>
              <p className="mt-2 text-xl font-semibold text-amber-900">Avocado Grain Bowl</p>
              <p className="mt-2 text-sm leading-6 text-stone-500">Fresh greens, roasted corn, quinoa, and citrus dressing.</p>
              <p className="mt-4 text-lg font-semibold text-amber-900">$16</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl bg-stone-900 text-white">
              <img
                src="https://images.unsplash.com/photo-1749126740551-f69b65307918?auto=format&fit=crop&w=1200&q=80"
                alt="Spicy Chicken Plate"
                className="h-44 w-full object-cover opacity-90"
              />
              <div className="p-5">
                <p className="text-sm text-stone-300">Chef&apos;s pick</p>
                <p className="mt-2 text-xl font-semibold">Spicy Chicken Plate</p>
                <p className="mt-2 text-sm leading-6 text-stone-300">Grilled chicken, herbed rice, and roasted vegetables.</p>
                <p className="mt-4 text-lg font-semibold">$19</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 border-y border-stone-200 py-5 text-sm text-stone-600 sm:grid-cols-3">
        <div>
          <p className="font-semibold text-amber-900">Fast delivery</p>
          <p className="mt-1">Fresh meals delivered quickly and safely.</p>
        </div>
        <div>
          <p className="font-semibold text-amber-900">Simple account</p>
          <p className="mt-1">Keep your profile and access in one place.</p>
        </div>
        <div>
          <p className="font-semibold text-amber-900">Clean experience</p>
          <p className="mt-1">Designed to feel calm, modern, and easy to use.</p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-stone-500">Featured menu</p>
            <h2 className="mt-2 font-display text-3xl text-amber-900">Choose your favorites</h2>
          </div>
          <Link to={isAuthenticated ? "/dashboard" : "/signup"} className="text-sm font-semibold text-amber-900">
            View account
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featuredDishes.map((dish) => (
            <article key={dish.name} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
              <img src={dish.image} alt={dish.name} className="h-44 w-full object-cover" />
              <div className="p-5">
                <p className="text-sm text-stone-500">{dish.category}</p>
                <h3 className="mt-2 text-lg font-semibold text-amber-900">{dish.name}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-500">{dish.description}</p>
                <p className="mt-4 font-semibold text-amber-900">{dish.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl bg-stone-900 px-6 py-8 text-white lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-stone-300">Ready to begin</p>
          <h2 className="mt-3 font-display text-3xl">Create your account.</h2>
        </div>
        <Link
          to={isAuthenticated ? "/dashboard" : "/signup"}
          className="inline-flex rounded-full bg-white px-6 py-3 font-semibold text-amber-900 transition hover:bg-stone-100"
        >
          {isAuthenticated ? "Go to Dashboard" : "Create Account"}
        </Link>
      </section>
    </div>
  );
}

export default HomePage;
