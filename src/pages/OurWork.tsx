import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Users, Brain, Shield, Globe, BookOpen, ArrowRight, CheckCircle } from "lucide-react";

const OurWork = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Work</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
            Supporting Minds. Empowering Lives.
          </p>
          <p className="text-lg text-white/80 max-w-4xl mx-auto">
            At Agony Relief Foundation, our work is rooted in compassion, community, and a belief that everyone 
            deserves access to mental and physical well-being — regardless of diagnosis, background, or circumstance. 
            We deliver education, therapy, advocacy, and practical support to individuals living with mental ill health, 
            chronic conditions such as Fibromyalgia, and physical disabilities across England.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Information, Advice & Support */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-charity-pink/10 rounded-full p-3">
                    <BookOpen className="h-6 w-6 text-charity-pink" />
                  </div>
                  <CardTitle className="text-charity-pink">1. Information, Advice & Support</CardTitle>
                </div>
                <CardDescription className="text-base">
                  We help people understand what they're going through — and what support is available.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4 font-medium">Our services include:</p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-pink mt-0.5 flex-shrink-0" />
                    <span>Mental health awareness training (online and face-to-face)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-pink mt-0.5 flex-shrink-0" />
                    <span>Workshops and seminars on managing emotional distress, chronic pain, and self-care</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-pink mt-0.5 flex-shrink-0" />
                    <span>Community outreach targeting marginalised, underrepresented, and isolated groups</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-pink mt-0.5 flex-shrink-0" />
                    <span>Signposting and referrals to trusted therapists, GPs, support networks, and crisis services</span>
                  </li>
                </ul>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>📍 Our outreach especially prioritises</strong> those who may not access traditional services — 
                    including ethnic minorities, disabled individuals, and people facing social exclusion.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Therapy & Emotional Support */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-charity-blue/10 rounded-full p-3">
                    <Brain className="h-6 w-6 text-charity-blue" />
                  </div>
                  <CardTitle className="text-charity-blue">2. Therapy & Emotional Support</CardTitle>
                </div>
                <CardDescription className="text-base">
                  We believe early intervention saves lives.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4 font-medium">We offer:</p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-blue mt-0.5 flex-shrink-0" />
                    <span>One-to-one and group support sessions facilitated by trained mental health professionals and peer mentors</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-blue mt-0.5 flex-shrink-0" />
                    <span>Counselling and therapeutic services, including CBT and trauma-informed care</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-blue mt-0.5 flex-shrink-0" />
                    <span>Holistic interventions — exploring pain management, resilience-building, and mental clarity</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-blue mt-0.5 flex-shrink-0" />
                    <span>Referral pathways to specialist organisations and NHS-approved therapy providers</span>
                  </li>
                </ul>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>🧠 We do not require a formal diagnosis to help.</strong> If you're in distress, we will listen and support you.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Awareness & Education */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-charity-cyan/10 rounded-full p-3">
                    <Globe className="h-6 w-6 text-charity-cyan" />
                  </div>
                  <CardTitle className="text-charity-cyan">3. Awareness & Education</CardTitle>
                </div>
                <CardDescription className="text-base">
                  We break the silence and tackle stigma.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4 font-medium">We raise public awareness through:</p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-cyan mt-0.5 flex-shrink-0" />
                    <span>Campaigns and events about mental health and hidden illnesses like Fibromyalgia</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-cyan mt-0.5 flex-shrink-0" />
                    <span>Online content, blogs, webinars, and podcasts</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-cyan mt-0.5 flex-shrink-0" />
                    <span>School and workplace workshops, helping others understand chronic pain, emotional fatigue, and how to support those affected</span>
                  </li>
                </ul>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>📣 Our goal</strong> is to create safe, informed, and understanding environments — everywhere from classrooms to care homes.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Disability Inclusion & Advocacy */}
            <Card className="hover-lift">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-charity-warm/10 rounded-full p-3">
                    <Shield className="h-6 w-6 text-charity-warm" />
                  </div>
                  <CardTitle className="text-charity-warm">4. Disability Inclusion & Advocacy</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Living with a physical disability or hidden condition shouldn't mean being left behind.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4 font-medium">We advocate for:</p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-warm mt-0.5 flex-shrink-0" />
                    <span>Accessible mental health services</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-warm mt-0.5 flex-shrink-0" />
                    <span>Partnerships with disability rights organisations</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-warm mt-0.5 flex-shrink-0" />
                    <span>Improved representation of people with chronic conditions in policy, healthcare, and employment</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-charity-warm mt-0.5 flex-shrink-0" />
                    <span>Campaigning for equal opportunities in education, housing, and work environments</span>
                  </li>
                </ul>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>♿ Because</strong> disability and dignity should never be mutually exclusive.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Culturally Competent Care */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-4xl mx-auto hover-lift">
            <CardHeader>
              <div className="flex items-center space-x-3 mb-4 justify-center">
                <div className="bg-charity-pink/10 rounded-full p-3">
                  <Users className="h-6 w-6 text-charity-pink" />
                </div>
                <CardTitle className="text-charity-pink text-center">5. Culturally Competent Care</CardTitle>
              </div>
              <CardDescription className="text-center text-base">
                We know that mental health support must be culturally aware and faith-sensitive. Many in our community 
                come from backgrounds where emotional pain is misunderstood or dismissed.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 font-medium text-center">That's why our approach:</p>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="bg-charity-pink/10 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-charity-pink" />
                  </div>
                  <p className="text-sm">Integrates faith perspectives without judgement</p>
                </div>
                <div className="text-center">
                  <div className="bg-charity-blue/10 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-charity-blue" />
                  </div>
                  <p className="text-sm">Provides non-clinical support for those mistrustful of formal systems</p>
                </div>
                <div className="text-center">
                  <div className="bg-charity-cyan/10 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <Users className="h-6 w-6 text-charity-cyan" />
                  </div>
                  <p className="text-sm">Builds peer networks that reflect lived experience</p>
                </div>
              </div>
              <div className="text-center">
                <p className="text-base text-charity-pink font-medium">
                  🤝 We meet people where they are — emotionally, spiritually, and culturally.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-warm text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">See How You Can Get Involved or Request Support</h2>
          <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
            Ready to take the next step? Whether you need support or want to help others, we're here for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-charity-pink hover:bg-white/90">
              <Link to="/get-support">
                Get Support
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-charity-pink">
              <Link to="/get-involved">
                Volunteer With Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-charity-pink">
              <Link to="/events">
                Attend an Event or Workshop
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurWork;