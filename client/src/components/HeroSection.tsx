import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Award } from "lucide-react";
import heroImage from "@assets/generated_images/Bright_daycare_classroom_scene_6e08e402.png";

export default function HeroSection() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24 text-center">
        <h2 
          className="text-5xl md:text-7xl font-bold text-white mb-6" 
          data-testid="text-coming-soon-headline"
        >
          Coming Soon
        </h2>
        
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          <Badge variant="secondary" className="text-base py-2 px-4" data-testid="badge-licensed">
            <Shield className="w-4 h-4 mr-2" />
            Licensed & Insured
          </Badge>
          <Badge variant="secondary" className="text-base py-2 px-4" data-testid="badge-certified">
            <Award className="w-4 h-4 mr-2" />
            Certified Educators
          </Badge>
        </div>
        
        <div className="space-y-4 mb-8 text-white">
          <p className="text-lg md:text-xl leading-relaxed" data-testid="text-hero-description-1">
            Kindercare USA is opening its doors to provide exceptional childcare where every child 
            is nurtured, every milestone is celebrated, and every day is filled with joy and learning.
          </p>
          <p className="text-lg md:text-xl leading-relaxed" data-testid="text-hero-description-2">
            Our state-of-the-art facility in Franklin, Indiana offers a warm, safe environment 
            where children can play, learn, and grow under the guidance of caring, qualified educators.
          </p>
          <p className="text-lg md:text-xl font-semibold text-secondary" data-testid="text-service-radius">
            Proudly serving families within a 100-mile radius of Franklin, IN
          </p>
        </div>
        
        <Button 
          size="lg" 
          className="text-lg px-8 py-6"
          onClick={scrollToContact}
          data-testid="button-get-in-touch"
        >
          Get in Touch
        </Button>
      </div>
    </section>
  );
}
