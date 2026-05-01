import { ArrowUpRight, Send } from "lucide-react";

import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { portfolio } from "@/src/data/portfolio";

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="If you need a full-stack developer who can own real product work, let’s talk."
            description="I am available for full-time roles, freelance product work, and remote collaborations."
          />
          <div className="mt-8 grid gap-4">
            {portfolio.contactMethods.map((method) => {
              const Icon = method.icon;

              return (
                <a
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={method.href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-white/[0.04] px-5 py-4 text-slate-200 transition hover:border-cyan-300/30 hover:bg-white/[0.06]"
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/70">
                      <Icon className="h-4 w-4 text-cyan-200" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.28em] text-slate-500">
                        {method.label}
                      </span>
                      <span className="mt-1 block text-sm">{method.value}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500" />
                </a>
              );
            })}
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:p-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-300/15 bg-amber-300/10 text-amber-200">
              <Send className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-2xl text-white">Send a message</h3>
              <p className="text-sm text-slate-400">
                Frontend form UI is ready for email service integration.
              </p>
            </div>
          </div>
          <form className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Subject</span>
              <input
                type="text"
                name="subject"
                placeholder="Project, role, or collaboration"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Message</span>
              <textarea
                name="message"
                rows={6}
                placeholder="Tell me about the role, product, or scope."
                className="w-full rounded-[1.5rem] border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40"
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-md text-xs leading-6 text-slate-500">
                TODO: connect this form to Resend, EmailJS, or a backend contact
                endpoint before using it for production email delivery.
              </p>
              <button
                type="submit"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-amber-300 px-6 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Send Inquiry
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
