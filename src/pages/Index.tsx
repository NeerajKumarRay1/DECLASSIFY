import { useState } from "react";
import LandingPage from "@/components/declassify/LandingPage";
import Dashboard from "@/components/declassify/Dashboard";
import { FloatingChatBot } from "@/components/declassify/FloatingChatBot";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { ThemeProvider } from "next-themes";

const Index = () => {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <div className="relative">
        <div className="fixed top-4 right-4 z-50">
          <ThemeToggle />
        </div>
        
        {showDashboard ? (
          <Dashboard onBack={() => setShowDashboard(false)} />
        ) : (
          <LandingPage onAnalyze={() => setShowDashboard(true)} />
        )}
        
        <FloatingChatBot />
      </div>
    </ThemeProvider>
  );
};

export default Index;
