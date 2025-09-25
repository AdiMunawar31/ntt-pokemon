import Navbar from "./Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat text-white flex flex-col">
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36">
        <Navbar />
      </div>

      <main className="flex-grow flex justify-center items-start sm:items-center p-4 sm:p-6">
        <div className="glass-card w-full max-w-6xl p-4 sm:p-6 md:p-8 rounded-2xl">
          {children}
        </div>
      </main>
    </div>
  );
}
