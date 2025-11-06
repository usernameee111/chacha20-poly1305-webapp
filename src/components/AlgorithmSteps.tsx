import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Code2 } from "lucide-react";
import { motion } from "framer-motion";
import algorithmViz from "@/assets/algorithm-viz.jpg";
import { playDataBeep, playTypingSound } from "@/utils/hackingSounds";

const steps = [
  {
    title: "Initialization",
    description: "Set up the cipher state with key, nonce, and counter initialization",
    code: `state = initialize(key, nonce)
counter = 0
tag = 0`,
    visual: "Block cipher initialization with IV",
  },
  {
    title: "Block Processing",
    description: "Process each plaintext block with XOR operation",
    code: `for block in plaintext:
  keystream = generate(state, counter)
  ciphertext += block ⊕ keystream
  counter += 1`,
    visual: "XOR operation on data blocks",
  },
  {
    title: "Tag Computation",
    description: "Generate authentication tag using polynomial hash",
    code: `for block in ciphertext:
  tag = (tag + block) * h mod p
tag = finalize(tag, key, nonce)`,
    visual: "Polynomial evaluation for MAC",
  },
  {
    title: "Output Generation",
    description: "Combine ciphertext and authentication tag",
    code: `output = ciphertext || tag
return output`,
    visual: "Final authenticated ciphertext",
  },
];

const AlgorithmSteps = () => {
  const [activeStep, setActiveStep] = useState(0);

  const handleStepClick = (index: number) => {
    setActiveStep(index);
    playDataBeep(1 + index * 0.2);
  };

  return (
    <section className="py-12 sm:py-16 md:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 px-4">
            How the <span className="text-gradient">Algorithm Works</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Step-by-step breakdown of the authenticated encryption process
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          {/* Steps List */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`p-4 sm:p-6 cursor-pointer transition-all border-2 ${
                    activeStep === index
                      ? "border-primary bg-primary/5 shadow-lg shadow-primary/20"
                      : "border-border/50 hover:border-primary/30"
                  }`}
                  onClick={() => handleStepClick(index)}
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div
                      className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-sm sm:text-base font-bold transition-all ${
                        activeStep === index
                          ? "bg-primary text-primary-foreground glow-effect"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3">{step.description}</p>
                      {activeStep === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="bg-muted/50 rounded-lg p-3 sm:p-4 font-mono text-xs sm:text-sm overflow-x-auto"
                        >
                          <pre className="text-foreground whitespace-pre-wrap break-all">{step.code}</pre>
                        </motion.div>
                      )}
                    </div>
                    <ChevronRight
                      className={`flex-shrink-0 h-5 w-5 transition-all ${
                        activeStep === index ? "text-primary rotate-90" : "text-muted-foreground"
                      }`}
                    />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Visualization Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-24"
          >
            <Card className="p-4 sm:p-6 border-border/50">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
                <h3 className="text-base sm:text-lg font-semibold">Visual Representation</h3>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="gap-2 text-xs sm:text-sm"
                  onClick={() => playTypingSound()}
                >
                  <Code2 className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">View Code</span>
                </Button>
              </div>
              
              <div className="relative aspect-square rounded-lg overflow-hidden bg-card mb-4 border border-border/50">
                <img
                  src={algorithmViz}
                  alt={steps[activeStep].visual}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                  <p className="text-xs sm:text-sm font-medium text-foreground">
                    {steps[activeStep].visual}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleStepClick(index)}
                    className={`flex-1 h-1 rounded-full transition-all ${
                      index === activeStep ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AlgorithmSteps;
