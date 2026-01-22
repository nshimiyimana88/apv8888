import { Project } from "@shared/schema";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Dialog>
      <motion.div
        whileHover={{ y: -12 }}
        className="group relative bg-white/5 dark:bg-black/20 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-accent/30 transition-all duration-500 flex flex-col h-full shadow-2xl hover:shadow-accent/10"
      >
        <div className="relative overflow-hidden aspect-[16/10]">
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 opacity-70 group-hover:opacity-50 transition-opacity duration-500" />
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute bottom-6 left-8 z-20">
            <span className="px-5 py-2 bg-accent/90 backdrop-blur-xl text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-2xl border border-white/20">
              {project.category}
            </span>
          </div>
        </div>
        
        <div className="p-10 flex flex-col flex-grow relative">
          <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center backdrop-blur-md border border-accent/30 shadow-2xl">
              <ArrowRight className="w-7 h-7 text-accent" />
            </div>
          </div>
          
          <h3 className="font-display text-3xl font-black text-foreground mb-4 leading-[1.1] group-hover:text-accent transition-colors tracking-tight">
            {project.title}
          </h3>
          <p className="text-muted-foreground/90 text-base leading-relaxed mb-10 flex-grow line-clamp-3 font-medium">
            {project.description}
          </p>
          
          <div className="mt-auto">
            <DialogTrigger asChild>
              <button className="group/btn flex items-center gap-2 text-sm font-black uppercase tracking-[0.2em] text-foreground hover:text-accent transition-colors">
                Explore Impact 
                <div className="w-8 h-px bg-foreground/20 group-hover/btn:bg-accent/50 group-hover/btn:w-12 transition-all duration-300" />
              </button>
            </DialogTrigger>
          </div>
        </div>
      </motion.div>

      <DialogContent className="max-w-5xl p-0 bg-background/95 backdrop-blur-2xl border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 h-full max-h-[90vh]">
          <div className="relative h-full min-h-[400px]">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 z-20">
              <span className="px-6 py-2 bg-accent text-white text-xs font-black uppercase tracking-widest rounded-full shadow-2xl">
                {project.category}
              </span>
            </div>
          </div>
          
          <div className="p-8 md:p-12 overflow-y-auto flex flex-col">
            <DialogHeader className="mb-8">
              <DialogTitle className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 text-left leading-tight tracking-tight">
                {project.title}
              </DialogTitle>
              <div className="w-20 h-1.5 bg-accent rounded-full mb-8" />
            </DialogHeader>
            <DialogDescription className="text-lg text-foreground/80 leading-relaxed whitespace-pre-wrap text-left font-medium italic mb-12">
              {project.description}
            </DialogDescription>
            
            <div className="mt-auto">
              <Link href="/contact">
                <button className="w-full py-5 bg-primary text-white rounded-3xl font-black uppercase tracking-[0.15em] hover:bg-primary/90 transition-all shadow-xl hover:shadow-primary/20">
                  Support This Mission
                </button>
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
