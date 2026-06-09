import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck, HeartHandshake, MapPin, PhoneCall, Bell, MessageCircle,
  Users, BatteryCharging, Droplets, Signal, Lock, BadgeCheck, Headphones,
  Sparkles, ChevronRight, Star, Quote,
} from "lucide-react";
import heroImage from "@/assets/hero-elderly-care.jpg";
import pendantIcon from "@/assets/pendant-icon.png";

const Home = () => {
  const navigate = useNavigate();

  const empathy = [
    {
      who: "For Mum, living alone",
      fear: "“What if I fall and no one knows?”",
      relief: "One press — her children, neighbours and the response team are alerted instantly.",
    },
    {
      who: "For your child, walking to school",
      fear: "“What if she gets lost or scared?”",
      relief: "She presses the pendant and you see her live location on your phone right away.",
    },
    {
      who: "For her, working late",
      fear: "“What if something doesn’t feel right?”",
      relief: "A quiet press calls her trusted circle and shares where she is — no awkward dialing.",
    },
  ];

  const channels = [
    { icon: <MessageCircle className="w-5 h-5" />, label: "Your daughter gets an instant message" },
    { icon: <PhoneCall className="w-5 h-5" />, label: "Your son receives an automatic call" },
    { icon: <Bell className="w-5 h-5" />, label: "A gentle push lands on the family app" },
    { icon: <MapPin className="w-5 h-5" />, label: "Live location is shared with everyone" },
    { icon: <Headphones className="w-5 h-5" />, label: "Our 24/7 response team steps in" },
  ];

  const variants = [
    { name: "Classic Pendant", note: "Worn around the neck — light as a locket." },
    { name: "Slim Wristband", note: "Soft silicone, sits like a watch." },
    { name: "Clip-On", note: "Clips to a bag, belt, or shirt pocket." },
  ];

  const stories = [
    { name: "Riya", city: "Bangalore", quote: "I sleep better knowing Mum has it. One press and I’m there with her." },
    { name: "Arjun", city: "Pune", quote: "Papa pressed it from the garden when he tripped. The neighbour was at the gate in 4 minutes." },
    { name: "Meera", city: "Delhi", quote: "I bought it for my daughter’s school commute. It’s the one thing I never forget to charge." },
  ];

  const trust = [
    { icon: <Lock className="w-6 h-6" />, title: "Privacy protected", body: "Your family’s data stays with your family. Encrypted end to end." },
    { icon: <BadgeCheck className="w-6 h-6" />, title: "Made in India", body: "Designed and assembled in Bengaluru, certified for daily wear." },
    { icon: <Headphones className="w-6 h-6" />, title: "24/7 human support", body: "Real people on the phone — never bots — whenever you need." },
    { icon: <Sparkles className="w-6 h-6" />, title: "30-day free trial", body: "Try it at home with no commitment. Send it back if it isn’t for you." },
  ];

  const faqs = [
    { q: "What if I press it by accident?", a: "No problem — you’ll get a 10-second gentle cancel option, and our team always rings to confirm before help is dispatched." },
    { q: "Does it work if my phone is off?", a: "Yes. The pendant has its own SIM and works anywhere there’s mobile signal — your phone isn’t needed." },
    { q: "How do my family members get alerts?", a: "We message, call, and notify up to five people you choose. Everyone sees the live location until you tell us you’re safe." },
    { q: "How long does the battery last?", a: "About 30 days on a single charge. We’ll send a friendly reminder when it’s time to plug it in." },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/85 backdrop-blur-lg border-b border-border z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={pendantIcon} alt="SUNSTONE pendant icon" className="w-9 h-9" />
            <span className="text-xl font-bold text-primary">SUNSTONE</span>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" className="min-h-11" onClick={() => navigate("/paramedic")}>
              For paramedics
            </Button>
            <Button variant="default" className="min-h-11 rounded-full" onClick={() => navigate("/caregiver")}>
              Caregiver login
            </Button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-warm)] pointer-events-none" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-light text-primary text-sm font-medium">
                <HeartHandshake className="w-4 h-4" />
                <span>For the people who matter most</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight">
                Always protected.
                <br />
                <span className="text-primary">Always connected.</span>
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl">
                One gentle press on the SUNSTONE pendant — and the people who love your Mum, Dad, child or partner are already on their way. Peace of mind, worn close to the heart.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button className="btn-hero min-h-12 text-base" onClick={() => navigate("/caregiver")}>
                  Get protected today
                </Button>
                <Button variant="ghost" className="min-h-12 text-base rounded-full px-6" onClick={() => {
                  document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
                }}>
                  See how it works <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><Users className="w-4 h-4 text-primary" /> Worn by 50,000+ families</span>
                <span className="flex items-center gap-2"><Headphones className="w-4 h-4 text-primary" /> 24/7 live response</span>
                <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-primary" /> No contracts</span>
              </div>
            </div>

            <div className="relative">
              <img
                src={heroImage}
                alt="A grandmother and granddaughter sitting together on a sofa, the grandmother wearing a SUNSTONE pendant"
                className="rounded-3xl shadow-[var(--shadow-strong)] w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-4 sm:left-6 max-w-[19rem] bg-card border border-border rounded-2xl shadow-[var(--shadow-medium)] p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed">“Mum wears it every day. It just feels like part of her.”</p>
                    <p className="text-xs text-muted-foreground mt-1">Priya · daughter, Mumbai</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMPATHY */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              You shouldn’t have to worry every time they step out.
            </h2>
            <p className="text-muted-foreground mt-4 text-lg">
              We built SUNSTONE for the quiet moments of worry — and to replace them with quiet confidence.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {empathy.map((e) => (
              <Card key={e.who} className="card-elevated">
                <p className="text-sm font-medium text-primary">{e.who}</p>
                <p className="text-lg mt-3 leading-snug">{e.fear}</p>
                <p className="text-muted-foreground mt-4 leading-relaxed">{e.relief}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold">Three small steps. One big difference.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: "1", t: "Wear it", d: "Around the neck, on the wrist, or clipped on. It’s light and quiet — they’ll forget it’s there." },
              { n: "2", t: "Press in emergency", d: "One firm press. That’s all. No screens to unlock, no numbers to remember.", pulse: true },
              { n: "3", t: "Help arrives", d: "Family is messaged, called and shown the location. Our team stays on the line." },
            ].map((s) => (
              <div key={s.n} className="relative text-center">
                <div className="relative w-20 h-20 mx-auto mb-5">
                  {s.pulse && (
                    <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping" />
                  )}
                  <div className="relative w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold shadow-[var(--shadow-medium)]">
                    {s.n}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{s.t}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESPONSE CHAIN */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold">One press. Everyone who matters, alerted.</h2>
            <p className="text-muted-foreground mt-4 text-lg">
              SUNSTONE doesn’t just send a beep into the void. It reaches the right people, the right way.
            </p>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="grid md:grid-cols-[1fr_auto_1fr] items-center gap-8">
              <div className="space-y-3">
                {channels.slice(0, 3).map((c) => (
                  <div key={c.label} className="flex items-center gap-3 bg-card border border-border rounded-2xl px-4 py-3 shadow-[var(--shadow-soft)]">
                    <div className="w-9 h-9 rounded-full bg-primary-light text-primary flex items-center justify-center">{c.icon}</div>
                    <span className="text-sm">{c.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-center">
                <div className="w-32 h-32 rounded-full bg-primary text-primary-foreground flex flex-col items-center justify-center shadow-[var(--shadow-strong)]">
                  <ShieldCheck className="w-10 h-10 mb-1" />
                  <span className="text-xs font-medium">One press</span>
                </div>
              </div>
              <div className="space-y-3">
                {channels.slice(3).map((c) => (
                  <div key={c.label} className="flex items-center gap-3 bg-card border border-border rounded-2xl px-4 py-3 shadow-[var(--shadow-soft)]">
                    <div className="w-9 h-9 rounded-full bg-primary-light text-primary flex items-center justify-center">{c.icon}</div>
                    <span className="text-sm">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">Made to be worn, not noticed.</h2>
            <p className="text-muted-foreground mt-4 text-lg">Choose the form that fits their day.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {variants.map((v) => (
              <Card key={v.name} className="card-elevated flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-primary-light flex items-center justify-center mb-5">
                  <img src={pendantIcon} alt={v.name} className="w-14 h-14" />
                </div>
                <h3 className="text-xl font-semibold">{v.name}</h3>
                <p className="text-muted-foreground mt-2">{v.note}</p>
              </Card>
            ))}
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mt-10">
            {[
              { icon: <Signal className="w-5 h-5" />, t: "Works anywhere with mobile signal" },
              { icon: <BatteryCharging className="w-5 h-5" />, t: "Battery lasts about 30 days" },
              { icon: <Droplets className="w-5 h-5" />, t: "Water resistant — shower, garden, kitchen" },
            ].map((s) => (
              <div key={s.t} className="flex items-center gap-3 bg-card border border-border rounded-2xl px-4 py-3">
                <div className="w-9 h-9 rounded-full bg-primary-light text-primary flex items-center justify-center">{s.icon}</div>
                <span className="text-sm">{s.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORIES */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">Real families. Real relief.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {stories.map((s) => (
              <Card key={s.name} className="card-elevated">
                <Quote className="w-6 h-6 text-primary mb-3" />
                <p className="leading-relaxed">{s.quote}</p>
                <div className="flex items-center justify-between mt-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center font-semibold">
                      {s.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.city} · verified buyer</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-primary">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">Simple, family-first pricing.</h2>
            <p className="text-muted-foreground mt-4 text-lg">Less than ₹15 a day for complete peace of mind.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <Card className="card-elevated">
              <p className="text-sm font-medium text-primary">For one loved one</p>
              <p className="text-4xl font-bold mt-3">₹449<span className="text-base font-normal text-muted-foreground">/month</span></p>
              <p className="text-sm text-muted-foreground mt-1">One pendant · unlimited alerts</p>
              <ul className="mt-6 space-y-2 text-sm">
                <li>✓ Up to 5 family contacts</li>
                <li>✓ 24/7 response team</li>
                <li>✓ Free setup support</li>
              </ul>
              <Button className="btn-hero w-full mt-6">Start free trial</Button>
            </Card>
            <Card className="card-elevated border-2 border-primary">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-primary">Family plan</p>
                <span className="text-xs bg-primary text-primary-foreground rounded-full px-2 py-0.5">Most loved</span>
              </div>
              <p className="text-4xl font-bold mt-3">₹999<span className="text-base font-normal text-muted-foreground">/month</span></p>
              <p className="text-sm text-muted-foreground mt-1">Up to 5 pendants · one dashboard</p>
              <ul className="mt-6 space-y-2 text-sm">
                <li>✓ Everything in single plan</li>
                <li>✓ Shared family map view</li>
                <li>✓ Priority response</li>
              </ul>
              <Button className="btn-hero w-full mt-6">Start free trial</Button>
            </Card>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">
            No hidden fees · Cancel anytime · Free setup support
          </p>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold">Built with care. Backed by family.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trust.map((t) => (
              <Card key={t.title} className="card-elevated">
                <div className="w-12 h-12 rounded-2xl bg-primary-light text-primary flex items-center justify-center mb-4">
                  {t.icon}
                </div>
                <h3 className="font-semibold">{t.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{t.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Questions families often ask us.</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-card border border-border rounded-2xl px-5 py-4">
                <summary className="flex items-center justify-between cursor-pointer list-none font-medium">
                  {f.q}
                  <ChevronRight className="w-5 h-5 text-primary transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
            Your loved ones deserve to feel safe.
          </h2>
          <p className="mt-4 text-primary-foreground/80 text-lg">
            Start your 30-day free trial today. We’ll help you set it up over the phone.
          </p>
          <Button
            className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 min-h-12 text-base"
            onClick={() => navigate("/caregiver")}
          >
            Start your free trial today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-border bg-background">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <img src={pendantIcon} alt="" className="w-6 h-6" />
            <span className="font-semibold text-foreground">SUNSTONE</span>
            <span>· Made with care in India</span>
          </div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Support</a>
            <a href="#" className="hover:text-primary">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;