import { Mail } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
          Let's Connect
        </h2>
        <p className="text-muted-foreground mb-10">
          I'm actively looking for entry-level software engineering roles. If you're hiring
          or want to chat about a project, I'd love to hear from you.
        </p>

        <div className="flex items-center justify-center">
          <a
            href="mailto:znunukemal@gmail.com"
            className="flex items-center gap-2 px-5 py-3 rounded-lg border border-border text-foreground transition-all hover:bg-secondary hover:border-primary/30"
          >
            <Mail className="w-4 h-4" />
            znunukemal@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
