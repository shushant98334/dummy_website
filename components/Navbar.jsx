const { useEffect, useMemo, useState, useRef } = React;

window.Navbar = function Navbar({ navItems, activePath, activeHash, onNavigate }) {
  const [openMenu, setOpenMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !buttonRef.current?.contains(event.target)
      ) {
        setOpenMenu(false);
        setOpenDropdown(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenMenu(false);
        setOpenDropdown(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (item) => {
    if (item.href === "/") {
      return activePath === "/" && !activeHash;
    }

    if (item.href.startsWith("/#")) {
      return activeHash === item.href.replace("/#", "");
    }

    if (item.href === "/products") {
      return activePath === "/products";
    }

    return activePath.startsWith("/products") && item.href === "/products";
  };

  const handleSelect = (item) => {
    setOpenMenu(false);
    setOpenDropdown(null);
    if (item.href) {
      onNavigate(item.href);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate("/")}
          className="text-xl font-semibold tracking-wide text-cyan-400"
        >
          {window.siteData.companyName}
        </button>

        <nav className="hidden items-center gap-4 text-sm text-slate-300 md:flex">
          {navItems.map((item) => (
            <div key={item.label} className="relative">
              {item.children ? (
                <div>
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                    className={`rounded-full px-3 py-2 transition ${isActive(item) ? "bg-cyan-500/15 text-white" : "hover:bg-white/10 hover:text-white"}`}
                  >
                    {item.label}
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full mt-2 w-56 rounded-2xl border border-white/10 bg-slate-900 p-3 shadow-2xl">
                      {item.children.map((child) => (
                        <button
                          key={child.label}
                          type="button"
                          onClick={() => handleSelect(child)}
                          className="block w-full rounded-xl px-3 py-2 text-left text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSelect(item)}
                  className={`rounded-full px-3 py-2 transition ${isActive(item) ? "bg-cyan-500/15 text-white" : "hover:bg-white/10 hover:text-white"}`}
                >
                  {item.label}
                </button>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            ref={buttonRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={openMenu}
            aria-controls="mobile-menu"
            onClick={() => setOpenMenu((prev) => !prev)}
            className="rounded-full border border-white/10 p-2 text-slate-200 md:hidden"
          >
            ☰
          </button>
          <button
            type="button"
            onClick={() => onNavigate("/#contact")}
            className="hidden rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 sm:inline-block"
          >
            Contact Us
          </button>
        </div>
      </div>

      {openMenu && (
        <div id="mobile-menu" ref={menuRef} className="border-t border-white/10 bg-slate-950/95 px-6 py-4 md:hidden">
          <div className="space-y-2">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-sm text-slate-200"
                    >
                      <span>{item.label}</span>
                      <span>{openDropdown === item.label ? "−" : "+"}</span>
                    </button>
                    {openDropdown === item.label && (
                      <div className="ml-3 space-y-1 rounded-2xl border border-white/10 bg-slate-900/70 p-2">
                        {item.children.map((child) => (
                          <button
                            key={child.label}
                            type="button"
                            onClick={() => handleSelect(child)}
                            className="block w-full rounded-xl px-3 py-2 text-left text-sm text-slate-300"
                          >
                            {child.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-sm ${isActive(item) ? "bg-cyan-500/15 text-white" : "text-slate-200"}`}
                  >
                    <span>{item.label}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
