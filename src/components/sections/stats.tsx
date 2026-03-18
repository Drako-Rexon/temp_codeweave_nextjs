
export function Stats() {
  const stats = [
    { label: "Projects Completed", value: "250+" },
    { label: "Happy Clients", value: "120+" },
    { label: "Lines of Code", value: "1.2M+" },
    { label: "Coffee Consumed", value: "∞" },
  ];

  return (
    <section className="w-full py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold tracking-tighter">{stat.value}</div>
              <div className="text-sm md:text-base opacity-80 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
