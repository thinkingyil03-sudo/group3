export default function HistoricalTimeline() {
  const events = [
    {
      year: "1948",
      title: "Nakba - Displacement",
      description:
        "Mass displacement of Palestinian Arabs during the Arab-Israeli conflict",
    },
    {
      year: "1967",
      title: "Six-Day War",
      description: "Israeli occupation of Palestinian territories begins",
    },
    {
      year: "1978",
      title: "Camp David Accords",
      description:
        "Peace treaty between Egypt and Israel, Palestinian question remains",
    },
    {
      year: "1987",
      title: "First Intifada",
      description: "Palestinian uprising against Israeli occupation",
    },
    {
      year: "1993",
      title: "Oslo Accords",
      description: "First direct negotiations between Israel and Palestinian Authority",
    },
    {
      year: "2000",
      title: "Second Intifada",
      description: "Major Palestinian uprising and armed conflict",
    },
  ];

  return (
    <section id="timeline" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Historical Timeline
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Key events in Palestinian history and the struggle for self-determination
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-primary/20"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {events.map((event, idx) => (
              <div key={idx} className={`flex ${idx % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                {/* Content */}
                <div className="w-1/2 px-6">
                  <div
                    className={`p-6 bg-card border border-border rounded-lg hover:border-primary transition-all duration-300 ${
                      idx % 2 === 0 ? "text-right" : "text-left"
                    }`}
                  >
                    <div className="text-sm font-semibold text-primary mb-2">
                      {event.year}
                    </div>
                    <h3 className="text-xl font-bold text-charcoal mb-2">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="w-0 flex justify-center relative z-10">
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg"></div>
                </div>

                {/* Empty space */}
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="mt-12 text-center">
          <button className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all duration-200">
            Explore Full History
          </button>
        </div>
      </div>
    </section>
  );
}
