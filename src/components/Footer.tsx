const Footer = () => {
  return (
    <footer className="border-t bg-muted py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-2">
          <p className="text-foreground font-medium">
            © {new Date().getFullYear()} Confocal Microscopy Facility
          </p>
          <p className="text-muted-foreground">
            Indian Institute of Science, Bangalore
          </p>
          <p className="text-xs text-muted-foreground/70 mt-3">
            Website developed by Pooja Bhadauria
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
