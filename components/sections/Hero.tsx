"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-secondary to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Editing Desk <span className="text-primary">—</span> <br />
              Qatar’s Remote <br />
              Creative Agency
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
              Premium Video Editing, Graphic Design & Brand Launch Services.
              Elevating your digital presence with a touch of Doha’s elegance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="#work">View Work</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                <Link href="#contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>

          {/* Visual Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20"
          >
            {/* Placeholder for Qatar-inspired visual/abstract art */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-secondary/80 flex items-center justify-center">
              <div className="text-white text-center p-8">
                <div className="w-32 h-32 mx-auto mb-6 border-4 border-white/30 rounded-full flex items-center justify-center">
                   {/* Abstract Icon or Logo Placeholder */}
                   <span className="text-4xl font-bold">ED</span>
                </div>
                <p className="text-white/80 font-light tracking-widest uppercase">Est. Doha</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
