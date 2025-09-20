import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

interface ContactPerson {
  id: number;
  name: string;
  title: string;
  description: string;
  phone: string;
  email: string;
  image?: string;
}

interface ContactCardProps {
  person: ContactPerson;
}

const ContactCard = ({ person }: ContactCardProps) => {
  const handleCall = () => {
    window.open(`tel:${person.phone}`, '_self');
  };

  const handleEmail = () => {
    window.open(`mailto:${person.email}`, '_self');
  };

  return (
    <Card className="p-6 sm:p-8 bg-white border-2 border-red-100 hover:border-red-200 transition-all duration-300 shadow-lg hover:shadow-xl rounded-2xl hover:transform hover:scale-[1.02]">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
        {/* Profile Image with Frame */}
        <div className="flex-shrink-0">
          <div className="relative group">
            {/* Outer decorative frame */}
            <div className="absolute -inset-2 bg-gradient-to-r from-red-600 via-red-300 to-red-600 rounded-full opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
            
            {/* Inner frame */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gradient-to-br from-red-50 to-red-100">
              {person.image ? (
                <img 
                  src={person.image} 
                  alt={person.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-red-200 to-red-300 flex items-center justify-center">
                  <span className="text-2xl font-bold text-red-700">
                    {person.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
              )}
              
              {/* Inner shadow overlay */}
              <div className="absolute inset-0 rounded-full ring-2 ring-white/20 ring-inset"></div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-xl sm:text-2xl font-bold text-red-700 mb-1 leading-tight">
            {person.name}
          </h3>
          <p className="text-lg font-semibold text-gray-600 mb-2">
            {person.title}
          </p>
          {person.description && (
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">
              {person.description}
            </p>
          )}

          {/* Contact Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <Button
              onClick={handleCall}
              variant="default"
              className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 font-medium"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">{person.phone}</span>
            </Button>
            
            <Button
              onClick={handleEmail}
              variant="outline"
              className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 font-medium"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm">Email</span>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ContactCard;