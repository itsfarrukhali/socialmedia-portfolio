"use client";

import { motion } from "framer-motion";
import { Video, Film, Clapperboard, PenTool, Tag, Rocket } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    title: "Video Editing",
    desc: "High-end cuts, color grading, and sound design for social media.",
    icon: Video,
  },
  {
    title: "Commercial Editing",
    desc: "Polished, broadcast-ready editing for ads and corporate films.",
    icon: Film,
  },
  {
    title: "Production Editing",
    desc: "Full-scale post-production for long-form content and series.",
    icon: Clapperboard,
  },
  {
    title: "Graphic Design",
    desc: "Thumbnails, social assets, and visual identity design.",
    icon: PenTool,
  },
  {
    title: "Brand Creation",
    desc: "Logo design, brand guidelines, and visual strategy.",
    icon: Tag,
  },
  {
    title: "Brand Launch Services",
    desc: "Comprehensive launch strategies and content packages.",
    icon: Rocket,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">Premium Services</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We deliver agency-grade quality across all aspects of digital production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-border/50 hover:border-secondary/50 hover:shadow-lg transition-all duration-300 group bg-card">
                <CardHeader>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                    <service.icon size={24} />
                  </div>
                  <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground text-base">
                    {service.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
