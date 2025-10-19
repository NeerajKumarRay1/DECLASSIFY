import { Shield, CheckCircle2, AlertTriangle, Heart, Brain, Image as ImageIcon, Eye, Award, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

interface VerificationResultsProps {
  results: {
    overallScore: number;
    sourceCredibility: number;
    factualAccuracy: number;
    languageType: string;
    emotionalBias: number;
    logicalCoherence: number;
    mediaAuthenticity: number;
    deepfakeRisk: number;
  };
}

const VerificationResults = ({ results }: VerificationResultsProps) => {
  // Trigger confetti for high scores
  if (results.overallScore >= 80) {
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 300);
  }

  const getVerdict = (score: number) => {
    if (score >= 80) return { text: "Likely Real", color: "text-trust-real", glow: "glow-green", icon: <CheckCircle2 className="w-6 h-6" /> };
    if (score >= 60) return { text: "Uncertain", color: "text-trust-uncertain", glow: "glow-yellow", icon: <AlertTriangle className="w-6 h-6" /> };
    return { text: "Likely Fake", color: "text-trust-fake", glow: "glow-red", icon: <AlertTriangle className="w-6 h-6" /> };
  };

  const verdict = getVerdict(results.overallScore);

  return (
    <div className="space-y-4">
      {/* Verdict Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className={`glass-card rounded-xl p-8 text-center ${verdict.glow}`}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${verdict.color} bg-background/50 mb-4`}>
            {verdict.icon}
          </div>
        </motion.div>
        <h2 className={`text-3xl font-bold ${verdict.color} mb-2`}>
          {verdict.text}
        </h2>
        <p className="text-muted-foreground">
          {results.overallScore >= 80 && "High confidence - Content appears reliable"}
          {results.overallScore >= 60 && results.overallScore < 80 && "Moderate confidence - Exercise caution"}
          {results.overallScore < 60 && "Low confidence - Verify with additional sources"}
        </p>
      </motion.div>

      {/* Overall Confidence Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-xl p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center">
            <Award className="w-5 h-5 text-primary mr-2" />
            Overall Confidence
          </h3>
          <Badge variant="outline" className={`text-lg px-4 py-1 ${verdict.color} border-current`}>
            {results.overallScore}%
          </Badge>
        </div>
        <Progress value={results.overallScore} className="h-3" />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>Fake</span>
          <span>Uncertain</span>
          <span>Real</span>
        </div>
      </motion.div>

      {/* Verification Modules */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="grid gap-3"
      >
        <ModuleCard
          icon={<CheckCircle2 className="w-5 h-5" />}
          title="Source Credibility"
          score={results.sourceCredibility}
          color="cyan"
          description={`Credibility rating based on source analysis`}
        />

        <ModuleCard
          icon={<Shield className="w-5 h-5" />}
          title="Factual Accuracy"
          score={results.factualAccuracy}
          color="cyan"
          description="Cross-referenced with verified databases"
        />

        <ModuleCard
          icon={<Eye className="w-5 h-5" />}
          title="Language Type"
          score={null}
          color="amber"
          badge={results.languageType}
          description="Content tone and style analysis"
        />

        <ModuleCard
          icon={<Heart className="w-5 h-5" />}
          title="Emotional Bias"
          score={results.emotionalBias}
          color="amber"
          description="Sentiment and emotional influence detection"
          inverted
        />

        <ModuleCard
          icon={<Brain className="w-5 h-5" />}
          title="Logical Coherence"
          score={results.logicalCoherence}
          color="cyan"
          description="Consistency and logical flow analysis"
        />

        <ModuleCard
          icon={<ImageIcon className="w-5 h-5" />}
          title="Media Authenticity"
          score={results.mediaAuthenticity}
          color="cyan"
          description="Original content verification"
        />

        <ModuleCard
          icon={<AlertTriangle className="w-5 h-5" />}
          title="Deepfake Detection"
          score={results.deepfakeRisk}
          color="amber"
          description="Synthetic media probability"
          inverted
        />
      </motion.div>
    </div>
  );
};

const ModuleCard = ({
  icon,
  title,
  score,
  color,
  description,
  badge,
  inverted = false,
}: {
  icon: React.ReactNode;
  title: string;
  score: number | null;
  color: "cyan" | "amber";
  description: string;
  badge?: string;
  inverted?: boolean;
}) => {
  const getScoreColor = (value: number) => {
    if (inverted) {
      if (value < 30) return "text-trust-real";
      if (value < 60) return "text-trust-uncertain";
      return "text-trust-fake";
    }
    if (value >= 70) return "text-trust-real";
    if (value >= 40) return "text-trust-uncertain";
    return "text-trust-fake";
  };

  const getProgressColor = (value: number) => {
    if (inverted) {
      if (value < 30) return "[&>div]:bg-trust-real";
      if (value < 60) return "[&>div]:bg-trust-uncertain";
      return "[&>div]:bg-trust-fake";
    }
    if (value >= 70) return "[&>div]:bg-trust-real";
    if (value >= 40) return "[&>div]:bg-trust-uncertain";
    return "[&>div]:bg-trust-fake";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="glass-card rounded-lg p-4 hover:border-primary/30 transition-all group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center">
          <div className={`${color === "cyan" ? "text-primary" : "text-secondary"} mr-3 group-hover:glow-${color} transition-all`}>
            {icon}
          </div>
          <div>
            <h3 className="font-semibold text-sm">{title}</h3>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
        {score !== null ? (
          <span className={`text-lg font-bold ${getScoreColor(score)}`}>
            {score}%
          </span>
        ) : (
          badge && (
            <Badge variant="outline" className="border-primary/50">
              {badge}
            </Badge>
          )
        )}
      </div>
      {score !== null && (
        <Progress
          value={score}
          className={`h-2 ${getProgressColor(score)}`}
        />
      )}
    </motion.div>
  );
};

export default VerificationResults;
