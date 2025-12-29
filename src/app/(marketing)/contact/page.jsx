import ContactForm from "@/components/contact/contactForm";
import Footer from "@/components/landing/footer";
import Navbar from "@/components/landing/navbar";

export const metadata = {
  title: "TrueRate | Contact",
};

export default function Home() {
  return (
    <div className="w-full h-screen bg-[#fffcf9] flex flex-col gap-20">
      <Navbar />
      <div className="flex-1 flex items-center justify-center bg-[#fffcf9] pb-20">
        <main className="w-full max-w-2xl px-4">
          <h1 className="text-4xl font-bold text-center mb-8 text-black">
            Get Started With TrueRate
          </h1>
          <ContactForm />
        </main>
      </div>
      <Footer />
    </div>
  );
}
