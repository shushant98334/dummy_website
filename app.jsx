const { useEffect, useMemo, useState } = React;
const { siteData, productData } = window;

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname || "/");
  const [activeHash, setActiveHash] = useState(window.location.hash.replace("#", ""));

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPath(window.location.pathname || "/");
      setActiveHash(window.location.hash.replace("#", ""));
    };

    window.addEventListener("popstate", syncRoute);
    window.addEventListener("hashchange", syncRoute);

    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("hashchange", syncRoute);
    };
  }, []);

  useEffect(() => {
    if (activeHash) {
      const target = document.getElementById(activeHash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    } else if (currentPath === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activeHash, currentPath]);

  const navigate = (target) => {
    const [pathPart, hashPart] = target.split("#");
    const nextPath = pathPart || "/";
    const nextHash = hashPart ? `#${hashPart}` : "";

    const finalPath = nextPath || "/";
    const finalUrl = `${finalPath}${nextHash}`;
    window.history.pushState({}, "", finalUrl);
    setCurrentPath(finalPath);
    setActiveHash(hashPart || "");

    if (hashPart) {
      const targetElement = document.getElementById(hashPart);
      if (targetElement) {
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navItems = useMemo(
    () => [
      { label: "Home", href: "/" },
      { label: "About", href: "/#about" },
      { label: "Services", href: "/#services", children: [{ label: "Web Development", href: "/#services" }, { label: "Product Strategy", href: "/products" }] },
      { label: "Products", href: "/products" },
      { label: "Team", href: "/#team" },
      { label: "Contact", href: "/contact" },
    ],
    []
  );

  const currentSlug = currentPath.startsWith("/products/") ? currentPath.split("/").filter(Boolean).pop() : "";
  const selectedProduct = productData.find((product) => product.slug === currentSlug) || null;
  const relatedProducts = selectedProduct
    ? productData.filter((product) => selectedProduct.relatedProducts.includes(product.id)).slice(0, 3)
    : productData.slice(0, 3);

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 260);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shell = (content) => (
    <div className="min-h-screen bg-slate-50 text-slate-700">
      <div className="border-b border-slate-200 bg-white/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3 text-sm text-slate-600 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <span>{siteData.contactInfo.phone}</span>
            <span className="hidden sm:inline">•</span>
            <span>{siteData.contactInfo.email}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{siteData.contactInfo.officeHours}</span>
            <span className="hidden sm:inline">•</span>
            <span>{siteData.contactInfo.address}</span>
          </div>
        </div>
      </div>

      <Navbar navItems={navItems} activePath={currentPath} activeHash={activeHash} onNavigate={navigate} />
      {content}
      {showScrollTop && (
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 z-40 rounded-full bg-slate-900 p-3 text-white shadow-lg"
        >
          ↑
        </button>
      )}
      <footer className="border-t border-slate-200 bg-white px-6 py-8 text-sm text-slate-600">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3 lg:px-8">
          <div>
            <div className="text-lg font-semibold text-slate-900">{siteData.companyName}</div>
            <p className="mt-3 leading-7">{siteData.tagline}</p>
          </div>
          <div>
            <div className="font-semibold text-white">Contact</div>
            <ul className="mt-3 space-y-2">
              <li>{siteData.contactInfo.phone}</li>
              <li>{siteData.contactInfo.email}</li>
              <li>{siteData.contactInfo.address}</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-white">Quick Links</div>
            <ul className="mt-3 space-y-2">
              {navItems.map((item) => (
                <li key={item.label}><button type="button" onClick={() => navigate(item.href)} className="text-left hover:text-slate-900">{item.label}</button></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-4 text-center lg:px-8">
          {siteData.footerText}
        </div>
      </footer>
    </div>
  );

  if (currentPath === "/products") {
    return shell(<ProductsPage products={productData} onSelectProduct={(slug) => navigate(`/products/${slug}`)} />);
  }

  if (currentPath === "/contact") {
    return shell(<ContactPage />);
  }

  if (selectedProduct) {
    return shell(
      <ProductDetailPage
        product={selectedProduct}
        relatedProducts={relatedProducts}
        onSelectProduct={(slug) => navigate(`/products/${slug}`)}
        onGoBack={(target) => navigate(target)}
      />
    );
  }

  return shell(
    <main>
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-sky-700">{siteData.hero.eyebrow}</p>
            <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">{siteData.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{siteData.hero.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => navigate("/contact")} className="rounded-full bg-sky-700 px-6 py-3 font-semibold text-white transition hover:bg-sky-800">
                {siteData.hero.primaryButton}
              </button>
              <button type="button" onClick={() => navigate("/#services")} className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100">
                {siteData.hero.secondaryButton}
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 h-3 w-24 rounded-full bg-sky-700"></div>
            <div className="grid gap-3 sm:grid-cols-2">
              {siteData.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-2xl font-semibold text-slate-900">{stat.value}</div>
                  <div className="mt-1 text-sm text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50 p-4 text-sm text-slate-700">
              <strong className="text-slate-900">{siteData.tagline}</strong>
              <div className="mt-1">Flexible, collaborative, and built for long-term growth.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Trusted by teams worldwide</div>
            <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-400">
              {siteData.partners.map((partner) => (
                <span key={partner} className="rounded-full border border-white/10 px-3 py-1">{partner}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionTitle eyebrow={siteData.about.eyebrow} title={siteData.about.title} description={siteData.about.description} />
            <div className="mt-6 space-y-4 text-slate-600">
              <p><strong className="text-slate-900">Mission:</strong> {siteData.about.mission}</p>
              <p><strong className="text-slate-900">Vision:</strong> {siteData.about.vision}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {siteData.about.points.map((point) => (
                <span key={point} className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-sm text-sky-700">{point}</span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="rounded-2xl border border-sky-100 bg-sky-50 p-6 text-slate-700">
              <div className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700">Why choose us</div>
              <ul className="mt-4 space-y-3 text-sm leading-7">
                <li>• Strategic planning rooted in business goals</li>
                <li>• Premium design with a clear conversion path</li>
                <li>• Flexible delivery for fast-moving teams</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <SectionTitle eyebrow="Services" title="Solutions built for performance and growth" description="We design and ship digital products that are clear, scalable, and built to last." />
        <div className="grid gap-6 md:grid-cols-3">
          {siteData.services.map((service) => (
            <ServiceCard key={service.title} title={service.title} description={service.description} icon={service.icon} features={service.features} />
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <SectionTitle eyebrow="Products" title="Flexible systems for modern operations" description="Our product approach focuses on usability, reliability, and growth-ready architecture." />
        <div className="grid gap-6 md:grid-cols-3">
          {productData.slice(0, 3).map((product) => (
            <div key={product.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700">{product.category}</div>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">{product.name}</h3>
              <p className="mt-3 leading-7 text-slate-600">{product.shortDescription}</p>
              <button type="button" onClick={() => navigate(`/products/${product.slug}`)} className="mt-5 rounded-full bg-sky-700 px-4 py-2 text-sm font-semibold text-white">View Product</button>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-xl shadow-slate-950/20">
          <div className="grid gap-6 md:grid-cols-3">
            {siteData.testimonials.map((item) => (
              <TestimonialCard key={item.name} quote={item.quote} name={item.name} role={item.role} />
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <SectionTitle eyebrow="Team" title="Experienced people behind every touchpoint" description="A collaborative team that combines strategy, design, and development under one roof." />
        <div className="grid gap-6 md:grid-cols-3">
          {siteData.team.map((member) => (
            <TeamCard key={member.name} name={member.name} role={member.role} bio={member.bio} icon={member.icon} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-xl shadow-slate-950/20">
          <SectionTitle eyebrow="FAQ" title="Common questions before we begin" description="Here are a few things clients ask most often about our process and engagement model." />
          <div className="mx-auto max-w-3xl space-y-3">
            {siteData.faq.map((item) => (
              <details key={item.question} className="rounded-2xl border border-white/10 bg-slate-800/70 p-4 text-slate-300">
                <summary className="cursor-pointer font-semibold text-white">{item.question}</summary>
                <p className="mt-3 leading-7 text-slate-400">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900">{siteData.cta.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">{siteData.cta.text}</p>
          <button type="button" onClick={() => navigate("/contact")} className="mt-8 rounded-full bg-sky-700 px-6 py-3 font-semibold text-white transition hover:bg-sky-800">
            {siteData.cta.button}
          </button>
        </div>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
