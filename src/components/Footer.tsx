const Footer = () => {
  return (
    <footer className="relative py-10 border-t border-border/30 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          <p className="font-handwritten text-xl text-primary" style={{ transform: "rotate(-2deg)" }}>
            the story continues...
          </p>
          <p className="text-muted-foreground/40 text-xs">
            © {new Date().getFullYear()} Mohamed Nasser — Built with curiosity.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
