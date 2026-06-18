// @ts-nocheck
"use client";

import { motion } from "framer-motion";
import {
  Building2, HardHat, Ruler, Truck, Shield, Wrench,
  MapPin, Phone, Mail,
  ArrowRight, ChevronDown,
} from "lucide-react";

// Social icons (lucide-react removed brand icons)
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const fadeUp = {
  initial: { opacity: 0, y: 30 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-50px" } as const,
  transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
};

const stagger = {
  initial: {} as const,
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true } as const,
};

export default function Home() {
  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════════
          NAVBAR
      ═══════════════════════════════════════════════════════════════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#d4a853] rounded-sm flex items-center justify-center">
              <span className="text-black font-black text-sm">B</span>
            </div>
            <span className="font-bold text-white tracking-tight">BARRO</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#nosotros" className="text-[#737373] hover:text-white transition-colors">Nosotros</a>
            <a href="#servicios" className="text-[#737373] hover:text-white transition-colors">Servicios</a>
            <a href="#proyectos" className="text-[#737373] hover:text-white transition-colors">Proyectos</a>
            <a href="#contacto" className="text-[#737373] hover:text-white transition-colors">Contacto</a>
          </div>
          <a
            href="#contacto"
            className="hidden md:flex items-center gap-2 bg-[#d4a853] text-black text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#b8922e] transition-colors"
          >
            Contactanos
          </a>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        {/* Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#d4a853]/5 rounded-full blur-[150px]" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div {...fadeUp}>
            <p className="text-[#d4a853] text-sm font-semibold tracking-[0.3em] uppercase mb-6">
              Ingeniería & Construcción
            </p>
          </motion.div>
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-white">BARRO</span>
            <br />
            <span className="text-[#737373]">Ingeniería y</span>
            <br />
            <span className="text-[#737373]">Construcciones</span>
          </motion.h1>
          <motion.p
            className="text-[#737373] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Desarrollo integral de proyectos de ingeniería, infraestructura y obras civiles
            con foco en calidad, compromiso y ejecución eficiente.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <a
              href="#proyectos"
              className="flex items-center gap-2 bg-[#d4a853] text-black font-bold px-8 py-4 rounded-xl hover:bg-[#b8922e] transition-all hover:scale-[1.02]"
            >
              Ver obras realizadas
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contacto"
              className="flex items-center gap-2 border border-[#262626] text-white font-medium px-8 py-4 rounded-xl hover:border-[#d4a853]/50 hover:bg-white/5 transition-all"
            >
              Contactanos
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-[#737373]" />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          ABOUT
      ═══════════════════════════════════════════════════════════════════ */}
      <section id="nosotros" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-[#d4a853] text-sm font-semibold tracking-[0.2em] uppercase mb-4">Sobre Nosotros</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Trayectoria profesional
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              {...fadeUp}
              className="bg-[#141414] border border-[#262626] rounded-2xl p-8 hover:border-[#d4a853]/30 transition-colors"
            >
              <div className="w-12 h-12 bg-[#d4a853]/10 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-[#d4a853]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Misión</h3>
              <p className="text-[#737373] leading-relaxed">
                Brindar soluciones integrales en ingeniería y construcción, desarrollando obras civiles,
                industriales y de infraestructura con altos estándares de calidad, seguridad y compromiso
                con nuestros clientes y el medio ambiente.
              </p>
            </motion.div>

            <motion.div
              {...fadeUp}
              className="bg-[#141414] border border-[#262626] rounded-2xl p-8 hover:border-[#d4a853]/30 transition-colors"
            >
              <div className="w-12 h-12 bg-[#d4a853]/10 rounded-xl flex items-center justify-center mb-6">
                <Building2 className="w-6 h-6 text-[#d4a853]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Visión</h3>
              <p className="text-[#737373] leading-relaxed">
                Ser una empresa referente en ingeniería y construcción, reconocida por la excelencia
                en cada proyecto, la innovación en nuestros procesos y el desarrollo sostenible de
                las comunidades donde operamos.
              </p>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div {...stagger} className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { number: "20+", label: "Proyectos completados" },
              { number: "8", label: "Años de experiencia" },
              { number: "100%", label: "Obras entregadas" },
              { number: "15+", label: "Clientes activos" },
            ].map((stat, i) => (
              <motion.div key={i} {...fadeUp} className="text-center">
                <p className="text-3xl md:text-4xl font-black text-[#d4a853]">{stat.number}</p>
                <p className="text-sm text-[#737373] mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SERVICES
      ═══════════════════════════════════════════════════════════════════ */}
      <section id="servicios" className="py-32 px-6 bg-[#0f0f0f]">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-[#d4a853] text-sm font-semibold tracking-[0.2em] uppercase mb-4">Servicios</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Ingeniería Civil
            </h2>
            <p className="text-[#737373] text-lg mt-4 max-w-xl mx-auto">
              Soluciones constructivas de principio a fin
            </p>
          </motion.div>

          <motion.div {...stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Building2, title: "Obras Civiles", desc: "Construcción de edificios, viviendas y estructuras comerciales con los más altos estándares." },
              { icon: HardHat, title: "Dirección de Obra", desc: "Supervisión técnica y administrativa de proyectos desde el inicio hasta la entrega final." },
              { icon: Ruler, title: "Diseño Estructural", desc: "Cálculo y diseño de estructuras de hormigón armado, acero y mampostería." },
              { icon: Truck, title: "Infraestructura", desc: "Desarrollo de obras viales, hidráulicas y de saneamiento para el sector público y privado." },
              { icon: Wrench, title: "Mantenimiento", desc: "Servicios de reparación, refacción y mantenimiento preventivo de edificaciones." },
              { icon: Shield, title: "Consultoría", desc: "Asesoramiento técnico en factibilidad, presupuesto y planificación de proyectos." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                className="group bg-[#141414] border border-[#262626] rounded-2xl p-6 hover:border-[#d4a853]/40 hover:bg-[#1a1a1a] transition-all duration-300"
              >
                <div className="w-11 h-11 bg-[#d4a853]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#d4a853]/20 transition-colors">
                  <Icon className="w-5 h-5 text-[#d4a853]" />
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-[#737373] text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          PROJECTS
      ═══════════════════════════════════════════════════════════════════ */}
      <section id="proyectos" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-[#d4a853] text-sm font-semibold tracking-[0.2em] uppercase mb-4">Portfolio</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Proyectos seleccionados
            </h2>
          </motion.div>

          <motion.div {...stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "Complejo Residencial Norte", category: "Obra Civil", year: "2025", value: "$8.500.000" },
              { title: "Planta Industrial Logística", category: "Infraestructura", year: "2024", value: "$12.000.000" },
              { title: "Centro Comercial Plaza", category: "Obra Civil", year: "2024", value: "$6.200.000" },
              { title: "Puente Vehicular RN40", category: "Infraestructura", year: "2023", value: "$15.000.000" },
              { title: "Edificio Corporativo Tech", category: "Obra Civil", year: "2023", value: "$9.800.000" },
              { title: "Red Cloacal Zona Sur", category: "Saneamiento", year: "2022", value: "$7.500.000" },
            ].map((project, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                className="group relative bg-[#141414] border border-[#262626] rounded-2xl overflow-hidden hover:border-[#d4a853]/40 transition-all duration-300"
              >
                {/* Image placeholder */}
                <div className="h-48 bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] flex items-center justify-center">
                  <Building2 className="w-12 h-12 text-[#262626] group-hover:text-[#d4a853]/30 transition-colors" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-semibold text-[#d4a853] bg-[#d4a853]/10 px-2.5 py-1 rounded-md uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="text-[10px] text-[#737373]">{project.year}</span>
                  </div>
                  <h3 className="font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-sm text-[#737373]">Inversión: {project.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          CTA
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-32 px-6 bg-[#0f0f0f]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
              ¿Tenés un proyecto<br />
              <span className="text-[#d4a853]">en mente?</span>
            </h2>
            <p className="text-[#737373] text-lg mb-10 max-w-lg mx-auto">
              Contactanos y trabajemos juntos para hacer realidad tu próxima obra.
            </p>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 bg-[#d4a853] text-black font-bold px-10 py-4 rounded-xl hover:bg-[#b8922e] transition-all hover:scale-[1.02]"
            >
              Contactanos
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════════════════════ */}
      <footer id="contacto" className="py-16 px-6 border-t border-[#262626]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#d4a853] rounded-sm flex items-center justify-center">
                  <span className="text-black font-black text-sm">B</span>
                </div>
                <span className="font-bold text-white tracking-tight">BARRO</span>
              </div>
              <p className="text-[#737373] text-sm leading-relaxed">
                Ingeniería y Construcciones SRL. Soluciones integrales para tu proyecto.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-white mb-4">Contacto</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-[#737373]">
                  <MapPin className="w-4 h-4 text-[#d4a853]" />
                  <span>San Juan, Argentina</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#737373]">
                  <Phone className="w-4 h-4 text-[#d4a853]" />
                  <span>+54 264 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#737373]">
                  <Mail className="w-4 h-4 text-[#d4a853]" />
                  <span>contacto@barrosrl.com</span>
                </div>
              </div>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-bold text-white mb-4">Seguinos</h4>
              <div className="flex gap-3">
                {[InstagramIcon, FacebookIcon, LinkedinIcon].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 bg-[#141414] border border-[#262626] rounded-xl flex items-center justify-center text-[#737373] hover:border-[#d4a853]/50 hover:bg-[#d4a853]/10 hover:text-[#d4a853] transition-all"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[#262626] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#737373]">
              © 2026 BARRO Ingeniería y Construcciones SRL. Todos los derechos reservados.
            </p>
            <p className="text-xs text-[#737373]">
              Diseñado con excelencia
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
