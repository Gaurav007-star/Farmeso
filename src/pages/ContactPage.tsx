import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "../components/FadeIn";
import { showToast } from "../lib/toast";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const ContactPage = () => {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("contact_email");
    if (saved) {
      setEmail(saved);
      localStorage.removeItem("contact_email");
    }
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden flex items-center">
        <img
          src="https://plus.unsplash.com/premium_photo-1682092112837-3dcf3e85ea6c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-transparent via-black/40 to-black/90" />
        <div className="relative max-w-7xl mx-auto px-[30px] w-full pt-32 pb-[10vh]">
          <div className="max-w-4xl space-y-6">
            <span className="hidden md:inline-block px-5 py-2 rounded-full border border-white/30 text-white/80 text-sm font-medium backdrop-blur-sm">
              Get in Touch
            </span>
            <h1 className="text-6xl md:text-8xl font-medium text-white leading-[0.9] tracking-tight">
              Let's Start a <br />
              <span className="text-[rgb(var(--color-brand-yellow))]">
                Conversation
              </span>
            </h1>
            <p className="text-xl text-gray-200 max-w-xl font-light leading-relaxed">
              Have a question about our platform, pricing, or partnership
              opportunities? Our team is ready to help.
            </p>
            <div className="flex items-center gap-6 pt-8">
              <Button asChild className="h-12 pl-6 pr-1.5 rounded-full bg-white text-black hover:bg-neutral-200 text-base border-none">
                <Link to="#contact-form">
                  Send a message
                  <span className="ml-3 bg-black text-white rounded-full w-9 h-9 flex items-center justify-center">
                    <ArrowUpRight className="h-4 w-4 rotate-90" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Swiss-inspired Contact Section */}
      <section
        id="contact-form"
        className="py-[16vh] relative overflow-hidden"
        style={{ backgroundColor: "#f7f7f7" }}
      >
        <div className="max-w-7xl mx-auto px-[30px] relative bg-[#f2f2f2] rounded-[32px]">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center min-h-[600px] ">
            {/* Left Column */}
            <FadeIn direction="left" className="lg:col-span-5">
              <span className="inline-block px-5 py-2 rounded-full border border-neutral-300 text-sm font-medium mb-8 text-neutral-900">
                Become Our Partner
              </span>
              <h2 className="text-4xl sm:text-5xl xl:text-6xl font-medium text-neutral-900 leading-[1.08] tracking-tight mb-6">
                We are always ready to help you and answer your questions
              </h2>
              <p className="text-base text-neutral-400 leading-relaxed max-w-md mb-14">
                Our team of experts is here to assist you with any inquiries
                about our platform, partnerships, or anything you'd like to
                know.
              </p>
              <div className="grid grid-cols-2 gap-x-10 gap-y-9">
                <div>
                  <p className="text-sm font-semibold text-neutral-900 mb-1.5">
                    Call Center
                  </p>
                  <p className="text-sm text-neutral-400">+1 (555) 123-4567</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900 mb-1.5">
                    Our Location
                  </p>
                  <p className="text-sm text-neutral-400">
                    San Francisco, CA 94105
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900 mb-1.5">
                    Email
                  </p>
                  <p className="text-sm text-neutral-400">hello@farmeso.com</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900 mb-3">
                    Social Network
                  </p>
                  <div className="flex items-center gap-3.5">
                    <a
                      href="#"
                      className="text-neutral-400 hover:text-neutral-900 transition-colors"
                      aria-label="Facebook"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="text-neutral-400 hover:text-neutral-900 transition-colors"
                      aria-label="X / Twitter"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                        <path d="M4 20l6.768 -6.768m2.46 -2.46L20 4" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="text-neutral-400 hover:text-neutral-900 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect
                          x="2"
                          y="2"
                          width="20"
                          height="20"
                          rx="2"
                          ry="2"
                        />
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <path d="M2 9h4v12H2z" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="text-neutral-400 hover:text-neutral-900 transition-colors"
                      aria-label="YouTube"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Right Column */}
            <FadeIn
              direction="right"
              className="lg:col-span-7 flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-[580px] rounded-[32px] p-9 sm:p-10 lg:p-12 bg-brand-orange">
                <h3 className="text-2xl font-semibold text-neutral-900 tracking-tight mb-2">
                  Get in Touch
                </h3>
                <p className="text-sm text-neutral-700 mb-9 leading-relaxed">
                  We'll get back to you within 24 hours
                </p>
                <form
                  className="space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const id = showToast.loading("Sending message...");
                    setTimeout(() => {
                      showToast.dismiss(id);
                      showToast.success(
                        "Message sent successfully! We'll get back to you within 24 hours.",
                      );
                      localStorage.removeItem("contact_email");
                      setFullname("");
                      setEmail("");
                      setSubject("");
                      setMessage("");
                    }, 1500);
                  }}
                >
                  <div>
                    <label
                      htmlFor="fullname"
                      className="block text-xs font-bold text-neutral-600 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="fullname"
                      type="text"
                      placeholder="John Doe"
                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-neutral-800 py-3 px-0 text-sm text-neutral-900 placeholder:text-neutral-800 focus:outline-none focus:border-amber-700 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold text-neutral-600 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-neutral-800 py-3 px-0 text-sm text-neutral-900 placeholder:text-neutral-800 focus:outline-none focus:border-amber-700 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-bold text-neutral-600 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="How can we help?"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-neutral-800 py-3 px-0 text-sm text-neutral-900 placeholder:text-neutral-800 focus:outline-none focus:border-amber-700 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold text-neutral-600 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      placeholder="Tell us about your project..."
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-neutral-800 py-3 px-0 text-sm text-neutral-900 placeholder:text-neutral-800 focus:outline-none focus:border-amber-700 transition-colors resize-none"
                      required
                    />
                  </div>
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 transition-colors border-none cursor-pointer"
                    >
                      Send a message
                      <ArrowUpRight className="ml-2.5 h-4 w-4" />
                    </button>
                  </div>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-[10vh] bg-background">
        <div className="max-w-7xl mx-auto px-[30px]">
          <div className="text-left mb-12">
            <span className="inline-block px-5 py-2 rounded-full border border-neutral-300 text-sm font-medium mb-6 text-neutral-900">
              Visit Us
            </span>
            <h2 className="section-heading">Find Us on the Map</h2>
          </div>
          <div className="w-full h-[400px] lg:h-[500px] rounded-3xl overflow-hidden relative shadow-sm">
            <div className="absolute inset-0 rounded-3xl overflow-hidden z-10 pointer-events-none" />
            <iframe
              src="https://www.google.com/maps?q=San+Francisco,CA+94105&z=12&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: "1.5rem" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative h-screen min-h-[600px] w-full flex items-center overflow-hidden -mt-[2rem] rounded-t-[2rem]">
        <div className="absolute inset-0 rounded-t-[2rem]">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2070&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover rounded-t-[2rem]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-dark via-dark/20 to-transparent rounded-t-[2rem]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-[30px] py-[10vh] w-full h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h2 className="section-heading text-white">
              Ready to Transform <br />
              Your Farm?
            </h2>
            <p className="text-lg md:text-xl text-neutral-200 mb-10 max-w-lg leading-relaxed font-medium">
              Join thousands of farmers who are already growing smarter with
              Farmeso. Let's build a better future together.
            </p>
            <div className="flex gap-4">
              <Button asChild className="rounded-full bg-white text-neutral-900 hover:bg-neutral-200 px-6 py-4 text-sm h-auto group border-none">
                <Link to="#contact-form">
                  Get started today
                  <div className="ml-2 bg-neutral-900 rounded-full p-0.5 group-hover:bg-neutral-800 transition-colors">
                    <ArrowUpRight className="h-2.5 w-2.5 text-white" />
                  </div>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
