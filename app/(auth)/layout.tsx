export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a2744] to-[#2a3f6f] flex items-center justify-center p-4">
      {children}
    </div>
  );
}