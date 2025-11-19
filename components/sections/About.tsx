"use client";

import { motion } from "framer-motion";
import { MapPin, Globe, Award } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest">Who We Are</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground">
              Bridging Creativity & Strategy
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Editing Desk is a remote creative agency rooted in the spirit of Qatar. 
              We specialize in premium digital production, crafting visuals that resonate 
              with elegance and impact. From Doha to the world, we bring your brand's story to life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: MapPin, title: "Qatar Inspired", desc: "Deeply connected to Doha's modern identity." },
              { icon: Globe, title: "100% Remote", desc: "Serving clients globally with seamless efficiency." },
              { icon: Award, title: "Premium Quality", desc: "Agency-grade editing and design standards." },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center space-y-4 p-6 bg-background rounded-xl shadow-sm border border-border/50 hover:border-primary/50 transition-colors"
              >
                <div className="p-4 bg-primary/10 rounded-full text-primary">
                  <item.icon size={24} />
                </div>
                <h4 className="font-semibold text-foreground">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
