import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Clock, Heart, Users } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Reach Out — We're Listening.
          </p>
          <p className="text-lg text-white/80 max-w-4xl mx-auto mt-6">
            Whether you need support, want to get involved, or simply have a question, we'd love to hear from you. 
            At Agony Relief Foundation, no message is ever ignored, and every voice matters.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* General Enquiries */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-charity-pink/10 rounded-full p-3">
                    <Mail className="h-6 w-6 text-charity-pink" />
                  </div>
                  <CardTitle className="text-charity-pink">General Enquiries</CardTitle>
                </div>
                <CardDescription>
                  Have a question about our services, workshops, or partnerships?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">info@agonyrelieffoundation.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">+44 7376 421921</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Mon–Fri, 10:00am–4:00pm</span>
                </div>
              </CardContent>
            </Card>

            {/* Support Requests */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-charity-blue/10 rounded-full p-3">
                    <Heart className="h-6 w-6 text-charity-blue" />
                  </div>
                  <CardTitle className="text-charity-blue">Support Requests</CardTitle>
                </div>
                <CardDescription>
                  Need emotional or practical support for yourself or someone else?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">info@agonyrelieffoundation.com</span>
                </div>
                <Button asChild variant="outline" className="w-full">
                  <a href="#contact-form">Fill Out Support Request Form</a>
                </Button>
              </CardContent>
            </Card>

            {/* Partnerships & Press */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-charity-cyan/10 rounded-full p-3">
                    <Users className="h-6 w-6 text-charity-cyan" />
                  </div>
                  <CardTitle className="text-charity-cyan">Partnerships & Press</CardTitle>
                </div>
                <CardDescription>
                  To collaborate, co-host an event, or request a media interview
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">info@agonyrelieffoundation.com</span>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    For urgent press inquiries, please email us directly with "PRESS" in the subject line.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Location */}
          <Card className="mb-12">
            <CardHeader>
              <div className="flex items-center space-x-3 mb-4">
                <MapPin className="h-6 w-6 text-charity-pink" />
                <CardTitle className="text-charity-pink">Our Location</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-base mb-2"><strong>Based in London, United Kingdom</strong></p>
                  <p className="text-muted-foreground">
                    We serve communities across England through hybrid delivery (in-person and online). 
                    Please contact us to arrange any visits.
                  </p>
                </div>
                <div className="space-y-2">
                  <Button asChild variant="outline" className="w-full">
                    <a href="#newsletter">Subscribe to our Newsletter</a>
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Stay connected with our community updates
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Quick Contact Form</h2>
            <p className="text-muted-foreground">
              Prefer to message us directly? Complete the form below and we'll respond within 2–3 working days.
            </p>
          </div>

          <Card>
            <CardContent className="pt-6">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input id="name" placeholder="Your full name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Contact</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Please select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="support">Request Support</SelectItem>
                      <SelectItem value="volunteer">Volunteer Enquiry</SelectItem>
                      <SelectItem value="partnership">Partnership/Collaboration</SelectItem>
                      <SelectItem value="press">Press/Media Enquiry</SelectItem>
                      <SelectItem value="general">General Question</SelectItem>
                      <SelectItem value="feedback">Feedback</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Please tell us how we can help you..." 
                    className="min-h-[120px]" 
                    required 
                  />
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Your privacy matters:</strong> All information shared with us is treated confidentially. 
                    If you are in immediate danger or crisis, please contact emergency services or our crisis contacts below.
                  </p>
                </div>

                <Button type="submit" size="lg" className="w-full bg-charity-pink hover:bg-charity-pink/90">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-destructive">Need Urgent Help?</h2>
            <p className="text-muted-foreground">
              If you or someone you know is in crisis, please contact:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="border-destructive/20">
              <CardHeader>
                <CardTitle className="text-destructive text-center">Samaritans</CardTitle>
                <CardDescription className="text-center">24/7 Support</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-destructive mb-2">116 123</p>
                <p className="text-sm text-muted-foreground">Free to call from any phone</p>
              </CardContent>
            </Card>

            <Card className="border-destructive/20">
              <CardHeader>
                <CardTitle className="text-destructive text-center">NHS 111</CardTitle>
                <CardDescription className="text-center">Medical Emergencies</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-destructive mb-2">111</p>
                <p className="text-sm text-muted-foreground">Or visit your local A&E</p>
              </CardContent>
            </Card>

            <Card className="border-destructive/20">
              <CardHeader>
                <CardTitle className="text-destructive text-center">Shout</CardTitle>
                <CardDescription className="text-center">Text Support</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-lg font-bold text-destructive mb-2">Text "SHOUT" to</p>
                <p className="text-2xl font-bold text-destructive mb-2">85258</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Voice */}
      <section className="py-12 gradient-warm text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Your Voice is Valued</h2>
          <p className="text-white/90 max-w-2xl mx-auto">
            We welcome feedback, suggestions, and stories from our community. Whether you're a beneficiary, 
            volunteer, or visitor — you are part of our journey.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;