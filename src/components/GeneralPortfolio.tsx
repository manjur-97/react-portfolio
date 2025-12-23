import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Phone, Mail, Github, Linkedin, Globe, Briefcase, GraduationCap, Code, Award, ChevronRight } from 'lucide-react';
import { cvData } from '@/data/cvData';
import { Avatar, AvatarFallback } from './ui/avatar';

interface GeneralPortfolioProps {
  onBack: () => void;
}

const GeneralPortfolio = ({ onBack }: GeneralPortfolioProps) => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-effect">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </motion.button>
          <div className="flex items-center gap-6">
            <a href="#about" className="text-sm hover:text-primary transition-colors">About</a>
            <a href="#experience" className="text-sm hover:text-primary transition-colors">Experience</a>
            <a href="#skills" className="text-sm hover:text-primary transition-colors">Skills</a>
            <a href="#education" className="text-sm hover:text-primary transition-colors">Education</a>
            <a href="#contact" className="text-sm hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Cover Banner Section (LinkedIn style) */}
      <section id="about" className="pt-24 md:pt-20 pb-16 px-0 md:px-4">
        <div className="max-w-6xl mx-auto relative">
          <div className="h-48 md:h-64 w-full rounded-b-3xl bg-gradient-to-tr from-primary/80 to-blue-400/60 relative overflow-hidden flex items-start justify-center">
          <img
              src="/manjur-rahman-cover.jpeg"
              alt={cvData.name}
              
            />
           </div>

          {/* Overlapping avatar and info card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute w-full top-32 md:top-40 flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-10 px-4 z-10"
            style={{ pointerEvents: 'none' }}
          >
            <div className="pointer-events-auto w-40 h-40 shadow-xl rounded-full border-4 border-background bg-white/80 flex items-center justify-center -mb-16 md:-mb-10">
              <Avatar className="w-36 h-36 text-6xl">
              <img
                src="/manjur-rahman.jpg"
                alt={cvData.name}
                className="rounded-full w-36 h-36 object-cover object-center border-4 border-primary/30 shadow-md"
              />
              <AvatarFallback>{cvData.name?.split(' ').map(n => n[0]).join('').slice(0,2)}</AvatarFallback>
            </Avatar>
            </div>
            <div className="pointer-events-auto bg-white/90 dark:bg-black/80 rounded-xl shadow-lg px-6 py-6 md:px-10 flex-1 min-w-0 flex flex-col items-center md:items-start border border-border">
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-2 text-center md:text-left text-balance">{cvData.name}</h1>
              <p className="text-lg md:text-xl font-medium mb-2 text-primary text-center md:text-left">{cvData.title}</p>
              <div className="flex items-center gap-2 text-muted-foreground text-center md:text-left">
                <MapPin className="w-4 h-4" />
                <span>{cvData.location}</span>
              </div>
              <div className="flex gap-3 mt-4">
                {cvData.linkedin && <a href={cvData.linkedin} target="_blank" rel="noopener" className="hover:text-primary text-muted-foreground"><Linkedin className="w-5 h-5" /></a>}
                {cvData.github && <a href={cvData.github} target="_blank" rel="noopener" className="hover:text-primary text-muted-foreground"><Github className="w-5 h-5" /></a>}
                {cvData.website && <a href={cvData.website} target="_blank" rel="noopener" className="hover:text-primary text-muted-foreground"><Globe className="w-5 h-5" /></a>}
              </div>
            </div>
          </motion.div>

          <div className="pt-72 md:pt-48" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full mx-auto"
          >
            <div className="bg-card w-fill rounded-2xl p-8 shadow-lg border border-border">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <ChevronRight className="w-4 h-4 text-primary" />
                </span>
                Career Objective
              </h2>
              <p className="text-muted-foreground leading-relaxed">{cvData.objective}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-display font-bold text-center mb-12 flex items-center justify-center gap-3"
          >
            <Briefcase className="w-8 h-8 text-primary" />
            Professional Experience (3 Years +)
          </motion.h2>

          <div className="space-y-6">
            {cvData.experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border hover:border-primary/30 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{exp.role}</h3>
                    <p className="text-primary">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full mt-2 md:mt-0 w-fit">
                    {exp.period}
                  </span>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {exp.projects.map((project, pIndex) => (
                    <div key={pIndex} className="bg-muted/50 rounded-lg p-4">
                      <h4 className="font-medium mb-2">{project.name}</h4>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, tIndex) => (
                          <span key={tIndex} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-display font-bold text-center mb-12 flex items-center justify-center gap-3"
          >
            <Code className="w-8 h-8 text-primary" />
            Technical Skills
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(cvData.skills).map(([category, skills], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <h3 className="font-semibold mb-4 capitalize text-primary">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill: string, sIndex: number) => (
                    <motion.span
                      key={sIndex}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1.5 bg-muted rounded-lg text-sm hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-display font-bold text-center mb-12 flex items-center justify-center gap-3"
          >
            <GraduationCap className="w-8 h-8 text-primary" />
            Education
          </motion.h2>

          <div className="grid gap-6 md:grid-cols-2">
            {cvData.education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{edu.degree}</h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                    <div className="flex gap-4 mt-2 text-sm">
                      <span className="text-primary">{edu.year}</span>
                      <span className="text-muted-foreground">{edu.grade}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

         
        </div>
      </section>
      <section id="education" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-display font-bold text-center mb-12 flex items-center justify-center gap-3"
          >
            <GraduationCap className="w-8 h-8 text-primary" />
            Awards & Achievement
          </motion.h2>

        {/* Awards */}
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-2 bg-card px-6 py-3 rounded-full shadow-lg border border-border">
              <Award className="w-5 h-5 text-yellow-500" />
              <span>{cvData.awards[0]}</span>
            </div>
          </motion.div>

         
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-display font-bold mb-12"
          >
            Let's Connect
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-8 shadow-lg border border-border"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { icon: Phone, label: 'Phone', value: cvData.phone },
                { icon: Mail, label: 'Email', value: cvData.email },
                { icon: MapPin, label: 'Location', value: cvData.location },
                { icon: Github, label: 'GitHub', value: 'github.com/manjur-97' },
                { icon: Linkedin, label: 'LinkedIn', value: 'https://www.linkedin.com/in/md-manjur-rahman/' },
                { icon: Globe, label: 'Website', value: 'manjur.xyz' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <item.icon className="w-6 h-6 text-primary" />
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                  <span className="text-sm font-medium">{item.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} {cvData.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default GeneralPortfolio;
