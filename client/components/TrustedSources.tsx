export default function TrustedSources() {
  const sources = [
    {
      title: "UN Documentation",
      description:
        "Official United Nations records, resolutions, and historical documentation about Palestine",
      icon: "📋",
    },
    {
      title: "Academic Research",
      description:
        "Peer-reviewed historical research from leading Middle Eastern studies institutions",
      icon: "🏫",
    },
    {
      title: "Historical Archives",
      description:
        "Preserved documents and archives from Palestinian heritage institutions",
      icon: "🏛️",
    },
    {
      title: "International Reports",
      description:
        "Comprehensive reports from international human rights and historical organizations",
      icon: "🌍",
    },
    {
      title: "Cultural Records",
      description:
        "Documentation of Palestinian culture, traditions, and historical narratives",
      icon: "🎭",
    },
    {
      title: "News Archives",
      description:
        "Historical news records and primary sources documenting key events",
      icon: "📰",
    },
  ];

  return (
    <section id="sources" className="py-16 md:py-24 bg-cream border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Trusted Sources
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our knowledge base draws from verified historical sources and
            academic research
          </p>
        </div>

        {/* Sources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sources.map((source, idx) => (
            <div
              key={idx}
              className="group p-6 bg-background border border-border rounded-lg hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              <div className="text-4xl mb-4">{source.icon}</div>
              <h3 className="text-xl font-bold text-charcoal mb-2 group-hover:text-primary transition-colors">
                {source.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {source.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-6">
            All responses include citations and source references
          </p>
          <button className="px-6 py-3 border border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-200">
            View All Sources
          </button>
        </div>
      </div>
    </section>
  );
}
