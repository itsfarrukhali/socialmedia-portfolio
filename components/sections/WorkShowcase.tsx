"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

// Placeholder data - replace with actual video links/thumbnails
const projects = [
  { id: 1, title: "Luxury Real Estate", category: "Commercial", image: "bg-neutral-800" },
  { id: 2, title: "Fashion Campaign", category: "Brand Launch", image: "bg-neutral-700" },
  { id: 3, title: "Tech Review", category: "YouTube", image: "bg-neutral-600" },
  { id: 4, title: "Travel Vlog", category: "Social Media", image: "bg-neutral-500" },
  { id: 5, title: "Corporate Event", category: "Production", image: "bg-neutral-400" },
  { id: 6, title: "Product Teaser", category: "Commercial", image: "bg-neutral-300" },
];

const WorkShowcase = () => {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="work" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest">Portfolio</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">Selected Works</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-video rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all"
              onClick={() => setSelectedProject(project)}
            >
              {/* Placeholder Image */}
              <div className={`w-full h-full ${project.image} transition-transform duration-500 group-hover:scale-105`} />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
                  <Play size={24} fill="currentColor" className="ml-1" />
                </div>
                <h4 className="font-bold text-lg">{project.title}</h4>
                <p className="text-sm text-white/80">{project.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Modal */}
        <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
          <DialogContent className="max-w-4xl bg-black border-none p-0 overflow-hidden aspect-video">
             {/* Close button is handled by DialogContent usually, but we can add custom if needed. 
                 ShadCN DialogContent includes a close button. 
             */}
             <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-white">
               {selectedProject ? (
                 <div className="text-center">
                   <p className="text-xl font-semibold mb-2">Playing: {selectedProject.title}</p>
                   <p className="text-sm text-gray-400">Video Embed Placeholder</p>
                 </div>
               ) : null}
             </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default WorkShowcase;
