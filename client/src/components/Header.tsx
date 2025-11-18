import logoImage from "@assets/logo1_1763425785921.jpg";

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-900 border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <img 
            src={logoImage} 
            alt="Giggles Grove Logo" 
            className="h-24 md:h-28 w-auto"
            data-testid="img-logo"
          />
          <div className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground" data-testid="text-business-name">
              Giggles Grove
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
