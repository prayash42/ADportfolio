import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { 
  BookOpen, 
  Briefcase, 
  Code2, 
  GraduationCap, 
  Mail, 
  Github, 
  Linkedin,
  Microscope,
  Sparkles,
  Send
} from "lucide-react";

const Index = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section id="hero" className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/30 overflow-hidden pt-16">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 animate-float">
            <BookOpen size={48} className="text-primary" />
          </div>
          <div className="absolute bottom-32 right-16 animate-float" style={{ animationDelay: "1s" }}>
            <GraduationCap size={56} className="text-primary" />
          </div>
          <div className="absolute top-1/3 right-1/4 animate-float" style={{ animationDelay: "2s" }}>
            <Sparkles size={40} className="text-accent" />
          </div>
        </div>
        
        <div className="container mx-auto px-4 text-center z-10 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground tracking-tight">
            Arupa Das
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            B.Tech Student in Electronics and Telecommunication Engineering, passionate about Machine Learning & Data Engineering.
          </p>
          <div className="mt-8 flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              onClick={() => scrollToSection('contact')}
              className="shadow-lg hover:shadow-xl transition-shadow"
            >
              <Mail className="mr-2 h-4 w-4" />
              Get in Touch
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => scrollToSection('projects')}
              className="border-2 hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              View Projects
            </Button>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">About Me</h2>
            <div className="w-16 h-1 bg-primary mx-auto"></div>
          </div>
          <Card className="border shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-8">
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Hello! I'm an engineering student at IIIT Bhubaneswar with a deep interest in Machine Learning, 
                Data Engineering, and radiomics research. I love building hands-on projects that solve real-world problems 
                and am constantly exploring new technologies. My journey in tech is driven by curiosity and a genuine 
                passion for learning. When I'm not coding, you'll find me diving into research papers or experimenting 
                with new ML models. I believe in the power of technology to make a positive impact, and I'm excited 
                to contribute to that future!
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground flex items-center justify-center gap-3">
              <GraduationCap className="h-8 w-8 text-primary" />
              Education
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-primary">B.Tech in ECE</CardTitle>
                <CardDescription>IIIT Bhubaneswar</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">2022 – Present</p>
                <p className="mt-2 text-sm">Electronics and Telecommunication Engineering</p>
              </CardContent>
            </Card>

            <Card className="border hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-primary">Class 12</CardTitle>
                <CardDescription>DAV Public School</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">95.4%</p>
                <p className="text-sm text-muted-foreground mt-2">Higher Secondary</p>
              </CardContent>
            </Card>

            <Card className="border hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-primary">Class 10</CardTitle>
                <CardDescription>DAV Public School</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">97.4%</p>
                <p className="text-sm text-muted-foreground mt-2">Secondary</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground flex items-center justify-center gap-3">
              <Briefcase className="h-8 w-8 text-primary" />
              Experience
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="space-y-6">
            <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl">Data Engineer Intern</CardTitle>
                <CardDescription className="text-lg">Deep Matrix • May 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Developed and optimized data pipelines for processing large-scale datasets</li>
                  <li>Implemented ETL workflows using modern data engineering tools</li>
                  <li>Collaborated with cross-functional teams to deliver data-driven solutions</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl">Machine Learning Engineer Intern</CardTitle>
                <CardDescription className="text-lg">Prodigy Infotech • July 2024</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Built and deployed machine learning models for real-world applications</li>
                  <li>Conducted data analysis and feature engineering to improve model performance</li>
                  <li>Worked with deep learning frameworks including TensorFlow and PyTorch</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground flex items-center justify-center gap-3">
              <Code2 className="h-8 w-8 text-primary" />
              Projects
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Scientist Profile Analyzer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                  <li>Web scraping tool to extract scientist profiles from academic databases</li>
                  <li>Automated data collection and analysis pipeline</li>
                  <li>Built with Python and BeautifulSoup</li>
                </ul>
                <a href="https://github.com/prayash42/WebScrap_Research" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="w-full">
                    <Github className="mr-2 h-4 w-4" />
                    View on GitHub
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-xl text-primary">YouTube Chatbot (RAG)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                  <li>Retrieval-Augmented Generation chatbot for YouTube content</li>
                  <li>Integrated LangChain for context-aware responses</li>
                  <li>Implemented vector embeddings for efficient retrieval</li>
                </ul>
                <a href="https://github.com/Arupa08/Youtube_chatbot" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="w-full">
                    <Github className="mr-2 h-4 w-4" />
                    View on GitHub
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-xl text-primary">CrickPredict – IPL Score</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                  <li>Machine learning model to predict IPL cricket scores</li>
                  <li>Feature engineering on historical match data</li>
                  <li>Achieved high accuracy using ensemble methods</li>
                </ul>
                <a href="https://github.com/Arupa08/Cric_Predict" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="w-full">
                    <Github className="mr-2 h-4 w-4" />
                    View on GitHub
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground flex items-center justify-center gap-3">
              <Microscope className="h-8 w-8 text-primary" />
              Research Experience
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto"></div>
          </div>

          <Card className="border shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-card to-primary/5">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">
                MGMT Methylation Prediction in GBM (IDH-Wildtype)
              </CardTitle>
              <CardDescription className="text-lg">
                Manuscript in Preparation (70% Completed)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-3 text-muted-foreground">
                <li>Conducting radiomics-based research on Glioblastoma brain tumors</li>
                <li>Developing machine learning models to predict MGMT methylation status</li>
                <li>Analyzing MRI imaging features for biomarker identification</li>
                <li>Collaborating with medical professionals for clinical validation</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">Skills & Technologies</h2>
            <div className="w-16 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "Python", "C++", "C", "HTML", "CSS", "SQL",
              "TensorFlow", "PyTorch", "Scikit-learn",
              "MySQL", "MongoDB", "Deep Learning",
              "Data Science", "NLP", "Computer Vision", "GenAI",
              "Machine Learning", "Data Engineering", "Radiomics"
            ].map((skill) => (
              <Badge 
                key={skill} 
                variant="secondary" 
                className="px-4 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default border"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-primary/5 to-secondary/20">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">Get In Touch</h2>
            <div className="w-16 h-1 bg-primary mx-auto"></div>
            <p className="text-muted-foreground mt-4">
              I'd love to hear from you! Whether it's a project, opportunity, or just a chat.
            </p>
          </div>

          <Card className="shadow-lg border hover:shadow-xl transition-shadow">
            <CardContent className="p-8">
              <form 
                className="space-y-6"
                action={`mailto:gugulchanchal@gmail.com`}
                method="post"
                encType="text/plain"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Name</label>
                    <Input name="name" placeholder="Your name" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email</label>
                    <Input name="email" type="email" placeholder="your@email.com" required />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Message</label>
                  <Textarea name="message" placeholder="Your message..." rows={5} required />
                </div>
                <Button type="submit" size="lg" className="w-full shadow-lg hover:shadow-xl transition-shadow">
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href="mailto:gugulchanchal@gmail.com" className="text-primary hover:underline">
                      gugulchanchal@gmail.com
                    </a>
                  </div>
                  <div className="flex gap-4">
                    <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Linkedin className="h-5 w-5" />
                      </Button>
                    </a>
                    <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Github className="h-5 w-5" />
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-card border-t">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">
            © 2025 Arupa Das. Built with passion and curiosity.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
