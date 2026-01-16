import Image from "next/image";
import Logo from "@/components/ui/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      
      {/* LEFT SIDE: Logo & Login Form */}
      <div className="flex flex-col justify-center items-center p-8 bg-white relative">
        <div className="w-full max-w-md space-y-8">
          {/* Logo Header */}
          <div className="flex justify-center mb-8">
            <Logo />
          </div>
          
          {/* The Login/Register Form appears here */}
          {children}
        </div>

        {/* Decorative background blob (Optional, from your original theme) */}
        <div className="absolute bottom-0 left-0 -translate-x-1/3 pointer-events-none" aria-hidden="true">
          <div className="h-80 w-80 rounded-full bg-blue-500 opacity-20 blur-[100px]"></div>
        </div>
      </div>

      {/* RIGHT SIDE: Ice Bath Image (Fixed Path) */}
      <div className="hidden lg:block relative bg-gray-900">
        <Image
          src="/images/ice-bath.jpg"  // 👈 CORRECTED PATH (No import needed)
          alt="Recovery Session"
          fill
          className="object-cover opacity-60"
          priority
        />
        
        {/* Welcome Text Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white text-center p-12 max-w-lg">
            <h2 className="text-4xl font-serif font-bold mb-6">
              Welcome to Chill Thrive
            </h2>
            <p className="text-lg text-gray-200">
              Recover faster, perform better. Manage your appointments and wellness journey.
            </p>
          </div>
        </div>
      </div>
      
    </div>
  );
}