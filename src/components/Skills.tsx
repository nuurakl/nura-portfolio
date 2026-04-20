import { Code, Database, GitBranch, Layout, Brain, Figma } from "lucide-react";

const skills = [
  {
    icon: Code,
    name: "Programming",
    description: "Java, C++, JavaScript — strong in OOP, data structures, and algorithms",
  },
  {
    icon: Layout,
    name: "Web Development",
    description: "React, HTML, CSS, REST APIs — building responsive, data-driven interfaces",
  },
  {
    icon: Database,
    name: "Databases",
    description: "MySQL and PostgreSQL — schema design, queries, and data modeling",
  },
  {
    icon: Figma,
    name: "UI Design",
    description: "Figma — prototyping, components, and high-fidelity user flows",
  },
  {
    icon: Brain,
    name: "Data & AI",
    description: "Tableau, Power BI, data visualization, and AI training workflows",
  },
  {
    icon: GitBranch,
    name: "Tools & Workflow",
    description: "Git & GitHub, Agile/Scrum, debugging, testing, and basic AWS/Azure",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-heading">
          Skills & Toolkit
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
          A blend of engineering fundamentals and design skills built throughout my degree,
          internship, and personal projects.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group p-6 rounded-xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-glow"
            >
              <skill.icon className="w-8 h-8 text-primary mb-4 transition-transform group-hover:scale-110" />
              <h3 className="text-lg font-semibold mb-2 font-heading">{skill.name}</h3>
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
