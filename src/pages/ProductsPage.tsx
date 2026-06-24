
import { Button } from "@/components/ui/button"
import { ArrowUpRight, Brain, Cloud, Shield, BarChart3 } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import { Link } from 'react-router-dom'

const features = [
  {
    title: "AI-Powered Insights",
    desc: "Machine learning models that detect disease, pests, and nutrient deficiencies at the plant level — before visible symptoms appear. Our models improve with every scan.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "IoT Sensor Network",
    desc: "Wireless soil, moisture, and weather sensors that stream real-time data directly to your dashboard from every corner of your farm, 24 hours a day.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Satellite Imagery",
    desc: "High-resolution multispectral imagery updated daily, giving you a bird's-eye view of crop health across thousands of acres without leaving your desk.",
    image: "https://images.unsplash.com/photo-1558906307-1a1c52b5ac8a?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Advanced Analytics",
    desc: "Interactive dashboards with customizable reports, historical trend comparisons, and predictive modeling for smarter, data-driven decision-making.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Equipment Integration",
    desc: "Connect seamlessly with tractors, harvesters, and irrigation systems from leading manufacturers for automated, data-driven field operations.",
    image: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Cloud Platform",
    desc: "Secure, scalable cloud infrastructure that keeps your farm data accessible anytime, anywhere — on any device, with enterprise-grade security.",
    image: "https://images.unsplash.com/photo-1684806855070-d029d6422b06?q=80&w=1200&auto=format&fit=crop"
  },
]

const categories = [
  {
    title: "Hardware",
    items: ["Soil moisture sensors", "Weather stations", "Drone fleet management", "GPS guidance systems", "Automated irrigation controllers"],
    image: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Software",
    items: ["Farm management dashboard", "Mobile field app", "Open API & integrations", "AI analytics engine", "Custom reporting suite"],
    image: "https://images.unsplash.com/photo-1558906307-1a1c52b5ac8a?q=80&w=1172&auto=format&fit=crop"
  },
  {
    title: "Services",
    items: ["On-site installation", "Farmer training & support", "Data consulting", "Custom development", "Field audit & assessment"],
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1200&auto=format&fit=crop"
  },
]

const ProductsPage = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558906307-1a1c52b5ac8a?q=80&w=1172&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-transparent via-black/40 to-black/90" />
        <div className="relative max-w-7xl mx-auto px-[30px] w-full pt-32 pb-[10vh]">
          <div className="max-w-4xl space-y-6">
            <span className="hidden md:inline-block px-5 py-2 rounded-full border border-white/30 text-white/80 text-sm font-medium backdrop-blur-sm">
              Our Platform
            </span>
            <h1 className="text-6xl md:text-8xl font-medium text-white leading-[0.9] tracking-tight">
              The <span className="text-[rgb(var(--color-brand-yellow))]">Complete</span> <br />
              Farming Ecosystem
            </h1>
            <p className="text-xl text-gray-200 max-w-xl font-light leading-relaxed">
              Hardware, software, and artificial intelligence working together in one unified platform — purpose-built for modern agriculture.
            </p>
            <div className="flex items-center gap-6 pt-8">
              <Button asChild className="h-14 pl-8 pr-2 rounded-full bg-white text-black hover:bg-neutral-200 text-lg border-none">
                <Link to="#features">
                  Explore platform
                  <span className="ml-4 bg-black text-white rounded-full w-10 h-10 flex items-center justify-center">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-[10vh] bg-background">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="text-left mb-16">
            <span className="inline-block px-5 py-2 rounded-full border border-neutral-300 text-sm font-medium mb-8 text-neutral-900">
              Platform Features
            </span>
            <h2 className="section-heading">
              Everything in One <br />
              Powerful Platform
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-[280px] lg:auto-rows-[360px]">

  {/* HERO — col-span-2, row 1 */}
  <div className="relative lg:col-span-2 rounded-3xl overflow-hidden min-h-[280px] lg:min-h-[360px] group cursor-pointer">
    <img
      src={features[1].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
      <h3 className="text-xl md:text-2xl font-medium text-white leading-tight mb-2">{features[1].title}</h3>
      <p className="text-white/60 text-sm leading-relaxed max-w-lg">{features[1].desc}</p>
    </div>
  </div>

  {/* TOP RIGHT — col 3, row 1 */}
  <div className="relative rounded-3xl overflow-hidden min-h-[280px] lg:min-h-[360px] group cursor-pointer">
    <img
      src={features[2].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
      <h3 className="text-lg md:text-xl font-medium text-white leading-tight mb-1">{features[2].title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{features[2].desc}</p>
    </div>
  </div>

  {/* LEFT TALL — col 1, rows 2-3 */}
  <div className="relative row-span-2 rounded-3xl overflow-hidden min-h-[580px] lg:min-h-[740px] group cursor-pointer">
    <img
      src={features[0].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/70" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
      <div>
        <h3 className="text-xl md:text-2xl font-medium text-white leading-tight mb-3">{features[0].title}</h3>
        <p className="text-white/60 text-sm leading-relaxed">{features[0].desc}</p>
      </div>
    </div>
  </div>

  {/* CENTER TOP — col 2, row 2 */}
  <div className="relative rounded-3xl overflow-hidden min-h-[280px] lg:min-h-[360px] group cursor-pointer">
    <img
      src={features[3].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
      <h3 className="text-lg md:text-xl font-medium text-white leading-tight mb-1">{features[3].title}</h3>
      <p className="text-white/60 text-sm leading-relaxed max-w-md">{features[3].desc}</p>
    </div>
  </div>

  {/* RIGHT TALL — col 3, rows 2-3 */}
  <div className="relative row-span-2 rounded-3xl overflow-hidden min-h-[580px] lg:min-h-[740px] group cursor-pointer">
    <img
      src={features[5].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
      <h3 className="text-xl md:text-2xl font-medium text-white leading-tight mb-3">{features[5].title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{features[5].desc}</p>
    </div>
  </div>

  {/* CENTER BOTTOM — col 2, row 3 */}
  <div className="relative rounded-3xl overflow-hidden min-h-[280px] lg:min-h-[360px] group cursor-pointer">
    <img
      src={features[4].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
      <h3 className="text-lg md:text-xl font-medium text-white leading-tight mb-1">{features[4].title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{features[4].desc}</p>
    </div>
  </div>

</div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-[10vh] bg-[rgb(var(--color-bg-surface))]">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="text-left mb-16">
            <span className="inline-block px-5 py-2 rounded-full border border-neutral-300 text-sm font-medium mb-8 text-neutral-900">
              What's Included
            </span>
            <h2 className="section-heading">
              Hardware, Software & <br />
              Expert Services
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {categories.map((cat, i) => (
              <FadeIn key={cat.title} delay={i * 0.1}>
                <div className="relative w-full h-[500px] rounded-xl overflow-hidden group cursor-pointer">
                  <img src={cat.image} alt={cat.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-8 right-8 p-8 max-w-[300px] bg-white/5 backdrop-blur-xs rounded-xl shadow-2xl">
                    <h3 className="text-2xl font-medium text-white mb-6 leading-tight">{cat.title}</h3>
                    <ul className="space-y-3">
                      {cat.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-white/80 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--color-brand-yellow))]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-[16vh] bg-dark">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
            <div className="lg:col-span-2">
              <span className="inline-block px-5 py-2 rounded-full border border-white/20 text-white/70 text-sm font-medium mb-8">
                Built for Scale
              </span>
              <h2 className="text-3xl md:text-4xl font-medium text-white leading-[1.15] mb-8 tracking-tight">
                Enterprise-Grade <br />
                Technology Stack
              </h2>
              <p className="text-neutral-400 text-base md:text-lg leading-relaxed font-medium mb-12">
                Our platform processes over 10 million data points daily across 5,000+ farms — with 99.9% uptime and bank-level security.
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:gap-10">
                <div>
                  <div className="text-3xl font-medium text-white tracking-tight">99.9%</div>
                  <div className="text-xs text-neutral-500 mt-2">Uptime SLA</div>
                </div>
                <div className="w-px h-10 md:h-12 bg-white/10 hidden sm:block" />
                <div>
                  <div className="text-3xl font-medium text-white tracking-tight">10M+</div>
                  <div className="text-xs text-neutral-500 mt-2">Data Points / Day</div>
                </div>
                <div className="w-px h-10 md:h-12 bg-white/10 hidden sm:block" />
                <div>
                  <div className="text-3xl font-medium text-white tracking-tight">5K+</div>
                  <div className="text-xs text-neutral-500 mt-2">Farms</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {[
                  { icon: Cloud, title: "AWS Infrastructure", desc: "Scalable cloud architecture with auto-scaling and multi-region deployment for global low-latency access." },
                  { icon: Brain, title: "TensorFlow AI", desc: "Production-grade machine learning pipeline powering real-time crop analysis and predictive modeling." },
                  { icon: Shield, title: "SOC 2 Compliant", desc: "Enterprise security with end-to-end encryption, audits, and compliance with agricultural data regulations." },
                  { icon: BarChart3, title: "Real-Time Analytics", desc: "Streaming data processing engine that ingests and analyzes sensor data with sub-second latency." },
                ].map((t) => (
                  <FadeIn key={t.title}>
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 group h-full">
                      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5 group-hover:bg-white/20 transition-colors">
                        <t.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-white font-medium text-base mb-3">{t.title}</div>
                      <div className="text-neutral-400 text-sm leading-relaxed">{t.desc}</div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative h-screen min-h-[600px] w-full flex items-center overflow-hidden -mt-[2rem] rounded-t-[2rem]">
        <div className="absolute inset-0 rounded-t-[2rem]">
          <img src="https://images.unsplash.com/photo-1684806855070-d029d6422b06?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0" alt="" className="w-full h-full object-cover rounded-t-[2rem]" />
          <div className="absolute inset-0 bg-linear-to-t from-dark via-dark/20 to-transparent rounded-t-[2rem]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-[30px] py-[10vh] w-full h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h2 className="section-heading text-white">
              Ready to See It <br />
              in Action?
            </h2>
            <p className="text-lg md:text-xl text-neutral-200 mb-10 max-w-lg leading-relaxed font-medium">
              Schedule a personalized demo and discover how our platform can transform your farming operation from the ground up.
            </p>
            <div className="flex gap-4">
              <Button asChild className="rounded-full bg-white text-neutral-900 hover:bg-neutral-200 px-8 py-6 text-base h-auto group border-none">
                <Link to="/contact">
                  Book a demo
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

export default ProductsPage
