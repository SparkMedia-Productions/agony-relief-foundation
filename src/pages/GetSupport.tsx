import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { HeartHandshake, Phone, Mail, AlertTriangle } from "lucide-react";

const GetSupport = () => {
  return (
    <>
      <PageHeading
        heading="Get Support"
        subheading="You're Not Alone — We're Here to Help"
        className="bg-yellow-50"
      >
        <HeartHandshake className="h-12 w-12 text-yellow-500" />
      </PageHeading>

      <Container className="py-12">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg mb-8">
            Whether you're living with emotional distress, chronic pain, or a physical disability that's affecting your well-being — Agony Relief Foundation is here to support you.
          </p>
          <p className="text-lg mb-12">
            We understand that asking for help can be difficult, especially when your pain is invisible, misunderstood, or dismissed. That's why we offer a safe, inclusive, and judgment-free space to be heard, supported, and empowered.
          </p>

          {/* Who Can Access Support */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-yellow-500">📋</span> Who Can Access Support?
            </h2>
            <div className="bg-slate-50 p-6 rounded-lg">
              <p className="mb-3">Our services are open to anyone in England experiencing:</p>
              <ul className="list-disc pl-6 space-y-2 mb-6">
                <li>Mental health challenges (e.g. anxiety, depression, trauma, burnout)</li>
                <li>Long-term physical pain or fatigue (e.g. Fibromyalgia, ME/CFS)</li>
                <li>Disabilities or impairments that impact emotional well-being</li>
                <li>Isolation, stigma, or lack of access to care</li>
              </ul>
              <div className="bg-yellow-100 p-4 rounded-md">
                <p className="font-medium">You do not need a formal diagnosis.</p>
                <p className="font-medium">You do not need a referral.</p>
                <p className="font-medium">You do not need to suffer in silence.</p>
              </div>
            </div>
          </div>

          {/* How We Can Help */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-yellow-500">🤝</span> How We Can Help
            </h2>
            <p className="mb-4">Depending on your needs, we can provide:</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-5 rounded-lg">
                <p className="font-medium mb-2">🧠 One-to-One Emotional Support</p>
                <p className="text-slate-600">Online or in person consultations</p>
              </div>
              <div className="bg-slate-50 p-5 rounded-lg">
                <p className="font-medium mb-2">🗣️ Peer Support Groups</p>
                <p className="text-slate-600">For shared experience and solidarity</p>
              </div>
              <div className="bg-slate-50 p-5 rounded-lg">
                <p className="font-medium mb-2">📞 Signposting</p>
                <p className="text-slate-600">To trusted therapists, GPs, crisis lines, or rehabilitation services</p>
              </div>
              <div className="bg-slate-50 p-5 rounded-lg">
                <p className="font-medium mb-2">🧘 Wellness Resources</p>
                <p className="text-slate-600">Including mindfulness, pacing techniques, and pain management tips</p>
              </div>
              <div className="bg-slate-50 p-5 rounded-lg">
                <p className="font-medium mb-2">👩‍🏫 Workshops and Training</p>
                <p className="text-slate-600">To help you build resilience and understand your condition</p>
              </div>
              <div className="bg-slate-50 p-5 rounded-lg">
                <p className="font-medium mb-2">🧭 Crisis Navigation</p>
                <p className="text-slate-600">If you're feeling overwhelmed or at risk, we'll guide you to the right urgent support</p>
              </div>
            </div>
            <p className="mt-4 text-slate-700 italic">All support is confidential and led by trained professionals or lived-experience volunteers.</p>
          </div>

          {/* Support That Respects Your Identity */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-yellow-500">🌍</span> Support That Respects Your Identity
            </h2>
            <p className="mb-4">We understand that your background, faith, and culture shape how you experience pain and healing. That's why our support is:</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-lg flex items-center justify-center">
                <span className="font-medium">Culturally sensitive</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg flex items-center justify-center">
                <span className="font-medium">Trauma-informed</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg flex items-center justify-center">
                <span className="font-medium">Faith-respecting</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg flex items-center justify-center">
                <span className="font-medium">Non-judgemental</span>
              </div>
            </div>
            <p className="mt-4">
              We welcome everyone — including refugees, ethnic minorities, LGBTQ+ individuals, and people from disadvantaged or marginalised communities.
            </p>
          </div>

          {/* Safeguarding & Confidentiality */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-yellow-500">🔐</span> Safeguarding & Confidentiality
            </h2>
            <div className="bg-slate-50 p-6 rounded-lg">
              <p>
                Your safety is our priority. If you are in immediate danger or at risk of harm, we follow clear safeguarding procedures and may refer you to emergency services or specialist crisis teams. Outside of this, everything you share with us remains confidential.
              </p>
            </div>
          </div>

          {/* Request Support Now */}
          <div className="mb-12 bg-yellow-50 p-8 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-yellow-500">📨</span> Request Support Now
            </h2>
            <p className="mb-6">
              Fill out our confidential support form or get in touch by email or phone. One of our trained team members will respond within 3 working days.
            </p>
            <div className="space-y-4">
              <Button className="w-full md:w-auto">Request Support Form →</Button>
              <div className="flex items-center gap-2 mt-4">
                <Mail className="h-5 w-5 text-slate-600" />
                <a href="mailto:info@agonyrelieffoundation.com" className="text-blue-600 hover:underline">
                  info@agonyrelieffoundation.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-slate-600" />
                <a href="tel:+447376421921" className="text-blue-600 hover:underline">
                  +44 7376 421921
                </a>
                <span className="text-slate-500">(Mon–Fri, 10am–4pm)</span>
              </div>
            </div>
          </div>

          {/* Need Urgent Help */}
          <div className="bg-red-50 p-6 rounded-lg border border-red-200">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-red-700">
              <AlertTriangle className="h-5 w-5" />
              Need Urgent Help?
            </h2>
            <p className="mb-4">If you or someone you know is in crisis, please contact:</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <span className="font-medium">Samaritans (24/7):</span> 
                <a href="tel:116123" className="text-blue-600 hover:underline">116 123</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-medium">NHS 111</span> or your local A&E for emergencies
              </li>
              <li className="flex items-center gap-2">
                <span className="font-medium">Shout (Text Support):</span> Text "SHOUT" to 85258
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </>
  );
};

export default GetSupport;