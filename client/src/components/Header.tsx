import logoImage from "@assets/generated_images/Kindercare_USA_logo_design_f17e2cfa.png";
import usaFlagImage from "@assets/generated_images/USA_flag_icon_20e15490.png";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950 dark:to-blue-950 border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <img 
            src={logoImage} 
            alt="Kindercare USA Logo" 
            className="h-16 md:h-20 w-auto"
            data-testid="img-logo"
          />
          <div className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2" data-testid="text-business-name">
              <span className="bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">KINDERCARE USA</span>
              <span className="inline-block rounded-md bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950 dark:to-blue-950 p-1">
                <img 
                  src={usaFlagImage} 
                  alt="USA Flag" 
                  className="h-6 w-6 md:h-8 md:w-8 mix-blend-multiply dark:mix-blend-lighten" 
                  data-testid="img-usa-flag"
                />
              </span>
            </h1>
            <p className="text-sm md:text-base italic text-foreground/70 font-normal" data-testid="text-tagline">
              Warm, safe, and engaging childcare in Franklin, Indiana.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
