export default function Footer() {
  return (
    <footer className="bg-accent/50 border-t py-12">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center space-y-6">
          <div>
            <p className="text-base md:text-lg text-foreground font-medium mb-2" data-testid="text-footer-service-area">
              Serving Franklin, Indianapolis, and surrounding communities within a 100-mile radius
            </p>
            <p className="text-sm text-muted-foreground" data-testid="text-footer-address">
              1130 West Jefferson Street, Suite B & C, Franklin, IN 46131
            </p>
          </div>
          
          <div className="border-t pt-6">
            <p className="text-sm text-muted-foreground" data-testid="text-copyright">
              © 2025 Kindercare USA. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
