import logoImage from "@assets/logo1_1763425785921.jpg";

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-900 border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 md:px-12 py-3 md:py-4">
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3">
          <img 
            src={logoImage} 
            alt="Giggles Grove Logo" 
            className="h-16 sm:h-20 md:h-28 w-auto mx-auto md:mx-0"
            data-testid="img-logo"
          />
          <div className="flex flex-col text-center md:text-left">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold flex flex-wrap justify-center md:justify-start" data-testid="text-business-name">
              <span className="text-gray-800">G</span>
              <span className="text-green-500">i</span>
              <span className="text-red-500">g</span>
              <span className="text-orange-500">g</span>
              <span className="text-green-600">l</span>
              <span className="text-yellow-500">e</span>
              <span className="text-pink-500">s</span>
              <span className="mr-2"></span>
              <span className="text-red-500">G</span>
              <span className="text-green-500">r</span>
              <span className="text-sky-500">o</span>
              <span className="text-blue-600">v</span>
              <span className="text-cyan-500">e</span>
            </h1>
            <p className="text-xs sm:text-sm md:text-base font-semibold flex gap-1 justify-center md:justify-start" data-testid="text-tagline">
              <span className="text-orange-500">PLAY.</span>
              <span className="text-orange-400">LEARN.</span>
              <span className="text-cyan-500">GROW</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
