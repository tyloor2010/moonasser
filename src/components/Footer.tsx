const Footer = () => {
  return (
    <footer className="relative py-8 border-t border-border bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Youssef Salama. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Crafted with passion and futuristic vibes
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
