import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="animate-fade-up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-border text-sm text-muted-foreground mb-6">
            Recent Software Engineering Graduate · Open to Opportunities
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 animate-fade-up animation-delay-200">
          Hi, I'm <span className="text-gradient">Nura Kemal Mohammed</span>
        </h1>

        <p className="text-xl md:text-2xl text-foreground/90 mb-6 font-heading animate-fade-up animation-delay-200">
          Software Engineer · AI Training · UI Design
        </p>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up animation-delay-400">
          Software Engineering graduate from Addis Ababa Science and Technology University.
          I build clean, user-focused software from React dashboards and REST integrations
          to thoughtful UI prototypes in Figma.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-up animation-delay-600">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-gradient-primary font-medium text-primary-foreground transition-all hover:shadow-glow hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border border-border font-medium text-foreground transition-all hover:bg-secondary"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
