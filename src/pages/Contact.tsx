import ContactCard from "@/components/ContactCard";
import DecorativeElements from "@/components/DecorativeElements";

const contactPersons = [
  {
    id: 1,
    name: "Mohammad Maulana Alfara Salim",
    title: "Frontend Developer",
    description: "UI/UX Designer, Video Editor",
    phone: "+62 812-8446-1122",
    email: "maulanaalfara38@gmail.com",
    image: null // Frame akan menampilkan inisial jika tidak ada foto
  },
  {
    id: 2,
    name: "Jean Richnerd Rantabarastrajaga", 
    title: "Backend Developer",
    description: "AI Engineer and Researcher",
    phone: "+62 812-3566-7629",
    email: "baratrahjaga@gmail.com",
    image: null // Frame akan menampilkan inisial jika tidak ada foto
  },
  {
    id: 3,
    name: "Muhammad Arifin M, Pd.",
    title: "Guru Pembimbing",
    description: "", // Kosong sesuai gambar
    phone: "+62 813-5779-0129", 
    email: "arifin@smktelkom-mlg.sch.id",
    image: null // Frame akan menampilkan inisial jika tidak ada foto
  }
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-red-50 relative overflow-hidden">
      <DecorativeElements />
      
      <div className="relative z-10 container mx-auto px-4 py-8 sm:py-16">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="mb-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-red-700 mb-4 tracking-tight">
              SiRANA
            </h1>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-red-600 mb-6">
              contact
            </h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-red-600">
              person
            </h3>
          </div>
          
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto mb-8"></div>
          
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Hubungi tim SiRANA untuk informasi lebih lanjut tentang layanan kami
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-8 sm:gap-10">
            {contactPersons.map((person, index) => (
              <div 
                key={person.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <ContactCard person={person} />
              </div>
            ))}
          </div>
        </div>

        {/* Footer dengan URL sesuai gambar */}
        <div className="text-center mt-16 sm:mt-20">
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto mb-6"></div>
          <p className="text-sm text-gray-500">
            <span className="text-red-700 font-semibold">SiRANA</span> - Sistem Informasi Rangking Nilai Akhir
          </p>
          <a 
            href="https://sirana.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-red-600 hover:text-red-700 transition-colors duration-300 mt-2 inline-block hover:underline"
          >
            https://sirana.vercel.app/
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;