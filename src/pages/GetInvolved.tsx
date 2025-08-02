import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Users, Heart, Building, Mail, HelpCircle } from "lucide-react";

const GetInvolved = () => {
  return (
    <>
      <PageHeading
        heading="Get Involved"
        subheading="Your Time, Voice, or Gift Can Change a Life"
        className="bg-yellow-50"
      >
        <Heart className="h-12 w-12 text-yellow-500" />
      </PageHeading>

      <Container className="py-12">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg mb-6">
            Agony Relief Foundation is built on compassion — and powered by community. Whether you have time to spare, a story to share, or a passion to fundraise, your involvement helps us reach more people living with mental ill health, chronic pain, and hidden disabilities.
          </p>
          <p className="text-lg mb-12 font-medium text-center">
            There's no act too small. Together, we are stronger.
          </p>

          {/* Volunteer With Us */}
          <div className="mb-16 bg-slate-50 p-8 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-8 w-8 text-yellow-500" />
              <h2 className="text-2xl font-semibold">Volunteer With Us</h2>
            </div>
            <p className="mb-6">
              We're always looking for dedicated, empathetic people to join our team of volunteers.
            </p>
            
            <h3 className="text-xl font-medium mb-3">Roles include:</h3>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <div className="bg-white p-4 rounded-md shadow-sm">
                <p className="font-medium">📞 Support Volunteers</p>
                <p className="text-slate-600 text-sm">Provide listening and signposting (remote or in person)</p>
              </div>
              <div className="bg-white p-4 rounded-md shadow-sm">
                <p className="font-medium">📚 Workshop Assistants</p>
                <p className="text-slate-600 text-sm">Help deliver events and set up learning spaces</p>
              </div>
              <div className="bg-white p-4 rounded-md shadow-sm">
                <p className="font-medium">💻 Admin & Communications</p>
                <p className="text-slate-600 text-sm">Assist with emails, phone follow-ups, or social media</p>
              </div>
              <div className="bg-white p-4 rounded-md shadow-sm">
                <p className="font-medium">🗣️ Lived Experience Ambassadors</p>
                <p className="text-slate-600 text-sm">Share your journey to inspire others</p>
              </div>
              <div className="bg-white p-4 rounded-md shadow-sm">
                <p className="font-medium">🤝 Outreach Volunteers</p>
                <p className="text-slate-600 text-sm">Connect with local groups, places of worship, or service providers</p>
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-md mb-6">
              <p className="mb-2">No clinical background needed — just kindness, reliability, and a willingness to learn.</p>
              <ul className="space-y-1">
                <li className="flex items-center gap-2">
                  <span className="text-green-600 font-bold">✅</span>
                  <span>Full training provided</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-600 font-bold">✅</span>
                  <span>Travel expenses covered (where applicable)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-600 font-bold">✅</span>
                  <span>Flexible hours</span>
                </li>
              </ul>
            </div>

            <Button className="w-full sm:w-auto">Apply to Volunteer →</Button>
          </div>

          {/* Fundraise for Us */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="h-8 w-8 text-yellow-500" />
              <h2 className="text-2xl font-semibold">Fundraise for Us</h2>
            </div>
            <p className="mb-6">
              Every pound you raise helps us deliver life-changing support.
            </p>

            <div className="bg-slate-50 p-6 rounded-lg mb-8">
              <h3 className="text-xl font-medium mb-3">You can:</h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>Organise a sponsored walk, coffee morning, or community event</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>Choose us as your charity for a birthday fundraiser or church collection</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>Launch a crowdfunding campaign for a specific programme</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>Partner with your school, office, or club to raise awareness and donations</span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-yellow-500">💡</span>
                <h3 className="text-lg font-medium">We'll support you every step of the way with:</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>Fundraising packs and materials</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>Promotion via our website and social media</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-500">•</span>
                  <span>Certificate of appreciation and public shoutouts!</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button>Start a Fundraiser →</Button>
              <Button variant="outline">Request a Fundraising Pack →</Button>
            </div>
          </div>

          {/* Corporate & Community Partnerships */}
          <div className="mb-16 bg-slate-50 p-8 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Building className="h-8 w-8 text-yellow-500" />
              <h2 className="text-2xl font-semibold">Corporate & Community Partnerships</h2>
            </div>
            <p className="mb-6">
              We welcome businesses, churches, schools, and other groups who want to:
            </p>

            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <span className="text-yellow-500">•</span>
                <span>Sponsor a workshop or resource</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-500">•</span>
                <span>Host a mental health awareness day</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-500">•</span>
                <span>Support inclusive practices in the workplace</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-500">•</span>
                <span>Match employee donations or create charity-of-the-year partnerships</span>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button>Partner With Us →</Button>
              <div className="flex items-center gap-2 mt-2">
                <Mail className="h-5 w-5 text-slate-600" />
                <a href="mailto:info@agonyrelieffoundation.com" className="text-blue-600 hover:underline">
                  info@agonyrelieffoundation.com
                </a>
              </div>
            </div>
          </div>

          {/* Not Sure Where to Start */}
          <div className="bg-yellow-50 p-8 rounded-lg text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <HelpCircle className="h-8 w-8 text-yellow-500" />
              <h2 className="text-2xl font-semibold">Not Sure Where to Start?</h2>
            </div>
            <p className="mb-6">
              Tell us a little about yourself and we'll suggest ways you can get involved.
            </p>
            <Button className="mx-auto">Get Involved Form →</Button>
          </div>
        </div>
      </Container>
    </>
  );
};

export default GetInvolved;