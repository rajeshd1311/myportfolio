import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Mail, Linkedin, Twitter, MapPin } from "lucide-react";
import type { InsertContact } from "@shared/schema";

export default function ContactSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      return await apiRequest("POST", "/api/contacts", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message! I'll get back to you soon.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "mail.rajeshd1311@gmail.com",
      href: "mailto:mail.rajeshd1311@gmail.com",
      testId: "contact-email",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/rajesh-dutta-aipm1311",
      href: "https://www.linkedin.com/in/rajesh-dutta-aipm1311/",
      testId: "contact-linkedin",
    },
    {
      icon: Twitter,
      label: "Twitter",
      value: "@rajesh_dutta",
      href: "https://twitter.com/rajesh_dutta",
      testId: "contact-twitter",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Chennai, India",
      testId: "contact-location",
    },
  ];

  return (
    <section id="contact" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-display dark:text-foreground">Let's Build Something Amazing</h2>
          <p className="text-lg sm:text-xl text-muted-foreground dark:text-muted-foreground">
            Ready to discuss your next AI product challenge? Let's connect and explore opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="fade-in stagger-1">
            <h3 className="text-xl sm:text-2xl font-bold mb-6 font-display dark:text-foreground">Get In Touch</h3>
            <div className="space-y-4">
              {contactInfo.map((contact) => {
                const IconComponent = contact.icon;
                return (
                  <div key={contact.label} className="flex items-center gap-4" data-testid={contact.testId}>
                    <div className="w-12 h-12 bg-accent/10 dark:bg-accent/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="text-accent dark:text-accent text-xl w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground dark:text-foreground">{contact.label}</div>
                      {contact.href ? (
                        <a 
                          href={contact.href} 
                          className="text-muted-foreground hover:text-accent dark:text-muted-foreground dark:hover:text-accent transition-colors"
                          target={contact.href.startsWith('http') ? '_blank' : undefined}
                          rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <div className="text-muted-foreground dark:text-muted-foreground">{contact.value}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="fade-in stagger-2">
            <Card className="bg-card/80 dark:bg-card/80 backdrop-blur-sm border-border/50 dark:border-border/50 hover:border-primary/30 dark:hover:border-primary/30 transition-all duration-300">
              <CardContent className="p-4 sm:p-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground dark:text-foreground">Name</FormLabel>
                          <FormControl>
                            <Input 
                              {...field}
                              className="bg-input border-border dark:bg-input dark:border-border"
                              data-testid="contact-name-input"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground dark:text-foreground">Email</FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              {...field}
                              className="bg-input border-border dark:bg-input dark:border-border"
                              data-testid="contact-email-input"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground dark:text-foreground">Subject</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger 
                                className="bg-input border-border dark:bg-input dark:border-border"
                                data-testid="contact-subject-select"
                              >
                                <SelectValue placeholder="Select a topic" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="collaboration">Collaboration Opportunity</SelectItem>
                              <SelectItem value="consultation">Product Consultation</SelectItem>
                              <SelectItem value="speaking">Speaking Engagement</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground dark:text-foreground">Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field}
                              rows={4}
                              placeholder="Tell me about your project or opportunity..."
                              className="bg-input border-border dark:bg-input dark:border-border"
                              data-testid="contact-message-input"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      disabled={contactMutation.isPending}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90"
                      data-testid="contact-submit-button"
                    >
                      {contactMutation.isPending ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
