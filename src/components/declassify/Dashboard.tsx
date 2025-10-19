import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Upload, Mic, Link2, Loader2, FileText, Image as ImageIcon, Video, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import VerificationResults from "./VerificationResults";
import { analyzeContent } from "@/lib/verification-engine";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";

interface DashboardProps {
  onBack: () => void;
}

const Dashboard = ({ onBack }: DashboardProps) => {
  const [input, setInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const { toast } = useToast();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setUploadedFiles(prev => [...prev, ...acceptedFiles]);
    toast({
      title: "Files uploaded",
      description: `${acceptedFiles.length} file(s) added for analysis.`,
    });
  }, [toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
      'video/*': ['.mp4', '.mov', '.avi'],
      'text/*': ['.txt', '.doc', '.docx'],
    },
  });

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleAnalyze = async () => {
    if (!input.trim() && uploadedFiles.length === 0) {
      toast({
        title: "Input required",
        description: "Please enter text, URL, or upload media to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    setResults(null);

    // Simulate analysis delay with progress
    await new Promise(resolve => setTimeout(resolve, 3000));

    const analysisResults = analyzeContent(input);
    setResults(analysisResults);
    setIsAnalyzing(false);

    toast({
      title: "Analysis complete",
      description: "Content has been verified across 7 verification layers.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={onBack}
            className="hover:bg-primary/10 transition-all"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-poppins">
            DECLASSIFY
          </h1>
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Input Section */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <span className="w-2 h-2 rounded-full bg-primary mr-3 animate-pulse-glow" />
                Input Content
              </h2>
              
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter text, paste a URL, or describe the media you want to verify..."
                className="min-h-[200px] bg-background/50 border-border/50 focus:border-primary resize-none transition-all"
              />

              {/* Drag and Drop Zone */}
              <div
                {...getRootProps()}
                className={`mt-4 border-2 border-dashed rounded-lg p-6 transition-all cursor-pointer ${
                  isDragActive
                    ? "border-primary bg-primary/10 glow-cyan"
                    : "border-border/50 hover:border-primary/50 hover:bg-primary/5"
                }`}
              >
                <input {...getInputProps()} />
                <div className="text-center">
                  <Upload className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    {isDragActive ? (
                      <span className="text-primary font-semibold">Drop files here...</span>
                    ) : (
                      <>
                        <span className="text-primary font-semibold">Click to upload</span> or drag and drop
                      </>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Images, Videos, or Documents
                  </p>
                </div>
              </div>

              {/* Uploaded Files */}
              <AnimatePresence>
                {uploadedFiles.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 space-y-2"
                  >
                    {uploadedFiles.map((file, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border/50"
                      >
                        <div className="flex items-center gap-3">
                          {file.type.startsWith("image/") && <ImageIcon className="w-4 h-4 text-primary" />}
                          {file.type.startsWith("video/") && <Video className="w-4 h-4 text-primary" />}
                          {file.type.startsWith("text/") && <FileText className="w-4 h-4 text-primary" />}
                          <span className="text-sm truncate max-w-[200px]">{file.name}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                          className="h-auto p-1 hover:bg-destructive/20"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quick Action Buttons */}
              <div className="flex gap-3 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all"
                >
                  <Link2 className="w-4 h-4 mr-2" />
                  Add URL
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all"
                  title="Voice Input"
                >
                  <Mic className="w-4 h-4" />
                </Button>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full mt-6 bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] rounded-full"
                size="lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Declassifying...
                  </>
                ) : (
                  "Analyze Content"
                )}
              </Button>
            </motion.div>

            {/* Enhanced Progress Animation */}
            <AnimatePresence>
              {isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="glass-card rounded-xl p-8"
                >
                  <div className="flex flex-col items-center justify-center">
                    <div className="relative w-32 h-32 mb-6">
                      <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
                      <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-primary/20 rounded-full animate-pulse-glow" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Analyzing Content</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      Processing across 7 verification layers...
                    </p>
                    
                    {/* Analysis Steps */}
                    <div className="w-full mt-6 space-y-2">
                      {[
                        "Source Credibility",
                        "Factual Accuracy",
                        "Language Analysis",
                        "Emotional Bias",
                        "Logical Coherence",
                        "Media Authenticity",
                        "Deepfake Detection"
                      ].map((step, idx) => (
                        <motion.div
                          key={step}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.3 }}
                          className="flex items-center text-xs text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2 animate-pulse-glow" />
                          {step}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <AnimatePresence mode="wait">
              {results ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <VerificationResults results={results} />
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-card rounded-xl p-8 text-center h-full flex items-center justify-center"
                >
                  <div className="max-w-md">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full" />
                    </motion.div>
                    <h3 className="text-lg font-semibold mb-2">Ready to Verify</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Enter content to begin comprehensive verification analysis
                    </p>
                    <div className="flex gap-2 justify-center text-xs text-muted-foreground">
                      <span className="flex items-center">
                        <FileText className="w-3 h-3 mr-1" /> Text
                      </span>
                      <span className="flex items-center">
                        <ImageIcon className="w-3 h-3 mr-1" /> Images
                      </span>
                      <span className="flex items-center">
                        <Video className="w-3 h-3 mr-1" /> Videos
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
