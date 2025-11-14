import { Instagram, Facebook, Phone, MapPin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-rose-100/80 backdrop-blur-lg border-t border-rose-200 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Branding */}
        <div>
          <h2 className="text-3xl font-greatvibes text-rose-500">Tina Nail Arts</h2>
          <p className="text-rose-500 mt-2">
            Elegant Nails • Smooth Experience • Beauty in Every Detail
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-rose-600 mb-3">Contact</h3>
          <div className="space-y-2 text-rose-600">
            <p className="flex items-center gap-2">
              <Phone size={18} /> (813) 987-2267
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={18} />
              4941 E Busch Blvd Suite 160, Tampa, FL 33617
            </p>
          </div>
        </div>

    
      </div>

      {/* Divider */}
      <div className="border-t border-rose-200 mt-10 pt-6 text-center text-rose-500">
        <p>© {new Date().getFullYear()} Tina Nail Arts — All Rights Reserved</p>
        <p className=" text-sm text-rose-300">Made by Sho Duong</p>
      </div>
    </footer>
  );
}
