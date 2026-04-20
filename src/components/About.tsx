import { GraduationCap, Briefcase } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-heading">
          About Me
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          A recent Software Engineering graduate passionate about building software that
          balances solid engineering with great user experience.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-gradient-card border border-border">
            <GraduationCap className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold mb-2 font-heading">Education</h3>
            <p className="text-sm font-medium mb-1">B.Sc. in Software Engineering</p>
            <p className="text-sm text-muted-foreground mb-1">
              Addis Ababa Science and Technology University
            </p>
            <p className="text-sm text-muted-foreground">
              Jun 2021 – Jun 2025 · GPA 3.18 · 185 credits
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Thesis: <span className="text-foreground/80">Easetenant:a tenant management system</span>
            </p>
          </div>

          <div className="p-6 rounded-xl bg-gradient-card border border-border">
            <Briefcase className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold mb-2 font-heading">Experience</h3>
            <p className="text-sm font-medium mb-1">Data Visualisation Intern</p>
            <p className="text-sm text-muted-foreground mb-1">
              Mella Communications Technology
            </p>
            <p className="text-sm text-muted-foreground mb-3">Jul 2024 – Oct 2024</p>
            <p className="text-sm text-muted-foreground">
              Built interactive dashboards in React, integrated REST APIs for real-time
              data, and turned complex datasets into clear, actionable insights.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
