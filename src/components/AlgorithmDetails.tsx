import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AlgorithmDetails = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <Card className="border-border/50 overflow-hidden">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full p-6 flex items-center justify-between hover:bg-muted/50 transition-colors"
          >
            <div className="text-left">
              <h3 className="text-xl font-semibold mb-2">
                Full Algorithm <span className="text-gradient">Specification</span>
              </h3>
              <p className="text-sm text-muted-foreground">
                Detailed pseudocode and complexity analysis
              </p>
            </div>
            {isExpanded ? (
              <ChevronUp className="h-5 w-5 text-primary" />
            ) : (
              <ChevronDown className="h-5 w-5 text-primary" />
            )}
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-t border-border/50"
              >
                <div className="p-6 space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold mb-3 text-primary">
                      Encryption Algorithm
                    </h4>
                    <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm font-mono">
{`function encrypt(key, nonce, plaintext, associated_data):
    // Initialize state
    state = init_state(key, nonce)
    counter = 0
    tag_state = init_tag(key)
    
    // Process associated data
    for block in split_blocks(associated_data):
        tag_state = update_tag(tag_state, block)
    
    // Encrypt plaintext
    ciphertext = []
    for block in split_blocks(plaintext):
        keystream = generate_keystream(state, counter)
        cipher_block = block XOR keystream
        ciphertext.append(cipher_block)
        tag_state = update_tag(tag_state, cipher_block)
        counter += 1
    
    // Finalize authentication tag
    tag = finalize_tag(tag_state, len(associated_data), len(plaintext))
    
    return (ciphertext, tag)`}
                    </pre>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-3 text-primary">
                      Complexity Analysis
                    </h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <Card className="p-4 bg-muted/50">
                        <p className="text-sm text-muted-foreground mb-1">Time Complexity</p>
                        <p className="text-2xl font-bold text-primary">O(n)</p>
                        <p className="text-xs text-muted-foreground mt-1">Linear in message length</p>
                      </Card>
                      <Card className="p-4 bg-muted/50">
                        <p className="text-sm text-muted-foreground mb-1">Space Complexity</p>
                        <p className="text-2xl font-bold text-primary">O(1)</p>
                        <p className="text-xs text-muted-foreground mt-1">Constant memory overhead</p>
                      </Card>
                      <Card className="p-4 bg-muted/50">
                        <p className="text-sm text-muted-foreground mb-1">Security Level</p>
                        <p className="text-2xl font-bold text-primary">256-bit</p>
                        <p className="text-xs text-muted-foreground mt-1">Post-quantum resistant</p>
                      </Card>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-3 text-primary">
                      Key Properties
                    </h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span><strong>AEAD:</strong> Provides both confidentiality and authenticity</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span><strong>Nonce-based:</strong> Requires unique nonce per encryption</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span><strong>Parallelizable:</strong> Block operations can be performed in parallel</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span><strong>Constant-time:</strong> Resistant to timing attacks</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </section>
  );
};

export default AlgorithmDetails;
