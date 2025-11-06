import { Card } from "@/components/ui/card";
import { Mail, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import { playDataBeep } from "@/utils/hackingSounds";

const team = [
  {
    name: "Dr. Ahmad Hassan",
    role: "Research Supervisor",
    bio: "Professor of Cryptography & Security Systems",
    email: "ahmad.hassan@university.edu",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad",
  },
  {
    name: "Sarah Chen",
    role: "Lead Developer",
    bio: "Specializing in cryptographic implementations",
    email: "sarah.chen@university.edu",
    github: "sarachen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  },
  {
    name: "Michael Rodriguez",
    role: "Algorithm Designer",
    bio: "Focus on authenticated encryption schemes",
    email: "m.rodriguez@university.edu",
    linkedin: "mrodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
  },
  {
    name: "Aisha Patel",
    role: "Visualization Engineer",
    bio: "Creating interactive cryptographic visualizations",
    email: "aisha.patel@university.edu",
    github: "aishapatel",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha",
  },
];

const TeamSection = () => {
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
            Meet the <span className="text-gradient">Research Team</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            A dedicated team of researchers and developers pushing the boundaries of cryptographic visualization
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card 
                className="p-4 sm:p-6 h-full card-3d group border-border/50 hover:border-primary/50 transition-all"
                onMouseEnter={() => playDataBeep(1 + index * 0.3)}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-3 sm:mb-4">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  
                  <h3 className="text-base sm:text-lg font-semibold mb-1">{member.name}</h3>
                  <p className="text-xs sm:text-sm text-primary mb-2">{member.role}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">{member.bio}</p>
                  
                  <div className="flex gap-2 sm:gap-3 mt-auto">
                    <a
                      href={`mailto:${member.email}`}
                      className="p-1.5 sm:p-2 rounded-lg bg-muted hover:bg-primary/20 hover:text-primary transition-all"
                      onClick={() => playDataBeep(1.5)}
                    >
                      <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                    </a>
                    {member.github && (
                      <a
                        href={`https://github.com/${member.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 sm:p-2 rounded-lg bg-muted hover:bg-primary/20 hover:text-primary transition-all"
                        onClick={() => playDataBeep(1.7)}
                      >
                        <Github className="h-3 w-3 sm:h-4 sm:w-4" />
                      </a>
                    )}
                    {member.linkedin && (
                      <a
                        href={`https://linkedin.com/in/${member.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 sm:p-2 rounded-lg bg-muted hover:bg-primary/20 hover:text-primary transition-all"
                        onClick={() => playDataBeep(1.9)}
                      >
                        <Linkedin className="h-3 w-3 sm:h-4 sm:w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
