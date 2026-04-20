import { ExternalLink } from "lucide-react";
import projectBus from "@/assets/project-bus-system.png";

const projects = [
  {
    title: "Public Bus System",
    description: "An accessible, multilingual public transit interface designed for an HCI final project. Features route selection, real-time seat availability, ETA tracking, and voice assistance.",
    image: projectBus,
    tags: ["Figma", "HCI", "Accessibility"],
    figmaUrl: "https://www.figma.com/proto/yKUINA0Si0hGakQNcB9pRH/HCI-Final-Project?node-id=74-1244&starting-point-node-id=78%3A2536&t=cyEIOiHOFIYLJrIw-1",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-heading">
          Featured Projects
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
          UI design projects crafted in Figma from concept to high-fidelity prototypes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-md mx-auto md:max-w-none">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-xl overflow-hidden border border-border bg-gradient-card transition-all duration-300 hover:border-primary/30 hover:shadow-glow flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold mb-2 font-heading">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {project.figmaUrl && (
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    View Prototype in Figma
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
