import { MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function LocationSection() {
  const address = "1130 West Jefferson Street, Suite B & C, Franklin, IN 46131";
  const mapSrc = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(address)}`;

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4" data-testid="text-location-header">
            Find Us
          </h2>
          <div className="flex items-center justify-center gap-2 text-lg md:text-xl text-muted-foreground mb-4">
            <MapPin className="w-5 h-5 text-primary" />
            <p data-testid="text-address">
              1130 West Jefferson Street, Suite B & C, Franklin, IN 46131
            </p>
          </div>
          <p className="text-base md:text-lg text-foreground font-medium" data-testid="text-service-area">
            Proudly serving Franklin, Indianapolis, and communities within 100 miles
          </p>
        </div>
        
        <Card className="overflow-hidden">
          <iframe
            src={mapSrc}
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Kindercare USA Location"
            className="w-full h-[400px] md:h-[500px]"
            data-testid="iframe-map"
          />
        </Card>
      </div>
    </section>
  );
}
