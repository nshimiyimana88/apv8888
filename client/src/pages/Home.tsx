import { useStats, useProjects } from "@/hooks/use-resources";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Users, School, Sprout } from "lucide-react";
import { Link } from "wouter";
import ProjectCard from "@/components/ProjectCard";
import CountUp from "react-countup";

export default function Home() {
  const { data: stats } = useStats();
  const { data: projects } = useProjects();

  // Helper to get icon component dynamically
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Users": return <Users className="w-8 h-8" />;
      case "School": return <School className="w-8 h-8" />;
      case "Sprout": return <Sprout className="w-8 h-8" />;
      default: return <Heart className="w-8 h-8" />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero_community.jpg" 
            alt="Rwandan Community Gathering" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/90 text-white text-sm font-semibold mb-6 tracking-wide shadow-lg">
              Established in 2007
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6 drop-shadow-2xl">
              Empowering <span className="text-accent italic drop-shadow-none">Vulnerable</span> Communities in Rwanda
            </h1>
            <p className="text-lg md:text-xl text-white mb-8 leading-relaxed max-w-xl font-medium drop-shadow-lg">
              We are dedicated to promoting education, women's rights, and economic self-reliance for orphans, teen mothers, and families in need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/projects">
                <button className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-primary/25 hover:-translate-y-1">
                  Our Projects
                </button>
              </Link>
              <Link href="/contact">
                <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full font-bold text-lg transition-all hover:-translate-y-1">
                  Get Involved
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Our Impact in Numbers</h2>
            <p className="text-white/70 max-w-2xl mx-auto">Real change happens when we work together. Here is the impact we've achieved with our partners and community.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats?.map((stat, index) => (
              <motion.div 
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-secondary rounded-full flex items-center justify-center text-white shadow-lg">
                  {getIcon(stat.icon)}
                </div>
                <div className="font-display text-4xl font-bold mb-2 text-accent">
                  <CountUp end={parseInt(stat.value)} duration={2.5} suffix={stat.value.replace(/\d/g, '')} />
                </div>
                <p className="text-sm font-medium uppercase tracking-widest text-white/80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding bg-background">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full z-0" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary/10 rounded-full z-0" />
            <img 
              src="/images/project_tailoring.jpg" 
              alt="Women working together" 
              className="relative z-10 rounded-2xl shadow-2xl w-full h-auto object-cover aspect-[4/3]"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">About APV</span>
            <h2 className="font-display text-4xl font-bold mt-2 mb-6 text-foreground">A Legacy of Hope & Resilience</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Founded in 2007 by seven dedicated women, the Association for Promotion of Vulnerable (APV) has grown into a pillar of support for the Kimironko sector.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              We envision a society where human rights are respected, and every individual—regardless of their background—has the tools to build a sustainable future.
            </p>
            <Link href="/about">
              <button className="flex items-center text-primary font-bold text-lg hover:text-secondary transition-colors group">
                Read our full story 
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="section-padding bg-muted/30">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-bold tracking-wider uppercase text-sm">Our Work</span>
          <h2 className="font-display text-4xl font-bold mt-2 mb-6">Initiatives That Change Lives</h2>
          <p className="text-muted-foreground">From education to economic empowerment, our projects address the holistic needs of our community.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects?.slice(0, 3).map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12 mb-20">
          <Link href="/projects">
            <button className="px-8 py-3 bg-white border border-border hover:bg-muted text-foreground font-semibold rounded-full shadow-sm hover:shadow transition-all">
              View All Projects
            </button>
          </Link>
        </div>

        {/* Partners Section */}
        <div className="mt-24 pt-24 border-t border-border/50">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold mb-4">Our Partners</h2>
            <p className="text-muted-foreground">We are grateful for the support of our incredible partners who help make our mission possible.</p>
          </div>
          <div className="flex justify-center px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl w-full"
            >
              <img 
                src="/partners/partners_row.jpg" 
                alt="Our Partners: Bank of Kigali, ICCO Cooperation, Crossroad International Church, MSA" 
                className="w-full h-auto grayscale-0 brightness-110 contrast-110 transition-all duration-700" 
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/project_education.jpg')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-8">Join Us in Making a Difference</h2>
          <p className="text-white/90 text-xl max-w-2xl mx-auto mb-10">
            Whether through donation, partnership, or volunteering, your contribution directly impacts lives in Rwanda.
          </p>
          <Link href="/contact">
            <button className="px-10 py-4 bg-white text-secondary font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Contact Us Today
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
