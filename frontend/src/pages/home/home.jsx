
import { useState } from "react";
import { Link } from "react-router";
import FloatingLines from "../../components/floatingLines/FloatingLines.jsx";

const BackToYouLogo = () => (
  <img
    src="/logo.png"
    alt="BackToYou Logo"
    className="w-9 h-9 rounded-xl object-cover"
  />
);

const MobileMenu = ({ open, onClose }) => (
  <div
    className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${
      open ? "opacity-100 visible" : "opacity-0 invisible"
    }`}
  >
    <div
      className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
      onClick={onClose}
    />

    <div
      className={`absolute right-0 top-0 h-full w-72 bg-white p-7 flex flex-col gap-6 shadow-2xl transition-transform duration-300 ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xl font-black text-slate-900">BackToYou</span>
        <button onClick={onClose} className="text-2xl text-slate-500">
          ×
        </button>
      </div>

      {["Home", "About", "Contact"].map((item) => (
        <Link
          key={item}
          to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
          onClick={onClose}
          className="text-slate-600 font-semibold hover:text-teal-600"
        >
          {item}
        </Link>
      ))}

      <div className="mt-auto flex flex-col gap-3">
        <Link to="/login" onClick={onClose}>
          <button className="w-full py-3 border border-slate-200 rounded-xl text-slate-700 font-semibold">
            Login
          </button>
        </Link>

        <Link to="/signup" onClick={onClose}>
          <button className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold">
            Get Started
          </button>
        </Link>
      </div>
    </div>
  </div>
);

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Matching",
      desc: "Smartly matches lost and found items using image and description similarity.",
    },
    {
      icon: "⚡",
      title: "Real-time Notifications",
      desc: "Get notified instantly when a potential match for your item is discovered.",
    },
    {
      icon: "📍",
      title: "Location-Based Search",
      desc: "Discover lost belongings around nearby places with interactive maps.",
    },
    {
      icon: "🔐",
      title: "Secure Item Recovery",
      desc: "Verify ownership and connect with finders through a secure claim process.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: "📝",
      title: "Report an Item",
      desc: "Tell us what you lost or found and upload an image.",
    },
    {
      number: "02",
      icon: "🤖",
      title: "Find AI Matches",
      desc: "Our matching system searches for potentially matching reports.",
    },
    {
      number: "03",
      icon: "🤝",
      title: "Get It Back",
      desc: "Verify ownership and safely reconnect with your belongings.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-2">
            <BackToYouLogo />
            <span className="text-xl font-black tracking-tight text-slate-900">
              BackTo<span className="text-teal-600">You</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {["Home", "About", "Contact"].map((item) => (
              <Link
                key={item}
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="text-sm font-semibold text-slate-500 hover:text-teal-600 transition"
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login">
              <button className="px-5 py-2.5 text-sm font-bold text-slate-700 hover:text-teal-600 transition">
                Login
              </button>
            </Link>

            <Link to="/signup">
              <button className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-teal-600/20 transition">
                Get Started →
              </button>
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden p-2 text-slate-700 text-2xl"
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#102A43]">

        {/* Animated background */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <FloatingLines
            enabledWaves={["top", "middle", "bottom"]}
            lineCount={7}
            lineDistance={10}
            bendRadius={7}
            bendStrength={-1.5}
            interactive
            parallax={true}
            animationSpeed={0.5}
            gradientStart="#14B8A6"
            gradientMid="#38BDF8"
            gradientEnd="#A5F3FC"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#102A43]/95 via-[#102A43]/80 to-[#102A43]/60 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-24 md:py-32">

          <div className="max-w-3xl mx-auto text-center">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-300/30 bg-teal-400/10 text-teal-300 text-xs font-bold tracking-wider mb-7">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              SMARTER LOST & FOUND PLATFORM
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-tight tracking-tight">
              Lost Something?
              <br />
              <span className="text-teal-400">
                Let's Bring It Back.
              </span>
            </h1>

            <p className="mt-7 text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Finding your lost belongings shouldn't be difficult.
              BackToYou uses AI-powered matching and real-time
              notifications to reconnect people with their belongings.
            </p>

            {/* SEARCH BAR */}
            <div className="mt-10 max-w-2xl mx-auto bg-white p-2 rounded-2xl shadow-2xl flex flex-col sm:flex-row gap-2">

              <div className="flex items-center flex-1 px-4 gap-3">
                <span className="text-xl text-slate-400">⌕</span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search for a lost wallet, phone, bag..."
                  className="w-full py-3 outline-none text-sm text-slate-700 placeholder:text-slate-400"
                />
              </div>

              <Link
                to={`/items?search=${encodeURIComponent(search)}`}
                className="bg-teal-600 hover:bg-teal-700 text-white px-7 py-3 rounded-xl text-sm font-bold text-center transition"
              >
                Search Items →
              </Link>
            </div>

            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-7">

              <Link to="/login">
                <button className="w-full sm:w-auto px-8 py-3.5 bg-teal-500 hover:bg-teal-400 text-white rounded-xl font-bold text-sm shadow-lg shadow-teal-900/30 transition hover:-translate-y-1">
                  + Report Lost Item
                </button>
              </Link>

              <Link to="/login">
                <button className="w-full sm:w-auto px-8 py-3.5 border border-white/30 hover:bg-white/10 text-white rounded-xl font-bold text-sm transition hover:-translate-y-1">
                  ✓ I Found Something
                </button>
              </Link>

            </div>

            <p className="text-xs text-slate-400 mt-6">
              AI-powered discovery · Secure claims · Faster recovery
            </p>
          </div>
        </div>
      </section>

      {/* TRUST / FEATURES STRIP */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

          {[
            ["🤖", "AI Smart Matching"],
            ["⚡", "Instant Alerts"],
            ["📍", "Location Search"],
            ["🔐", "Secure Recovery"],
          ].map(([icon, title]) => (
            <div key={title} className="flex items-center justify-center gap-3">
              <span className="text-2xl">{icon}</span>
              <span className="text-sm font-bold text-slate-700">{title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-teal-600 text-xs font-black tracking-widest uppercase">
              WHY BACKTOYOU
            </span>

            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4">
              More Than Just Lost & Found
            </h2>

            <p className="text-slate-500 mt-4 leading-relaxed">
              Powerful technology makes finding and returning lost belongings easier, safer and faster.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group bg-white border border-slate-100 rounded-2xl p-7 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5 transition duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center text-3xl group-hover:scale-110 transition">
                  {feature.icon}
                </div>

                <h3 className="text-lg font-bold text-slate-900 mt-6">
                  {feature.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed mt-3">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#F0FDFA] py-24 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-teal-600 text-xs font-black tracking-widest uppercase">
              SIMPLE PROCESS
            </span>

            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4">
              Get Your Belongings Back in 3 Steps
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative bg-white p-8 rounded-3xl border border-teal-100 shadow-sm hover:shadow-xl transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{step.icon}</span>
                  <span className="text-4xl font-black text-teal-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900 mt-7">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed mt-3">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-5 md:px-10">
        <div className="max-w-5xl mx-auto rounded-3xl bg-[#102A43] p-10 md:p-16 text-center relative overflow-hidden">

          <div className="absolute w-64 h-64 bg-teal-500/20 rounded-full blur-3xl -top-20 -right-10" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-black text-white">
              Every Lost Item Deserves a Second Chance.
            </h2>

            <p className="text-slate-300 mt-5 max-w-xl mx-auto">
              Join BackToYou and help make lost belongings found again.
            </p>

            <Link to="/signup">
              <button className="mt-8 px-9 py-3.5 bg-teal-500 hover:bg-teal-400 text-white rounded-xl font-bold transition">
                Join BackToYou →
              </button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
