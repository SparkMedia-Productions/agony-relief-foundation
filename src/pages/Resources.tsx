import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { BookOpen, Download, Headphones, Search, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const Resources = () => {
  return (
    <>
      <PageHeading
        heading="Resources & Blog"
        subheading="Knowledge is Power — Especially When You're in Pain"
        className="bg-yellow-50"
      >
        <BookOpen className="h-12 w-12 text-yellow-500" />
      </PageHeading>

      <Container className="py-12">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg mb-8">
            At Agony Relief Foundation, we believe that access to clear, compassionate, and culturally-aware information is a vital step toward healing.
          </p>
          <p className="text-lg mb-12">
            Our Resources & Blog section offers articles, guides, and tools to help you understand your condition, care for your well-being, and support others — whether you're living with Fibromyalgia, struggling with anxiety, or caring for a loved one with hidden pain.
          </p>

          {/* Latest Blog Posts */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-yellow-500 text-2xl">📰</span>
              <h2 className="text-2xl font-semibold">Latest Blog Posts</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 hover:border-yellow-300 transition">
                <Badge className="mb-3 bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Chronic Pain</Badge>
                <h3 className="text-xl font-medium mb-3">
                  <span className="text-yellow-500 mr-2">🔸</span>
                  Understanding Fibromyalgia: A Hidden Condition
                </h3>
                <p className="mb-4 text-slate-600">
                  Why it's more common than you think — and often misunderstood.
                </p>
                <Button variant="link" className="p-0">Read More →</Button>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 hover:border-yellow-300 transition">
                <Badge className="mb-3 bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Faith & Wellbeing</Badge>
                <h3 className="text-xl font-medium mb-3">
                  <span className="text-yellow-500 mr-2">🔸</span>
                  Mental Health in Faith Communities
                </h3>
                <p className="mb-4 text-slate-600">
                  Breaking the silence in churches, mosques, and places of worship.
                </p>
                <Button variant="link" className="p-0">Read More →</Button>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 hover:border-yellow-300 transition">
                <Badge className="mb-3 bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Support & Care</Badge>
                <h3 className="text-xl font-medium mb-3">
                  <span className="text-yellow-500 mr-2">🔸</span>
                  Caring Without Crashing: A Guide for Carers
                </h3>
                <p className="mb-4 text-slate-600">
                  Practical tips for looking after your own health while supporting others.
                </p>
                <Button variant="link" className="p-0">Read More →</Button>
              </div>

              <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 hover:border-yellow-300 transition">
                <Badge className="mb-3 bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Living Well</Badge>
                <h3 className="text-xl font-medium mb-3">
                  <span className="text-yellow-500 mr-2">🔸</span>
                  When Pain Doesn't Show: Living with an Invisible Illness
                </h3>
                <p className="mb-4 text-slate-600">
                  The emotional toll of being disbelieved — and how to protect your peace.
                </p>
                <Button variant="link" className="p-0">Read More →</Button>
              </div>
            </div>
          </div>

          {/* Free Downloads & Toolkits */}
          <div className="mb-16 bg-slate-50 p-8 rounded-lg">
            <div className="flex items-center gap-3 mb-6">
              <Download className="h-8 w-8 text-yellow-500" />
              <h2 className="text-2xl font-semibold">Free Downloads & Toolkits</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded-md shadow-sm border border-slate-200">
                <p className="font-medium">🧠 Mental Health Self-Care Checklist</p>
                <Button variant="ghost" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-1" /> Download
                </Button>
              </div>
              
              <div className="bg-white p-4 rounded-md shadow-sm border border-slate-200">
                <p className="font-medium">📓 Fibromyalgia: Questions to Ask Your GP</p>
                <Button variant="ghost" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-1" /> Download
                </Button>
              </div>
              
              <div className="bg-white p-4 rounded-md shadow-sm border border-slate-200">
                <p className="font-medium">🛑 Crisis Contacts & Safety Plan Template</p>
                <Button variant="ghost" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-1" /> Download
                </Button>
              </div>
              
              <div className="bg-white p-4 rounded-md shadow-sm border border-slate-200">
                <p className="font-medium">🏠 Well-being Tips for Home & Family Life</p>
                <Button variant="ghost" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-1" /> Download
                </Button>
              </div>
              
              <div className="bg-white p-4 rounded-md shadow-sm border border-slate-200">
                <p className="font-medium">🌿 Faith & Mental Health Reflection Guide</p>
                <Button variant="ghost" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-1" /> Download
                </Button>
              </div>
            </div>

            <Button>Download Resources →</Button>
          </div>

          {/* Podcasts & Videos */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Headphones className="h-8 w-8 text-yellow-500" />
              <h2 className="text-2xl font-semibold">Podcasts & Videos (Coming Soon)</h2>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-lg">
              <p className="mb-4">We're working on a series of honest, hopeful conversations featuring:</p>
              <ul className="space-y-2 mb-6">
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>People living with chronic pain and disability</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>Mental health advocates and faith leaders</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>Healthcare professionals and therapists</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>Pamela's personal reflections and lived wisdom</span>
                </li>
              </ul>
              <p className="text-center font-medium text-lg">
                🎤 Real stories. Real strength. Real solutions.
              </p>
            </div>
          </div>

          {/* Search By Theme */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Search className="h-8 w-8 text-yellow-500" />
              <h2 className="text-2xl font-semibold">Search By Theme</h2>
            </div>
            
            <p className="mb-4">Browse our resources by topic:</p>
            
            <div className="flex flex-wrap gap-2 mb-8">
              <Button variant="outline" className="rounded-full">Mental Health</Button>
              <Button variant="outline" className="rounded-full">Chronic Pain</Button>
              <Button variant="outline" className="rounded-full">Disability & Inclusion</Button>
              <Button variant="outline" className="rounded-full">Self-Care & Coping</Button>
              <Button variant="outline" className="rounded-full">Cultural & Faith-Based Support</Button>
              <Button variant="outline" className="rounded-full">Support for Carers</Button>
            </div>
            
            <div className="flex items-center">
              <Button>Explore All Topics →</Button>
            </div>
          </div>

          {/* Newsletter */}
          <div className="bg-yellow-50 p-8 rounded-lg text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Mail className="h-8 w-8 text-yellow-500" />
              <h2 className="text-2xl font-semibold">Want Articles Sent to Your Inbox?</h2>
            </div>
            <p className="mb-6">
              Subscribe to our newsletter for regular blog updates, tools, and community news.
            </p>
            <div className="flex max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Your email address" 
                className="rounded-r-none" 
              />
              <Button className="rounded-l-none">Subscribe Now →</Button>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
};

export default Resources;