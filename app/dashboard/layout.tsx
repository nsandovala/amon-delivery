export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="min-h-screen pt-20 px-8 bg-dashboard">
      {children}
    </section>
  );
}
