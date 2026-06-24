
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowUpRight, Target, Eye, Leaf, TrendingUp, Globe, Quote } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import CountUp from '../components/CountUp'
import { Link } from 'react-router-dom'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

const team = [
  { name: "Sarah Jenkins", role: "CEO & Founder", avatar: "SJ", bio: "15+ years in agritech innovation and sustainable farming practices. Former USDA researcher turned entrepreneur." },
  { name: "Mike Ross", role: "Chief Technology Officer", avatar: "MR", bio: "Former NASA agri-systems engineer specializing in AI-driven crop analytics and satellite imaging technology." },
  { name: "Elena Rodriguez", role: "Head of Sustainability", avatar: "ER", bio: "PhD in Environmental Science with a focus on regenerative agriculture and carbon sequestration methods." },
  { name: "David Chen", role: "VP of Engineering", avatar: "DC", bio: "Scaled platforms to 10M+ users with expertise in IoT, edge computing, and distributed systems architecture." },
  { name: "James Wilson", role: "Head of Product", avatar: "JW", bio: "15+ years building B2B SaaS products. Passionate about creating intuitive tools that farmers actually love to use." },
  { name: "Lisa Wang", role: "Chief Revenue Officer", avatar: "LW", bio: "Built go-to-market strategies for 3 agtech unicorns. Deep expertise in agricultural supply chain and partnerships." },
]

const milestones = [
  { year: "2018", title: "Founded Farmeso", desc: "Born from a vision to merge agriculture with cutting-edge AI technology.", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop" },
  { year: "2019", title: "First Pilot Program", desc: "Launched AI crop monitoring across 50 farms in the Midwest region.", image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=800&auto=format&fit=crop" },
  { year: "2021", title: "Series A Funding", desc: "Secured $12M to scale the platform and expand the engineering team.", image: "https://images.unsplash.com/photo-1558906307-1a1c52b5ac8a?q=80&w=800&auto=format&fit=crop" },
  { year: "2023", title: "Global Expansion", desc: "Reached 15 countries with over 5,000 farms using our platform daily.", image: "https://images.unsplash.com/photo-1570572109823-3d8eb72e6668?q=80&w=800&auto=format&fit=crop" },
  { year: "2024", title: "Strategic Partnerships", desc: "Forged alliances with 200+ agtech partners and research institutions worldwide.", image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop" },
  { year: "2025", title: "AI Breakthrough", desc: "Released plant-level detection AI achieving 99.2% accuracy in pest ID.", image: "https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=800&auto=format&fit=crop" },
  { year: "2026", title: "Carbon Negative", desc: "Pioneering carbon-negative farming initiatives across global operations.", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop" },
]

const AboutPage = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-transparent via-black/40 to-black/90" />
        <div className="relative max-w-7xl mx-auto px-[30px] w-full pt-32 pb-[10vh]">
          <div className="max-w-4xl space-y-6">
            <span className="hidden md:inline-block px-5 py-2 rounded-full border border-white/30 text-white/80 text-sm font-medium backdrop-blur-sm">
              About Us
            </span>
            <h1 className="text-6xl md:text-8xl font-medium text-white leading-[0.9] tracking-tight">
              Growing the <br />
              Future of <span className="text-[rgb(var(--color-brand-yellow))]">Farming</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-xl font-light leading-relaxed">
              We're a team of farmers, engineers, and dreamers on a mission to make agriculture smarter, more sustainable, and more profitable for everyone.
            </p>
            <div className="flex items-center gap-6 pt-8">
              <Button asChild className="h-14 pl-8 pr-2 rounded-full bg-white text-black hover:bg-neutral-200 text-lg border-none">
                <Link to="/contact">
                  Join our mission
                  <span className="ml-4 bg-black text-white rounded-full w-10 h-10 flex items-center justify-center">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-[10vh] bg-white">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission — Editorial Card */}
            <FadeIn direction="left">
              <div className="group cursor-pointer relative rounded-[2rem] overflow-hidden bg-brand-gold aspect-[3/4] md:aspect-[4/3] px-8 sm:px-10 py-6 sm:py-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <div className="flex justify-start">
                  <Badge variant="outline" className="rounded-full border-neutral-900 text-neutral-900 px-4 py-1 text-sm font-normal hover:bg-neutral-900 hover:text-[rgb(var(--color-brand-gold))] transition-colors">
                    <Target className="h-3 w-3 mr-1.5 inline" />
                    Our Mission
                  </Badge>
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 leading-tight mb-6 md:mb-10 tracking-tight">
                    Empowering Farmers <br />
                    Worldwide
                  </h3>
                  <p className="text-neutral-700 text-sm leading-relaxed mb-8 md:mb-12">
                    To empower farmers worldwide with accessible, intelligent technology that increases yield, reduces waste, and promotes environmental stewardship — creating a food system that feeds the world sustainably.
                  </p>
                  <div className="flex items-center gap-4 border-t border-neutral-900/20 pt-6">
                    <Target className="h-5 w-5 text-neutral-900" />
                    <div className="text-neutral-900 font-medium tracking-tight">Sustainability First</div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Vision — Image Card */}
            <FadeIn direction="right">
              <div className="group cursor-pointer relative rounded-[2rem] overflow-hidden aspect-[3/4] md:aspect-[4/3] transition-transform duration-300 hover:-translate-y-1">
                <img
                  src="https://images.unsplash.com/photo-1558906307-1a1c52b5ac8a?q=80&w=800&auto=format&fit=crop"
                  alt="Vision"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 px-8 sm:px-10 py-6 sm:py-8 flex flex-col justify-between">
                  <div className="flex justify-start">
                    <Badge variant="outline" className="rounded-full border-white text-white px-4 py-1 text-sm font-normal backdrop-blur-sm bg-white/10 hover:bg-white hover:text-black transition-colors">
                      <Eye className="h-3 w-3 mr-1.5 inline" />
                      Our Vision
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-medium text-white leading-tight mb-6 md:mb-10 tracking-tight">
                      A World Where Every <br />
                      Farm Thrives
                    </h3>
                    <p className="text-white/80 text-sm leading-relaxed mb-8 md:mb-12">
                      A world where every farm, regardless of size or location, has the tools and data needed to make informed decisions — transforming agriculture into a precision-driven, regenerative force for global good.
                    </p>
                    <div className="flex items-center gap-4 border-t border-white/30 pt-6">
                      <Eye className="h-5 w-5 text-white" />
                      <div className="text-white font-medium tracking-tight">Precision Agriculture</div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-[10vh] bg-[rgb(var(--color-bg-surface))]">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="text-left mb-16">
            <span className="inline-block px-5 py-2 rounded-full border border-neutral-300 text-sm font-medium mb-8 text-neutral-900">
              Our Journey
            </span>
            <h2 className="section-heading">
              The Story of Farmeso
            </h2>
          </div>
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-[280px] lg:auto-rows-[360px]">

  {/* HERO — col-span-2, row 1 */}
  <div className="relative lg:col-span-2 rounded-3xl overflow-hidden min-h-[280px] lg:min-h-[360px] group cursor-pointer">
    <img
      src={milestones[1].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
      <span className="text-4xl md:text-5xl font-medium text-white tracking-tighter leading-none mb-2">{milestones[1].year}</span>
      <h3 className="text-xl md:text-2xl font-medium text-white leading-tight mb-2">{milestones[1].title}</h3>
      <p className="text-white/60 text-sm leading-relaxed max-w-lg">{milestones[1].desc}</p>
    </div>
  </div>

  {/* TOP RIGHT — col 3, row 1 */}
  <div className="relative rounded-3xl overflow-hidden min-h-[280px] lg:min-h-[360px] group cursor-pointer">
    <img
      src={milestones[2].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
      <span className="text-3xl md:text-4xl font-medium text-white tracking-tighter leading-none mb-2">{milestones[2].year}</span>
      <h3 className="text-lg md:text-xl font-medium text-white leading-tight mb-1">{milestones[2].title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{milestones[2].desc}</p>
    </div>
  </div>

  {/* LEFT TALL — col 1, rows 2-3 */}
  <div className="relative row-span-2 rounded-3xl overflow-hidden min-h-[580px] lg:min-h-[740px] group cursor-pointer">
    <img
      src={milestones[0].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/70" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
      <span className="text-4xl md:text-5xl font-medium text-white tracking-tighter leading-none">{milestones[0].year}</span>
      <div>
        <h3 className="text-xl md:text-2xl font-medium text-white leading-tight mb-3">{milestones[0].title}</h3>
        <p className="text-white/60 text-sm leading-relaxed">{milestones[0].desc}</p>
      </div>
    </div>
  </div>

  {/* CENTER TOP — col 2, row 2 */}
  <div className="relative rounded-3xl overflow-hidden min-h-[280px] lg:min-h-[360px] group cursor-pointer">
    <img
      src={milestones[3].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-center">
      <span className="text-3xl md:text-4xl font-medium text-white tracking-tighter leading-none mb-2">{milestones[3].year}</span>
      <h3 className="text-lg md:text-xl font-medium text-white leading-tight mb-1">{milestones[3].title}</h3>
      <p className="text-white/60 text-sm leading-relaxed max-w-md">{milestones[3].desc}</p>
    </div>
  </div>

  {/* RIGHT TALL — col 3, rows 2-3 */}
  <div className="relative row-span-2 rounded-3xl overflow-hidden min-h-[580px] lg:min-h-[740px] group cursor-pointer">
    <img
      src={milestones[6].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
      <span className="text-4xl md:text-5xl font-medium text-white tracking-tighter leading-none mb-2">{milestones[6].year}</span>
      <h3 className="text-xl md:text-2xl font-medium text-white leading-tight mb-3">{milestones[6].title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{milestones[6].desc}</p>
    </div>
  </div>

  {/* CENTER BOTTOM — col 2, row 3 */}
  <div className="relative rounded-3xl overflow-hidden min-h-[280px] lg:min-h-[360px] group cursor-pointer">
    <img
      src={milestones[4].image}
      alt=""
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
    <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
      <span className="text-3xl md:text-4xl font-medium text-white tracking-tighter leading-none mb-2">{milestones[4].year}</span>
      <h3 className="text-lg md:text-xl font-medium text-white leading-tight mb-1">{milestones[4].title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{milestones[4].desc}</p>
    </div>
  </div>

</div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-[16vh] bg-dark">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="text-left mb-16">
            <span className="inline-block px-5 py-2 rounded-full border border-neutral-500 text-sm font-medium mb-8 text-neutral-300">
              Our Impact
            </span>
            <h2 className="section-heading text-white">
              Farmeso in Numbers
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16">
            {[
              { to: 5000, suffix: "+", label: "Farms Empowered", desc: "Smart technology deployed across the globe, helping farmers increase yields while reducing resource consumption", icon: Leaf, formatter: (n: number) => n.toLocaleString() },
              { to: 30, suffix: "%", label: "Yield Increase", desc: "Average improvement reported by partner farms using our AI-powered crop monitoring and precision agriculture tools", icon: TrendingUp },
              { to: 15, suffix: "", label: "Countries", desc: "Active platform deployment across diverse agricultural regions, from the Midwest to Southeast Asia and beyond", icon: Globe },
              { to: 99.2, suffix: "%", decimals: 1, label: "Detection Accuracy", desc: "AI precision for identifying pests, diseases, and nutrient deficiencies in real-time across all crop types", icon: Target },
            ].map((stat, i) => (
              <FadeIn key={i}>
                <div className="text-center md:text-left space-y-6">
                  <div className="flex justify-center md:justify-start">
                    <div className="bg-white/5 rounded-2xl w-12 h-12 flex items-center justify-center">
                      <stat.icon className="h-5 w-5 text-white/60" />
                    </div>
                  </div>
                  <div className="text-5xl md:text-6xl font-medium text-white tracking-tight leading-none">
                    <CountUp to={stat.to} suffix={stat.suffix} decimals={stat.decimals ?? 0} formatter={stat.formatter} />
                  </div>
                  <div className="text-neutral-300 text-base font-medium">{stat.label}</div>
                  <div className="text-neutral-500 text-sm leading-relaxed">{stat.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-[10vh] bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col items-start text-left">
              <span className="inline-block px-4 py-1.5 rounded-full border border-neutral-300 bg-transparent text-sm font-medium mb-6 text-neutral-900">
                Leadership
              </span>
              <h2 className="section-heading max-w-2xl">
                The People Behind the Platform
              </h2>
            </div>
            <div className="w-full">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
                  <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />
                  <CarouselContent className="-ml-6 pb-4">
                    {team.map((member, i) => (
                      <CarouselItem key={member.name} className="pl-4 md:basis-1/2 lg:basis-1/3">
                        <div className="h-full">
                          <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow duration-300 bg-linear-to-b from-white via-white to-brand-orange/80 rounded-3xl cursor-grab">
                            <CardContent className="flex flex-col justify-between h-full p-8">
                              <div>
                                <Quote className="h-8 w-8 text-neutral-300 mb-6 fill-current" />
                                <p className="text-lg text-neutral-600 leading-relaxed">"{member.bio}"</p>
                              </div>
                              <div className="flex items-center gap-4 mt-8 pt-8 border-t border-neutral-100">
                                <Avatar className="h-12 w-12 rounded-full ring-2 ring-white">
                                  <AvatarImage src={`https://i.pravatar.cc/150?u=${i}`} className="object-cover" />
                                  <AvatarFallback className="bg-neutral-100 text-neutral-600 font-medium">{member.avatar}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium text-neutral-900 text-sm leading-tight">{member.name}</div>
                                  <div className="text-xs text-neutral-500 mt-0.5">{member.role}</div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </div>
                <div className="flex items-center justify-end gap-4 mt-10">
                  <CarouselPrevious variant="outline" className="static translate-y-0 text-neutral-900 hover:bg-neutral-200 border-neutral-300 h-10 w-10 md:h-12 md:w-20 rounded-full cursor-pointer opacity-100" />
                  <CarouselNext variant="default" className="static translate-y-0 bg-neutral-900 hover:bg-neutral-800 text-white hover:text-brand-orange h-10 w-10 md:h-12 md:w-20 rounded-full cursor-pointer opacity-100" />
                </div>
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-[10vh] bg-background">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="text-left mb-16">
            <span className="inline-block px-5 py-2 rounded-full border border-neutral-300 text-sm font-medium mb-8 text-neutral-900">
              Our Values
            </span>
            <h2 className="section-heading">
              What We Stand For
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
                {[
                  { id: "01", title: "Sustainability First", desc: "Every solution we build prioritizes long-term environmental health alongside farm profitability. We believe in farming that feeds both people and the planet.", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop" },
                  { id: "02", title: "Farmer-Centric Design", desc: "We design for the people in the field. Our tools respect their expertise, simplify their workflow, and deliver measurable results they can trust.", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop" },
                  { id: "03", title: "Excellence in Innovation", desc: "Relentless pursuit of better technology, validated by real-world results and scientific rigor. We never compromise on quality.", image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=800&auto=format&fit=crop" },
                ].map((v) => (
                  <CarouselItem key={v.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="relative aspect-3/4 rounded-2xl overflow-hidden group cursor-pointer bg-neutral-900">
                      <img src={v.image} alt={v.title} className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute inset-0 p-8 flex flex-col justify-between">
                        <div className="flex items-start gap-4">
                          <span className="text-5xl font-medium text-white tracking-tighter leading-none">{v.id}</span>
                          <div className="pt-2">
                            <sup className="text-xs text-white/80 block mb-1">No</sup>
                            <h3 className="text-xl font-medium text-white leading-tight max-w-[200px]">{v.title}</h3>
                          </div>
                        </div>
                        <p className="text-white/80 text-sm leading-relaxed max-w-[260px]">{v.desc}</p>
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

      {/* CTA */}
      <section className="relative h-screen min-h-[600px] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1684806855070-d029d6422b06?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-dark via-dark/20 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-[30px] py-[10vh] w-full h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h2 className="section-heading text-white">
              Ready to Transform <br />
              Your Farm?
            </h2>
            <p className="text-lg md:text-xl text-neutral-200 mb-10 max-w-lg leading-relaxed font-medium">
              Join thousands of farmers who are already growing smarter with Farmeso. Let's build a better future together.
            </p>
            <div className="flex gap-4">
              <Button asChild className="rounded-full bg-white text-neutral-900 hover:bg-neutral-200 px-8 py-6 text-base h-auto group border-none">
                <Link to="/contact">
                  Get started today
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

export default AboutPage
