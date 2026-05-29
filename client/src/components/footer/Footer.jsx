import { Link } from "react-router-dom";
import NewsletterSubscribe from "./NewsletterSubscribe ";

export default function Footer() {
  return (
    <div className="container mx-auto px-4 md:px-10 pt-8">
      <div className="grid gap-10 row-gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-2">
          <a
            href="/"
            aria-label="Go home"
            className="inline-flex items-center"
          >
           
          </a>
          <div className="lg:max-w-sm">
            <p className="text-sm text-gray-800">
              You can generate accurate property descriptions, stunning images, and seamless browsing experience. Experience the future of real estate with RealEstateAI.
            </p>
          </div>
        </div>
        <div className="space-y-2">
          <span className="text-base font-bold tracking-wide text-gray-900">
            Stay Tuned
          </span>
          <p className="mt-4 text-sm text-gray-500">
            Sign up to get first crack at exclusive invoicing features!
          </p>
          <NewsletterSubscribe/>
        </div>
      </div>
      
      <div className="flex flex-col-reverse justify-between pt-5 pb-6 border-t lg:flex-row">
        <p className="text-sm text-gray-600">
          &copy; {new Date().getFullYear()} RealEstateAI. All rights reserved.
        </p>
        <p className="text-sm mt-2">
          AI-Powered Property | <a href="/privacy" className="text-[#a3a5a7] hover:text-gray-800"><Link to="/privacy">Privacy Policy</Link></a> | <a href="/terms" className="text-[#a3a5a7] hover:text-gray-800"><Link to="/term">Terms of Service</Link></a>
        </p>
      </div>
    </div>
  );
}