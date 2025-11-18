import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const contactFormSchema = z.object({
  parentName: z.string().min(1, "Parent/Guardian name is required"),
  childAge: z.string().optional(),
  phone: z.string().min(10, "Phone number is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const { toast } = useToast();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      parentName: "",
      childAge: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your interest. We'll contact you soon!",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again later.",
        variant: "destructive",
      });
      console.error("Contact form error:", error);
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact-section" className="py-16 md:py-24 bg-accent/30">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4" data-testid="text-contact-header">
            Contact Us Today
          </h2>
          <p className="text-base md:text-lg text-muted-foreground" data-testid="text-contact-subheader">
            Register your interest and we'll keep you updated on our opening
          </p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle data-testid="text-form-title">Get in Touch</CardTitle>
            <CardDescription data-testid="text-form-description">
              Fill out the form below and we'll reach out to you shortly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="parentName" data-testid="label-parent-name">
                    Parent/Guardian Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="parentName"
                    placeholder="John Doe"
                    {...form.register("parentName")}
                    data-testid="input-parent-name"
                  />
                  {form.formState.errors.parentName && (
                    <p className="text-sm text-destructive" data-testid="error-parent-name">
                      {form.formState.errors.parentName.message}
                    </p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="childAge" data-testid="label-child-age">Child's Age</Label>
                  <Input
                    id="childAge"
                    placeholder="e.g., 3 years"
                    {...form.register("childAge")}
                    data-testid="input-child-age"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone" data-testid="label-phone">
                    Phone Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    {...form.register("phone")}
                    data-testid="input-phone"
                  />
                  {form.formState.errors.phone && (
                    <p className="text-sm text-destructive" data-testid="error-phone">
                      {form.formState.errors.phone.message}
                    </p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" data-testid="label-email">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="parent@example.com"
                    {...form.register("email")}
                    data-testid="input-email"
                  />
                  {form.formState.errors.email && (
                    <p className="text-sm text-destructive" data-testid="error-email">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message" data-testid="label-message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your childcare needs..."
                  rows={4}
                  {...form.register("message")}
                  data-testid="input-message"
                />
              </div>
              
              <Button 
                type="submit" 
                size="lg" 
                className="w-full"
                disabled={contactMutation.isPending}
                data-testid="button-submit-form"
              >
                {contactMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
