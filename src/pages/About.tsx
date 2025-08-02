import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Target, Eye, Users, CheckCircle, ArrowRight } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Who We Are and Why We Exist
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Who We Are</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-6">
                Agony Relief Foundation is a registered charity (Charity No. 1212487) dedicated to preserving 
                and protecting the mental and physical health of individuals living in England. Founded through 
                lived experience and guided by empathy, we support people facing emotional distress, long-term 
                pain conditions like Fibromyalgia, and physical disabilities that impact everyday life.
              </p>
              <p className="text-lg leading-relaxed">
                We believe no one should feel alone, misunderstood, or unsupported — regardless of their 
                diagnosis, background, or journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Why We Exist */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover-lift">
              <CardHeader>
                <Target className="h-8 w-8 text-charity-pink mb-4" />
                <CardTitle className="text-charity-pink">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  To empower individuals affected by mental ill health, chronic conditions, and disabilities by:
                </CardDescription>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <li>• Providing information, advice, and therapeutic support</li>
                  <li>• Raising awareness about under-recognised conditions like Fibromyalgia</li>
                  <li>• Delivering training, workshops, and outreach to communities across England</li>
                  <li>• Advocating for inclusion, dignity, and accessible care</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardHeader>
                <Eye className="h-8 w-8 text-charity-blue mb-4" />
                <CardTitle className="text-charity-blue">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">A society where:</CardDescription>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Physical and mental well-being are prioritised equally</li>
                  <li>• People receive the support they need, when they need it</li>
                  <li>• Lived experiences are valued as much as clinical expertise</li>
                  <li>• Disability and difference are embraced, not excluded</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardHeader>
                <Heart className="h-8 w-8 text-charity-cyan mb-4" />
                <CardTitle className="text-charity-cyan">Why We Exist</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Agony Relief Foundation was born from the deeply personal story of our founder, Pamela, 
                  who endured over two decades of unexplained pain before receiving a diagnosis of Fibromyalgia. 
                  Her story of resilience and truth has become the foundation upon which our work is built.
                </CardDescription>
                <Button asChild variant="outline" className="mt-4 w-full">
                  <Link to="/founders-story">
                    Read Pamela's Story
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="bg-charity-pink/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Heart className="h-8 w-8 text-charity-pink" />
              </div>
              <h3 className="font-semibold mb-2">Compassion</h3>
              <p className="text-sm text-muted-foreground">We lead with empathy and never lose sight of the human behind the struggle.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-charity-blue/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-charity-blue" />
              </div>
              <h3 className="font-semibold mb-2">Integrity</h3>
              <p className="text-sm text-muted-foreground">We are accountable, transparent, and always uphold the trust placed in us.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-charity-cyan/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Eye className="h-8 w-8 text-charity-cyan" />
              </div>
              <h3 className="font-semibold mb-2">Insight</h3>
              <p className="text-sm text-muted-foreground">Our work is informed by lived experience, expert knowledge, and cultural awareness.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-charity-warm/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-charity-warm" />
              </div>
              <h3 className="font-semibold mb-2">Inclusion</h3>
              <p className="text-sm text-muted-foreground">We actively challenge exclusion and promote dignity, accessibility, and representation.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-charity-pink/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-charity-pink" />
              </div>
              <h3 className="font-semibold mb-2">Partnership</h3>
              <p className="text-sm text-muted-foreground">We believe in collaboration — with individuals, families, professionals, and communities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Support */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Who We Support</h2>
            <Card className="mb-8">
              <CardContent className="pt-6">
                <p className="text-lg mb-6">
                  Our services are open to anyone in England experiencing poor mental health, chronic pain, 
                  or physical disability — with a focus on reaching those who are often overlooked.
                </p>
                <p className="text-base mb-4 font-semibold">We are especially committed to serving:</p>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• People living with Fibromyalgia and other "invisible illnesses"</li>
                    <li>• Ethnic minority communities facing cultural barriers to care</li>
                    <li>• Refugees, asylum seekers, and those affected by trauma</li>
                  </ul>
                  <ul className="space-y-2">
                    <li>• LGBTQ+ individuals navigating mental health challenges</li>
                    <li>• Low-income or socio-economically disadvantaged groups</li>
                    <li>• Those who feel marginalised, misunderstood, or isolated</li>
                  </ul>
                </div>
                <p className="text-base mt-6 font-medium text-charity-pink">
                  We do not require a formal diagnosis to offer support — your lived experience matters.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Approach</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover-lift">
              <CardHeader>
                <CardTitle className="text-lg">Holistic & Inclusive</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We see the full person — not just the symptoms. Our services embrace emotional, 
                  physical, social, and spiritual well-being.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="text-center hover-lift">
              <CardHeader>
                <CardTitle className="text-lg">Community-Led</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We actively involve individuals with lived experience in shaping our programmes and priorities.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="text-center hover-lift">
              <CardHeader>
                <CardTitle className="text-lg">Collaborative</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We partner with other organisations, charities, health providers, and schools to create 
                  stronger, joined-up support networks.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="text-center hover-lift">
              <CardHeader>
                <CardTitle className="text-lg">Accessible</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Whether online or face-to-face, our support is open, safe, and adaptable to the 
                  diverse needs of our beneficiaries.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-warm text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Involved?</h2>
          <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
            Whether you need support, want to volunteer, or wish to donate, there are many ways to be part of our community.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-charity-pink hover:bg-white/90">
              <Link to="/get-support">Get Support</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-charity-pink">
              <Link to="/get-involved">Get Involved</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-charity-pink">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;