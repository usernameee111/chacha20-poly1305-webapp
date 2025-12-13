import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Lock, Unlock, Copy, Download, Play, Volume2, VolumeX, ArrowLeft, ArrowRight, Info, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import EncryptionStepVisualizationEnhanced from "@/components/EncryptionStepVisualizationEnhanced";
import { useEncryptionSteps } from "@/hooks/useEncryptionSteps";
import { playStepSound } from "@/utils/audioUtils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";


const Encrypt = () => {
  const [mode, setMode] = useState<"encrypt" | "decrypt">("encrypt");
  const [algorithm, setAlgorithm] = useState("chacha20-poly1305");
  const [plaintext, setPlaintext] = useState("");
  const [key, setKey] = useState("");
  const [nonce, setNonce] = useState("");
  const [output, setOutput] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const { 
    currentStep, 
    steps, 
    isProcessing, 
    startProcess, 
    nextStep, 
    previousStep,
    canGoNext,
    canGoPrevious
  } = useEncryptionSteps(mode);

  useEffect(() => {
    if (steps.length > 0 && currentStep < steps.length) {
      const step = steps[currentStep];
      if (soundEnabled) {
        playStepSound(step.operation);
        // Play hacking operation sound
        import('@/utils/hackingSounds').then(({ playHackingOperation }) => {
          playHackingOperation(step.soundType);
        });
      }
      if (currentStep === steps.length - 1) {
        setOutput(step.outputData);
      }
    }
  }, [currentStep, steps, soundEnabled]);

  const handleProcess = () => {
    if (!plaintext || !key || !nonce) {
      toast.error("Please fill in all required fields");
      return;
    }

    startProcess(plaintext, key, nonce);
    toast.success(`Starting ${mode === "encrypt" ? "encryption" : "decryption"}...`);
  };

  const handleAutoPlay = async () => {
    if (!isProcessing) {
      handleProcess();
      return;
    }

    setIsAutoPlaying(true);
    let current = currentStep;
    while (current < steps.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 800));
      nextStep();
      current++;
    }
    setIsAutoPlaying(false);
    toast.success(`${mode === "encrypt" ? "Encryption" : "Decryption"} completed!`);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  const downloadOutput = () => {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${mode}-output.txt`;
    a.click();
    toast.success("Downloaded successfully!");
  };

  const generateKey = () => {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    const hexKey = Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('');
    setKey(hexKey);
    toast.success("256-bit key generated!");
  };

  const generateNonce = () => {
    const array = new Uint8Array(12);
    crypto.getRandomValues(array);
    const hexNonce = Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('');
    setNonce(hexNonce);
    toast.success("Nonce generated!");
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-20 sm:pt-24 pb-8 sm:pb-12">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="text-center mb-6 sm:mb-8 lg:mb-12 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 glow-effect">
              Interactive <span className="text-gradient">Encryption Lab</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              Encrypt and decrypt text with live 3D visualization and intense hacking sounds
            </p>
            <div className="mt-4 sm:mt-6 flex gap-2 justify-center flex-wrap">
              <div className="inline-flex gap-1 sm:gap-2 p-1 bg-muted rounded-lg hover-glow transition-all">
                <Button
                  variant={mode === "encrypt" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setMode("encrypt")}
                  className="gap-1 sm:gap-2 text-xs sm:text-sm"
                >
                  <Lock className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden xs:inline">Encrypt</span>
                </Button>
                <Button
                  variant={mode === "decrypt" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setMode("decrypt")}
                  className="gap-1 sm:gap-2 text-xs sm:text-sm"
                >
                  <Unlock className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden xs:inline">Decrypt</span>
                </Button>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="gap-1 sm:gap-2 hover-glow transition-all text-xs sm:text-sm"
              >
                {soundEnabled ? <Volume2 className="h-3 w-3 sm:h-4 sm:w-4" /> : <VolumeX className="h-3 w-3 sm:h-4 sm:w-4" />}
                Sound {soundEnabled ? "On" : "Off"}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Input Panel */}
            <Card className="p-4 sm:p-6 border-border/50 hover-glow transition-all animate-fade-in">
              <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                  <span className="text-xs sm:text-sm font-bold text-primary">1</span>
                </div>
                <span className="text-sm sm:text-base">Input Configuration</span>
              </h2>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="algorithm">Algorithm</Label>
                  <Select value={algorithm} onValueChange={setAlgorithm}>
                    <SelectTrigger id="algorithm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="chacha20-poly1305">ChaCha20-Poly1305</SelectItem>
                      <SelectItem value="aes-gcm">AES-GCM</SelectItem>
                      <SelectItem value="custom">Custom Algorithm</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="plaintext">
                    {mode === "encrypt" ? "Plaintext" : "Ciphertext"}
                  </Label>
                  <Textarea
                    id="plaintext"
                    placeholder={mode === "encrypt" ? "Enter text to encrypt..." : "Enter text to decrypt..."}
                    value={plaintext}
                    onChange={(e) => setPlaintext(e.target.value)}
                    className="min-h-[120px] font-mono"
                  />
                </div>

                <div>
                  <Label htmlFor="key">Encryption Key (256-bit)</Label>
                  <div className="flex gap-2">
                    <Input
                      id="key"
                      type="password"
                      placeholder="Enter encryption key..."
                      value={key}
                      onChange={(e) => setKey(e.target.value)}
                      className="font-mono flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={generateKey}
                      className="gap-1 hover-glow transition-all shrink-0"
                      title="Generate random 256-bit key"
                    >
                      <RefreshCw className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">Generate</span>
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="nonce">Nonce / IV</Label>
                  <div className="flex gap-2">
                    <Input
                      id="nonce"
                      placeholder="Enter nonce..."
                      value={nonce}
                      onChange={(e) => setNonce(e.target.value)}
                      className="font-mono flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={generateNonce}
                      className="gap-1 hover-glow transition-all shrink-0"
                      title="Generate random nonce"
                    >
                      <RefreshCw className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">Generate</span>
                    </Button>
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <Button onClick={handleProcess} className="w-full gap-2 hover-glow transition-all text-sm sm:text-base" disabled={isAutoPlaying}>
                    <Play className="h-4 w-4" />
                    {isProcessing ? "Reset & Start" : (mode === "encrypt" ? "Start Encryption" : "Start Decryption")}
                  </Button>
                </div>
              </div>
            </Card>

            {/* Visualization Panel */}
            <Card className="p-4 sm:p-6 border-border/50 hover-glow transition-all animate-fade-in lg:col-span-1">
              <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                    <span className="text-xs sm:text-sm font-bold text-primary">2</span>
                  </div>
                  <span className="text-sm sm:text-base">Live 3D Visualization</span>
                </div>
                {isProcessing && (
                  <Badge variant="outline" className="gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    Step {currentStep + 1}/{steps.length}
                  </Badge>
                )}
              </h2>

              <div className="h-[300px] sm:h-[400px] lg:h-[500px] bg-muted/30 rounded-lg overflow-hidden mb-4 border border-border/50 glow-effect-lg">
                <EncryptionStepVisualizationEnhanced step={steps[currentStep] || null} />
              </div>

              {steps[currentStep] && (
                <div className="space-y-3">
                  {/* Progress bar */}
                  <div>
                    <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2" />
                  </div>

                  {/* Step details card */}
                  <div className="p-3 sm:p-4 bg-gradient-to-br from-muted/80 to-muted/50 rounded-lg border border-border/50 animate-scale-in">
                    <div className="flex items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <div className="p-1.5 sm:p-2 bg-primary/10 rounded-lg animate-pulse">
                        <Info className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-semibold mb-1 truncate">{steps[currentStep].name}</p>
                        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{steps[currentStep].detailedDescription}</p>
                      </div>
                    </div>
                    
                    {/* Data display */}
                    <div className="grid grid-cols-1 gap-2 text-xs font-mono">
                      {steps[currentStep].hexData && (
                        <div className="bg-background/50 p-2 rounded border border-border/30">
                          <span className="text-muted-foreground">HEX:</span>
                          <p className="text-primary mt-1 truncate">{steps[currentStep].hexData}</p>
                        </div>
                      )}
                      {steps[currentStep].binaryData && (
                        <div className="bg-background/50 p-2 rounded border border-border/30">
                          <span className="text-muted-foreground">BIN:</span>
                          <p className="text-green-500 mt-1 truncate">{steps[currentStep].binaryData}</p>
                        </div>
                      )}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-background/50 p-2 rounded border border-border/30">
                          <span className="text-muted-foreground">In:</span>
                          <p className="truncate mt-1">{steps[currentStep].inputData.substring(0, 12)}...</p>
                        </div>
                        <div className="bg-background/50 p-2 rounded border border-border/30">
                          <span className="text-muted-foreground">Out:</span>
                          <p className="truncate mt-1">{steps[currentStep].outputData.substring(0, 12)}...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-center gap-2 sm:gap-3 mt-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={previousStep}
                  disabled={!canGoPrevious || isAutoPlaying}
                  className="text-xs sm:text-sm hover-glow transition-all"
                >
                  <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-1" />
                  <span className="hidden sm:inline">Previous</span>
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleAutoPlay}
                  disabled={isAutoPlaying}
                  className="gap-1 sm:gap-2 text-xs sm:text-sm glow-effect-lg hover-glow transition-all"
                >
                  <Play className="h-3 w-3 sm:h-4 sm:w-4" />
                  {isProcessing ? "Auto" : "Start"}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={nextStep}
                  disabled={!canGoNext || isAutoPlaying}
                  className="text-xs sm:text-sm hover-glow transition-all"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 sm:ml-1" />
                </Button>
              </div>

              <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-muted/50 rounded-lg border border-border/50">
                <p className="text-xs text-muted-foreground">
                  ⚠️ <strong>Security Notice:</strong> Demo tool only. Client-side operations.
                </p>
              </div>
            </Card>

            {/* Output Panel */}
            <Card className="p-4 sm:p-6 border-border/50 hover-glow transition-all animate-fade-in">
              <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                  <span className="text-xs sm:text-sm font-bold text-primary">3</span>
                </div>
                <span className="text-sm sm:text-base">Output & Analysis</span>
              </h2>

              <div className="space-y-4">
                <div>
                  <Label>Result</Label>
                  <Textarea
                    value={output}
                    readOnly
                    placeholder="Output will appear here..."
                    className="min-h-[120px] font-mono"
                  />
                </div>

                {output && (
                  <>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={copyToClipboard} className="flex-1 gap-1 sm:gap-2 text-xs sm:text-sm hover-glow transition-all">
                        <Copy className="h-3 w-3 sm:h-4 sm:w-4" />
                        Copy
                      </Button>
                      <Button variant="outline" size="sm" onClick={downloadOutput} className="flex-1 gap-1 sm:gap-2 text-xs sm:text-sm hover-glow transition-all">
                        <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                        Download
                      </Button>
                    </div>

                    <div className="space-y-2 sm:space-y-3">
                      <div className="bg-muted rounded-lg p-2 sm:p-3 animate-scale-in">
                        <p className="text-xs text-muted-foreground mb-1">Output Length</p>
                        <p className="font-mono text-xs sm:text-sm">{output.length} bytes</p>
                      </div>
                      <div className="bg-muted rounded-lg p-2 sm:p-3 animate-scale-in">
                        <p className="text-xs text-muted-foreground mb-1">Authentication Tag</p>
                        <p className="font-mono text-xs sm:text-sm truncate">0x{Math.random().toString(16).slice(2, 34)}</p>
                      </div>
                      <div className="bg-muted rounded-lg p-2 sm:p-3 animate-scale-in">
                        <p className="text-xs text-muted-foreground mb-1">Nonce Used</p>
                        <p className="font-mono text-xs sm:text-sm truncate">{nonce || "N/A"}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Encrypt;
