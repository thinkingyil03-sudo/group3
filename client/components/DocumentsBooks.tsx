export default function DocumentsBooks() {
  const items = [
    {
      type: "Book",
      title: "My Promised Land",
      author: "Ari Shavit",
      description: "A narrative history of Israel and the Palestinian conflict",
      icon: "📚",
    },
    {
      type: "Document",
      title: "UN Resolution 242",
      author: "United Nations",
      description:
        "Security Council resolution on principles for Middle East peace",
      icon: "📄",
    },
    {
      type: "Book",
      title: "The Question of Palestine",
      author: "Edward W. Said",
      description: "Critical analysis of Palestinian identity and history",
      icon: "📚",
    },
    {
      type: "Document",
      title: "Oslo I Accords",
      author: "Israel & PLO",
      description: "Declaration of Principles on Israeli-Palestinian relations",
      icon: "📄",
    },
    {
      type: "Book",
      title: "Righteous Victims",
      author: "Benny Morris",
      description:
        "Comprehensive history of the Israeli-Palestinian conflict",
      icon: "📚",
    },
    {
      type: "Document",
      title: "Palestinian Declaration of Independence",
      author: "Palestinian National Council",
      description: "1988 declaration of the independent Palestinian State",
      icon: "📄",
    },
  ];

  return (
    <section id="documents" className="py-16 md:py-24 bg-cream border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Documents & Books
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Essential reading and primary sources for understanding Palestinian
            history and perspectives
          </p>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="group p-6 bg-background border border-border rounded-lg hover:border-primary hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{item.icon}</span>
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {item.type}
                </span>
              </div>

              <h3 className="text-lg font-bold text-charcoal mb-2 group-hover:text-primary transition-colors flex-1">
                {item.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4">
                {item.author}
              </p>

              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {item.description}
              </p>

              <button className="mt-4 text-primary font-semibold text-sm hover:underline">
                Learn More →
              </button>
            </div>
          ))}
        </div>

        {/* Library CTA */}
        <div className="mt-12 p-8 bg-primary text-primary-foreground rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-2">Digital Library</h3>
          <p className="mb-6 opacity-90">
            Access our comprehensive collection of Palestinian historical documents,
            books, and research materials
          </p>
          <button className="px-6 py-3 bg-primary-foreground text-primary font-semibold rounded-lg hover:opacity-90 transition-all duration-200">
            Open Library
          </button>
        </div>
      </div>
    </section>
  );
}
