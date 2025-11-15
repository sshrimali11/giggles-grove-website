import logoImage from "@assets/Kindercare USA logo_1763237669057.jpg";

export default function Header() {
  return (
    <header className="bg-background border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <img 
            src={logoImage} 
            alt="Kindercare USA Logo" 
            className="h-16 md:h-20 w-auto"
            data-testid="img-logo"
          />
          <div className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-bold text-destructive flex items-center gap-2" data-testid="text-business-name">
              <span>Kindercare USA</span>
              <span className="text-2xl" data-testid="icon-usa-flag">🇺🇸</span>
            </h1>
            <p className="text-sm md:text-base italic text-muted-foreground font-normal" data-testid="text-tagline">
              Warm, safe, and engaging childcare in Franklin, Indiana.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
