import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code2, Download } from "lucide-react";
import { toast } from "sonner";
import DataflowVisualization from "@/components/DataflowVisualization";
import BlockCipherVisualization from "@/components/BlockCipherVisualization";
import AuthTagVisualization from "@/components/AuthTagVisualization";
import CounterVisualization from "@/components/CounterVisualization";
import { playTypingSound, playWhooshSound } from "@/utils/hackingSounds";

const visualizations = [
  {
    id: "dataflow",
    title: "Algorithm Dataflow Overview",
    description: "High-level visualization showing how data flows through encryption stages",
    component: DataflowVisualization,
    script: "dataflow.py",
    tags: ["Overview", "Dataflow"],
  },
  {
    id: "rounds",
    title: "Block Cipher Rounds",
    description: "Interactive animation of round function operations on individual blocks",
    component: BlockCipherVisualization,
    script: "rounds.py",
    tags: ["Block Cipher", "Rounds"],
  },
  {
    id: "tag",
    title: "Authentication Tag Generation",
    description: "Step-by-step process of computing the authentication tag using polynomial hash",
    component: AuthTagVisualization,
    script: "tag.py",
    tags: ["Authentication", "MAC"],
  },
  {
    id: "counter",
    title: "Counter Mode Operation",
    description: "Visualization of counter increments and their role in preventing collision",
    component: CounterVisualization,
    script: "counter.py",
    tags: ["Counter", "Nonce"],
  },
];

const Visualize = () => {
  const downloadScript = (script: string) => {
    playWhooshSound();
    toast.success(`Downloading ${script}...`);
  };

  const handleTabChange = () => {
    playTypingSound();
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-20 sm:pt-24 pb-8 sm:pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 px-4">
              Live <span className="text-gradient">Visualizations</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              Interactive real-time animations explaining every aspect of the encryption algorithm
            </p>
          </div>

          {/* Interactive Visualizations */}
          <Tabs defaultValue={visualizations[0].id} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-6 sm:mb-8 h-auto gap-2 p-2 bg-muted/50">
              {visualizations.map((viz) => (
                <TabsTrigger 
                  key={viz.id} 
                  value={viz.id} 
                  className="text-xs sm:text-sm py-2 px-3"
                  onClick={handleTabChange}
                >
                  <span className="hidden sm:inline">{viz.title.split(" ").slice(0, 2).join(" ")}</span>
                  <span className="sm:hidden">{viz.title.split(" ")[0]}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {visualizations.map((viz) => {
              const VisualizationComponent = viz.component;
              return (
                <TabsContent key={viz.id} value={viz.id} className="space-y-4 sm:space-y-6">
                  <Card className="p-4 sm:p-6 border-border/50">
                    <div className="mb-4 sm:mb-6">
                      <h2 className="text-xl sm:text-2xl font-semibold mb-2">{viz.title}</h2>
                      <p className="text-sm sm:text-base text-muted-foreground">{viz.description}</p>
                      <div className="flex flex-wrap gap-2 mt-3 sm:mt-4">
                        {viz.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <VisualizationComponent />

                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-4 sm:mt-6">
                      <Button 
                        variant="outline" 
                        className="gap-2 text-sm" 
                        onClick={() => downloadScript(viz.script)}
                      >
                        <Code2 className="h-4 w-4" />
                        Download Script
                      </Button>
                      <Button 
                        variant="outline" 
                        className="gap-2 text-sm"
                        onClick={() => playWhooshSound()}
                      >
                        <Download className="h-4 w-4" />
                        Export Scene
                      </Button>
                    </div>
                  </Card>

                  {/* Technical Details */}
                  <Card className="p-4 sm:p-6 border-border/50">
                    <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Technical Details</h3>
                    <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                      <p>• Real-time 3D rendering using WebGL and Three.js</p>
                      <p>• Interactive controls: rotate, zoom, and pan to explore</p>
                      <p>• Step-by-step playback with pause/resume functionality</p>
                      <p>• Smooth animations at 60 FPS</p>
                    </div>
                  </Card>
                </TabsContent>
              );
            })}
          </Tabs>

          {/* Technical Info */}
          <Card className="mt-8 sm:mt-12 p-4 sm:p-6 border-border/50">
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">About These Visualizations</h2>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <h3 className="text-base sm:text-lg font-medium mb-2 text-primary">Live Rendering</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li>• <strong>Technology:</strong> Three.js + React Three Fiber</li>
                  <li>• <strong>Frame Rate:</strong> 60 FPS</li>
                  <li>• <strong>Renderer:</strong> WebGL 2.0</li>
                  <li>• <strong>Interactive:</strong> Real-time controls</li>
                </ul>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-medium mb-2 text-primary">Features</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li>• Live 3D animations in your browser</li>
                  <li>• Step-by-step playback control</li>
                  <li>• Orbit controls for exploration</li>
                  <li>• Downloadable Python scripts</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Visualize;
