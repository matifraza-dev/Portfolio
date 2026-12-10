import { motion } from "framer-motion";

const DETAILS = [
  { label: "Location", value: "Wah Cantt, Rawalpindi, Pakistan (UTC+5)" },
  { label: "Availability", value: "Full-time remote, contract, freelance" },
  { label: "Email", value: "matifraza512@gmail.com" },
  { label: "Phone", value: "+92 341 7905918" },
];

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-line">
      <div className="container-page grid md:grid-cols-5 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="md:col-span-3"
        >
          <div className="font-mono text-sm text-amber mb-3">01 / about</div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-6">
            You get the developer and the project manager in one person.
          </h2>
          <p className="text-muted leading-relaxed mb-4">
            Most teams hire one person to build the software and another to keep
            the project on track. At SoftTechHolic I did both on the same team:
            I ran the sprints, turned client requests into clear tasks, and then
            wrote a lot of the Django and JavaScript code myself.
          </p>
          <p className="text-muted leading-relaxed mb-4">
            Working with me looks like this. Before I build anything, I make
            sure we agree on what "done" means. While I work, you get short,
            honest updates, including when something is harder than expected.
            When I hand it over, it's live, it works, and it's documented so the
            next developer isn't lost.
          </p>
          <p className="text-muted leading-relaxed">
            The projects I enjoy most are the ones with real users and messy
            data, like dashboards, attendance systems and internal tools. I'm
            also studying for a BS in Computer Science at Virtual University of
            Pakistan, alongside client work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="md:col-span-2 border border-line rounded-lg p-6 h-fit font-mono text-sm"
        >
          {DETAILS.map((d, i) => (
            <div key={d.label} className={`flex flex-col gap-1 ${i > 0 ? "mt-4 pt-4 border-t border-line" : ""}`}>
              <span className="text-muted text-xs">{d.label}</span>
              <span className="text-fg">{d.value}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}