import { Navbar } from "@/components/Navbar";
import { BackgroundSwitcher } from "@/components/BackgroundSwitcher"; 

export const DefaultLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative flex flex-col min-h-screen w-full">
      <Navbar />
      <BackgroundSwitcher />
      <main className="container mx-auto max-w-7xl px-6 flex-grow pt-16 relative z-10">
        {children}
      </main>
    </div>
  );
};
