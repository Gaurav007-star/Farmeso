
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowRight, Cpu, Droplets, Satellite, LineChart, Shield, Bot, Check } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import { Link } from 'react-router-dom'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

const services = [
  {
    icon: Cpu,
    title: "AI Crop Monitoring",
    desc: "Real-time plant-level detection using computer vision. Identify pests, disease, and nutrient deficiencies before they spread across your fields.",
    subs: "Advanced machine learning models trained on millions of crop images",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&auto=format&fit=crop"
  },
  {
    icon: Droplets,
    title: "Smart Irrigation",
    desc: "Automated water management that optimizes usage based on soil moisture, weather data, and crop type — saving up to 40% on water consumption.",
    subs: "Precision water delivery with real-time weather integration",
    image: "https://images.unsplash.com/photo-1656407410275-e63e689bcd90?q=80&w=1171&auto=format&fit=crop"
  },
  {
    icon: Satellite,
    title: "Drone Surveillance",
    desc: "Aerial intelligence with multispectral imaging for early detection of issues across thousands of acres in minutes instead of days.",
    subs: "Automated flight paths with AI-powered image analysis",
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: LineChart,
    title: "Yield Forecasting",
    desc: "Predict harvest outcomes with 95% accuracy using machine learning models trained on decades of historical and real-time field data.",
    subs: "Data-driven insights for better planning and profitability",
    image: "https://images.unsplash.com/photo-1558906307-1a1c52b5ac8a?q=80&w=1172&auto=format&fit=crop"
  },
  {
    icon: Shield,
    title: "Supply Chain Support",
    desc: "End-to-end logistics optimization from field to market. Track produce, manage inventory, and connect with buyers seamlessly on one platform.",
    subs: "Full traceability from harvest to consumer",
    image: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Bot,
    title: "Soil Analytics",
    desc: "Instant soil health reports with actionable recommendations for fertilization, pH balance, and crop rotation planning tailored to your land.",
    subs: "Comprehensive nutrient profiling and remediation guidance",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop"
  },
]

const process = [
  { step: "01", title: "Assess", desc: "We evaluate your land, crops, and existing infrastructure to build a tailored technology roadmap specific to your needs.", image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop" },
  { step: "02", title: "Install", desc: "Our team deploys sensors, drones, and software that integrate seamlessly with your current equipment and workflows.", image: "https://images.unsplash.com/photo-1623676484964-94a00ae6c75e?q=80&w=800&auto=format&fit=crop" },
  { step: "03", title: "Monitor", desc: "Real-time dashboards and AI-powered alerts keep you informed of every critical change across your fields.", image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=800&auto=format&fit=crop" },
  { step: "04", title: "Optimize", desc: "Data-driven recommendations help you make smarter decisions every day — from irrigation to harvest timing.", image: "https://images.unsplash.com/photo-1558906307-1a1c52b5ac8a?q=80&w=800&auto=format&fit=crop" },
]

const plans = [
  {
    name: "Starter",
    price: "$299",
    period: "/month",
    desc: "Perfect for small farms getting started with precision agriculture.",
    features: ["Up to 50 acres", "Basic crop monitoring", "Weekly soil reports", "Email support", "Mobile app access"],
    popular: false,
  },
  {
    name: "Professional",
    price: "$799",
    period: "/month",
    desc: "For growing operations that need comprehensive real-time insights.",
    features: ["Up to 200 acres", "AI pest detection", "Daily soil & weather data", "Drone integration", "Priority support", "Yield forecasting"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large-scale farms and agricultural enterprises with complex needs.",
    features: ["Unlimited acres", "Full AI suite", "Custom integrations", "Dedicated manager", "API access", "24/7 support"],
    popular: false,
  },
]

const ServicePage = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-transparent via-black/40 to-black/90" />
        <div className="relative max-w-7xl mx-auto px-[30px] w-full pt-32 pb-[10vh]">
          <div className="max-w-4xl space-y-6">
            <span className="hidden md:inline-block px-5 py-2 rounded-full border border-white/30 text-white/80 text-sm font-medium backdrop-blur-sm">
              Our Services
            </span>
            <h1 className="text-6xl md:text-8xl font-medium text-white leading-[0.9] tracking-tight">
              Technology That <br />
              <span className="text-[rgb(var(--color-brand-yellow))]">Transforms</span> Farming
            </h1>
            <p className="text-xl text-gray-200 max-w-xl font-light leading-relaxed">
              From AI-powered crop monitoring to smart irrigation — we provide end-to-end solutions that make modern farming more efficient, sustainable, and profitable.
            </p>
            <div className="flex items-center gap-6 pt-8">
              <Button asChild className="h-14 pl-8 pr-2 rounded-full bg-white text-black hover:bg-neutral-200 text-lg border-none">
                <Link to="#services">
                  Explore services
                  <span className="ml-4 bg-black text-white rounded-full w-10 h-10 flex items-center justify-center">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-[10vh] bg-background">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="text-left mb-16">
            <span className="inline-block px-5 py-2 rounded-full border border-neutral-300 text-sm font-medium mb-8 text-neutral-900">
              What We Offer
            </span>
            <h2 className="section-heading">
              Everything You Need <br />
              to Farm Smarter
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.08}>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden group cursor-pointer bg-neutral-900">
                  <img src={s.image} alt={s.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <s.icon className="h-8 w-8 text-white mb-4" />
                    <h3 className="text-xl font-medium text-white leading-tight mb-3">{s.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-5">{s.desc}</p>
                    <div className="flex items-center gap-2 text-sm text-white/50 font-medium group-hover:text-white transition-colors">
                      Learn more
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-[10vh] bg-background">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="text-left mb-16">
            <span className="inline-block px-5 py-2 rounded-full border border-neutral-300 text-sm font-medium mb-8 text-neutral-900">
              How It Works
            </span>
            <h2 className="section-heading">
              From Assessment <br />
              to Optimization
            </h2>
          </div>
          <div className="relative w-full">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {process.map((p) => (
                  <CarouselItem key={p.step} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="relative aspect-3/4 rounded-2xl overflow-hidden group cursor-pointer bg-neutral-900">
                      <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute inset-0 p-8 flex flex-col justify-between">
                        <div className="flex items-start gap-4">
                          <span className="text-5xl font-medium text-white tracking-tighter leading-none">{p.step}</span>
                          <div className="pt-2">
                            <sup className="text-xs text-white/80 block mb-1">No</sup>
                            <h3 className="text-xl font-medium text-white leading-tight max-w-[200px]">{p.title}</h3>
                          </div>
                        </div>
                        <p className="text-white/80 text-sm leading-relaxed max-w-[260px]">{p.desc}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-end items-center gap-4 mt-8">
                <CarouselPrevious variant="outline" className="static translate-y-0 text-neutral-900 hover:bg-neutral-200 border-neutral-300 h-10 w-10 md:h-12 md:w-20 rounded-full cursor-pointer opacity-100" />
                <CarouselNext variant="default" className="static translate-y-0 bg-neutral-900 hover:bg-neutral-800 text-white hover:text-brand-orange h-10 w-10 md:h-12 md:w-20 rounded-full cursor-pointer opacity-100" />
              </div>
            </Carousel>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pt-[10vh] pb-[20vh] bg-background">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="text-left mb-16">
            <span className="inline-block px-5 py-2 rounded-full border border-neutral-300 text-sm font-medium mb-8 text-neutral-900">
              Pricing
            </span>
            <h2 className="section-heading">
              Plans That Scale <br />
              With Your Farm
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <FadeIn key={plan.name} delay={i * 0.1}>
                <div className={`rounded-3xl p-8 ${plan.popular ? 'bg-dark ring-2 ring-[rgb(var(--color-brand-yellow))] shadow-xl shadow-yellow-900/20 scale-105' : 'bg-brand-light-yellow border border-yellow-200/50 shadow-sm hover:shadow-md'} transition-all duration-300 group h-full flex flex-col`}>
                  <div className="min-h-[22px] mb-5">
                    {plan.popular ? (
                      <Badge className="bg-[rgb(var(--color-brand-yellow))] text-neutral-900 hover:bg-[rgb(var(--color-brand-yellow))] rounded-full w-fit text-xs font-medium">
                        Most Popular
                      </Badge>
                    ) : null}
                  </div>
                  <h3 className={`text-lg font-medium mb-1 ${plan.popular ? 'text-white' : 'text-neutral-900'}`}>{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className={`text-5xl font-medium tracking-tight ${plan.popular ? 'text-white' : 'text-neutral-900'}`}>{plan.price}</span>
                    {plan.period && <span className={`text-sm ${plan.popular ? 'text-neutral-400' : 'text-neutral-600'}`}>{plan.period}</span>}
                  </div>
                  <p className={`text-sm mb-8 leading-relaxed ${plan.popular ? 'text-neutral-400' : 'text-neutral-700'}`}>{plan.desc}</p>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className={`flex items-start gap-3 text-sm ${plan.popular ? 'text-neutral-300' : 'text-neutral-700'}`}>
                        <Check className={`h-4 w-4 mt-0.5 shrink-0 ${plan.popular ? 'text-[rgb(var(--color-brand-yellow))]' : 'text-[rgb(var(--color-brand-orange))]'}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className={`w-full rounded-full h-12 ${plan.popular ? 'bg-white text-neutral-900 hover:bg-neutral-200 shadow-lg' : 'bg-neutral-900 text-white hover:bg-neutral-800'} group`}>
                    <Link to="/contact">
                      {plan.name === "Enterprise" ? "Contact us" : "Get started"}
                      <ArrowUpRight className="ml-2 h-3 w-3" />
                    </Link>
                  </Button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative h-screen min-h-[600px] w-full flex items-center overflow-hidden -mt-[2rem] rounded-t-[2rem]">
        <div className="absolute inset-0 rounded-t-[2rem]">
          <img src="https://images.unsplash.com/photo-1628352081506-83c43123ed6d?q=80&w=2070&auto=format&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-dark via-dark/20 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-[30px] py-[10vh] w-full h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h2 className="section-heading text-white">
              Ready to Transform <br />
              Your Farm?
            </h2>
            <p className="text-lg md:text-xl text-neutral-200 mb-10 max-w-lg leading-relaxed font-medium">
              Join thousands of farmers already using our technology. Let's find the perfect plan for your operation.
            </p>
            <div className="flex gap-4">
              <Button asChild className="rounded-full bg-white text-neutral-900 hover:bg-neutral-200 px-8 py-6 text-base h-auto group border-none">
                <Link to="/contact">
                  Schedule a demo
                  <div className="ml-2 bg-neutral-900 rounded-full p-1 group-hover:bg-neutral-800 transition-colors">
                    <ArrowUpRight className="h-3 w-3 text-white" />
                  </div>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ServicePage
