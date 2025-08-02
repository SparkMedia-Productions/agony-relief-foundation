import { Link } from "react-router-dom";
import { Heart, Mail, MapPin, FileText } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Contact */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-charity-pink" />
              <span className="font-bold text-lg text-charity-pink">Agony Relief Foundation</span>
            </Link>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@agonyrelief.org.uk</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>London, United Kingdom</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span>Registered Charity No. 1212487</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-muted-foreground hover:text-charity-pink transition-colors">About Us</Link></li>
              <li><Link to="/our-work" className="text-muted-foreground hover:text-charity-pink transition-colors">Our Work</Link></li>
              <li><Link to="/get-support" className="text-muted-foreground hover:text-charity-pink transition-colors">Get Support</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-charity-pink transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="font-semibold mb-4">Get Involved</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/donate" className="text-muted-foreground hover:text-charity-pink transition-colors">Donate</Link></li>
              <li><Link to="/get-involved" className="text-muted-foreground hover:text-charity-pink transition-colors">Volunteer</Link></li>
              <li><Link to="/events" className="text-muted-foreground hover:text-charity-pink transition-colors">Events</Link></li>
              <li><Link to="/get-involved" className="text-muted-foreground hover:text-charity-pink transition-colors">Fundraise</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/resources" className="text-muted-foreground hover:text-charity-pink transition-colors">Blog & Articles</Link></li>
              <li><Link to="/founders-story" className="text-muted-foreground hover:text-charity-pink transition-colors">Founder's Story</Link></li>
              <li><Link to="/resources" className="text-muted-foreground hover:text-charity-pink transition-colors">Downloads</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Agony Relief Foundation. All rights reserved. Because No One Should Suffer in Silence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;