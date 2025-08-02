import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Calendar, Heart, Users, Newspaper, ArrowRight, Quote } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Because No One Should Suffer in Silence
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Supporting mental health, physical well-being, and disability inclusion — inspired by lived experience, 
              delivered with compassion, and grounded in community.
            </p>
            <p className="text-lg mb-12 text-white/80 max-w-3xl mx-auto">
              At Agony Relief Foundation, we are committed to preserving and protecting the mental and physical 
              health of people across England. Whether you're facing emotional distress, living with a long-term 
              condition like Fibromyalgia, or seeking support for a loved one — we are here to help. We offer a 
              lifeline through information, therapy, outreach, advocacy, and education.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Button asChild size="lg" className="bg-white text-charity-pink hover:bg-white/90">
                <Link to="/get-support">
                  <Brain className="mr-2 h-5 w-5" />
                  Request Support
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-charity-pink">
                <Link to="/events">
                  <Calendar className="mr-2 h-5 w-5" />
                  Register for Events
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-charity-warm hover:bg-charity-warm/90">
                <Link to="/donate">
                  <Heart className="mr-2 h-5 w-5" />
                  Donate Now
                </Link>
              </Button>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-charity-pink">
                <Link to="/get-involved">
                  <Users className="mr-2 h-5 w-5" />
                  Become a Volunteer
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-charity-pink">
                <Link to="/resources">
                  <Newspaper className="mr-2 h-5 w-5" />
                  Subscribe to Newsletter
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Founder's Story */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Quote className="h-6 w-6 text-charity-pink" />
                  <CardTitle className="text-charity-pink">Founder's Story</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <blockquote className="text-muted-foreground italic mb-4">
                  "There are conditions many of us don't even know exist… I spent years in pain, 
                  misunderstood, and misdiagnosed. But finding the truth saved my life — and now I 
                  want to help others find theirs."
                </blockquote>
                <p className="font-semibold mb-4">— Pamela, Founder</p>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/founders-story">
                    Read Pamela's Story
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* What We Do */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Heart className="h-6 w-6 text-charity-blue" />
                  <CardTitle className="text-charity-blue">What We Do</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  We provide mental health support, awareness training, therapy referrals, and community 
                  outreach for individuals facing mental and physical challenges.
                </CardDescription>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/our-work">
                    Learn More About Our Work
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Our Partners */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Users className="h-6 w-6 text-charity-cyan" />
                  <CardTitle className="text-charity-cyan">Our Partners</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  We proudly work with a growing network of health professionals, disability advocates, 
                  and community organisations to deliver meaningful change.
                </CardDescription>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/about">
                    Meet Our Partners
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Blog Highlights */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Latest from Our Blog</h2>
            <p className="text-muted-foreground">Stay informed with our latest articles and resources</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="hover-lift">
              <CardHeader>
                <CardTitle>Understanding Fibromyalgia: A Hidden Condition</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Learn about this often misunderstood condition that affects millions, 
                  and how to get the support you need.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="hover-lift">
              <CardHeader>
                <CardTitle>Tips for Mental Resilience in Uncertain Times</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Practical strategies for maintaining your mental health during challenging periods.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/resources">
                Visit Blog
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Charity Info Bar */}
      <section className="bg-charity-pink text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            <span className="font-semibold">Registered Charity No. 1212487</span> • 
            Supporting communities across England with compassion and dignity
          </p>
        </div>
      </section>
    </div>
  );
};

export default Index;
