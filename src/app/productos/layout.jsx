import Navbar from "@/components/Navbar";

export default function ProductLayout({ children }) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar variant="light" />
      {children}
    </div>
  );
}
