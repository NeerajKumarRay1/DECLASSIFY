import { Button } from "@/components/ui/button";
import { Shield, Zap, Eye, Lock, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { TypingEffect } from "./TypingEffect";
import { AnimatedBackground } from "./AnimatedBackground";
import { useNavigate } from "react-router-dom";

interface LandingPageProps {
  onAnalyze: () => void;
}

const LandingPage = ({ onAnalyze }: LandingPageProps) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Auth Button - Top Left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed top-6 left-6 z-50"
      >
        <Button
          onClick={() => navigate("/auth")}
          variant="outline"
          size="lg"
          className="border-2 hover:bg-primary/5 hover:border-primary transition-all duration-300 backdrop-blur-sm bg-background/80 shadow-lg"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Sign Up / Login
        </Button>
      </motion.div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <AnimatedBackground />
        
        <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Redesigned Logo */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mb-8"
            >
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center justify-center p-6 rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 backdrop-blur-sm border-2 border-primary/20 shadow-2xl"
              >
                <Shield className="w-16 h-16 md:w-20 md:h-20 text-primary" strokeWidth={1.5} />
              </motion.div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent font-poppins tracking-tight"
            >
              DECLASSIFY
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="h-20 mb-8"
            >
              <TypingEffect 
                text="Uncover the Truth with AI"
                className="text-2xl md:text-4xl text-foreground/60 font-poppins font-light"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-lg md:text-xl text-foreground/70 mb-12 leading-relaxed max-w-2xl mx-auto"
            >
              Advanced AI verification across 7 layers. Detect misinformation, 
              deepfakes, and manipulated content with unprecedented accuracy.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={onAnalyze}
                  size="lg"
                  className="text-lg px-10 py-7 bg-primary hover:bg-primary/90 shadow-xl hover:shadow-2xl transition-all duration-300 font-poppins rounded-full"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Start Analyzing
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-4 font-poppins text-foreground"
          >
            7 Layers of Verification
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center text-foreground/60 mb-16 text-lg"
          >
            Comprehensive AI-powered analysis for maximum accuracy
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Source Credibility", desc: "Verify source authenticity", color: "from-primary/20 to-primary/5" },
              { icon: CheckCircle2, title: "Fact Checking", desc: "Cross-reference with databases", color: "from-secondary/20 to-secondary/5" },
              { icon: Eye, title: "Media Analysis", desc: "Detect manipulated media", color: "from-accent/20 to-accent/5" },
              { icon: Lock, title: "Deepfake Detection", desc: "AI-powered authenticity", color: "from-primary/20 to-primary/5" },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className={`relative rounded-3xl p-8 bg-gradient-to-br ${feature.color} backdrop-blur-sm border border-foreground/10 hover:border-primary/30 transition-all duration-500 group overflow-hidden`}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <feature.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 font-poppins text-foreground">{feature.title}</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-border/50 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-foreground/60">
          <p>Powered by Ethical AI • Committed to Digital Truth</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
