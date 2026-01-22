import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";

const images = [
  { url: "/images/hero_community.jpg", title: "Community Gathering" },
  { url: "/images/project_tailoring.jpg", title: "Tailoring Workshop" },
  { url: "/images/project_education.jpg", title: "Education Program" },
  { url: "/images/project_goats.jpg", title: "Livelihood Support" },
  { url: "/images/project_health.jpg", title: "Health Insurance" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-primary mb-6"
          >
            Our Gallery
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            A glimpse into the daily lives and transformative projects of the communities we serve in Rwanda.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="cursor-pointer"
                >
                  <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 rounded-2xl border-none">
                    <CardContent className="p-0 aspect-[4/3] relative">
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 text-center">
                        <span className="text-white text-xl font-display font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          {image.title}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-[95vw] md:max-w-5xl p-0 overflow-hidden bg-transparent border-none shadow-none">
                <DialogTitle className="sr-only">{image.title}</DialogTitle>
                <div className="relative group">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                    <h3 className="text-2xl font-display font-bold">{image.title}</h3>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </div>
  );
}
