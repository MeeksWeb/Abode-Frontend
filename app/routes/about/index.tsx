const index = () => {
  return (
    <main className="bg-white text-[#171717]">
      {/* Hero Section */}
      <section className="px-6 py-20 md:px-16 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-semibold text-primary">ABOUT ABODE</p>

          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Finding a place to call home should feel effortless.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-500">
            We're making the journey to finding your perfect home simpler,
            smarter, and more enjoyable.
          </p>

          <div className="mt-12 overflow-hidden rounded-2xl">
            <img
              src="/House2.jpg"
              alt="Modern residential home"
              className="h-75 w-full object-cover md:h-125"
            />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-start">
          <div>
            <p className="mb-4 text-sm font-semibold text-primary">
              WHO WE ARE
            </p>

            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
              More than just finding properties.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-neutral-500">
            <p>
              At Abode, we believe finding a home is one of life's most
              important decisions. It should be exciting, straightforward, and
              free from unnecessary stress.
            </p>

            <p>
              That's why we're building a better way to discover, explore, and
              connect with properties that fit your lifestyle and aspirations.
            </p>

            <p>
              Whether you're searching for your first apartment, upgrading your
              space, or looking for an investment, Abode is here to make the
              process easier.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-neutral-50 px-6 py-20 md:px-16 lg:px-24 rounded-3xl ">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/House1.jpg"
              alt="Beautiful modern home interior"
              className="h-87.5 w-full object-cover"
            />
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold text-primary">
              OUR MISSION
            </p>

            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
              Making better living accessible to everyone.
            </h2>

            <p className="mt-6 leading-relaxed text-neutral-500">
              Our mission is to simplify property discovery through thoughtful
              technology, reliable information, and experiences that put people
              first.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 py-20 md:px-16 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold text-primary">
              WHAT WE BELIEVE IN
            </p>

            <h2 className="text-3xl font-semibold md:text-4xl">
              The values behind everything we do.
            </h2>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-gray-900">
                <span className="text-lg font-semibold">01</span>
              </div>

              <h3 className="text-xl font-semibold">People first</h3>

              <p className="mt-3 leading-relaxed text-neutral-500">
                Every decision starts with understanding the people searching
                for a place to call home.
              </p>
            </div>

            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-gray-900">
                <span className="text-lg font-semibold">02</span>
              </div>

              <h3 className="text-xl font-semibold">Trust and transparency</h3>

              <p className="mt-3 leading-relaxed text-neutral-500">
                We believe property discovery should be clear, honest, and built
                on reliable information.
              </p>
            </div>

            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-gray-900">
                <span className="text-lg font-semibold">03</span>
              </div>

              <h3 className="text-xl font-semibold">Better experiences</h3>

              <p className="mt-3 leading-relaxed text-neutral-500">
                We continuously look for smarter ways to make finding your next
                home easier.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20 md:px-16 lg:px-24">
        <div className="mx-auto max-w-7xl rounded-2xl bg-primary px-8 py-16 text-center text-white md:px-16">
          <h2 className="text-3xl font-semibold md:text-4xl">
            Your next chapter starts with Abode.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90">
            Explore properties, discover new possibilities, and find a place
            that feels like yours.
          </p>

          <a
            href="/properties"
            className="mt-8 inline-flex rounded-lg bg-white px-7 py-3 font-semibold text-primary transition hover:bg-neutral-100"
          >
            Explore properties
          </a>
        </div>
      </section>
    </main>
  );
};

export default index;
