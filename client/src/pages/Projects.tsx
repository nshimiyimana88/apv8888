import { useProjects } from "@/hooks/use-resources";
import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { Loader2 } from "lucide-react";

export default function Projects() {
  const { data: projects, isLoading } = useProjects();

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      {/* Cinematic Header */}
      <div className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/project_goats.jpg" 
            alt="Impact projects in Rwanda" 
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-[#faf9f6]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-block px-6 py-2 bg-accent/20 backdrop-blur-xl border border-accent/30 text-accent text-xs font-black uppercase tracking-[0.3em] rounded-full mb-8 shadow-2xl">
              Our Mission in Action
            </span>
            <h1 className="font-display text-6xl md:text-8xl font-black mb-8 text-white tracking-tighter leading-none drop-shadow-2xl">
              Reshaping <br className="hidden md:block" /> <span className="italic font-serif text-accent">Futures</span>
            </h1>
            <p className="text-xl md:text-2xl text-white max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-2xl bg-black/10 backdrop-blur-sm p-4 rounded-2xl border border-white/5">
              Through strategic initiatives and community-led solutions, we're building a foundation for lasting change in Rwanda.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Modern Staggered Grid */}
      <div className="container mx-auto px-4 pb-32 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16">
          {projects?.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: (index % 3) * 0.15,
                ease: [0.21, 0.45, 0.32, 0.9]
              }}
              className={index % 2 === 1 ? "md:mt-12" : ""}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
