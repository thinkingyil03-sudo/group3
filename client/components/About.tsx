export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Main about content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
                About Palestine AI
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Palestine AI is an advanced, AI-powered platform designed to
                  provide accurate, factual information about Palestinian history,
                  culture, and contemporary issues.
                </p>
                <p>
                  Our mission is to preserve and share Palestinian narratives,
                  grounded in historical evidence and primary sources, accessible
                  to researchers, students, and anyone seeking to understand
                  Palestinian perspectives.
                </p>
                <p>
                  Built with the latest AI technology, Palestine AI combines
                  machine learning with human expertise to deliver thoughtful,
                  well-sourced responses to complex historical and cultural
                  questions.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-cream border border-border rounded-lg text-center hover:border-primary transition-all">
                <div className="text-3xl font-bold text-primary mb-2">10K+</div>
                <p className="text-sm text-muted-foreground">Historical Documents</p>
              </div>
              <div className="p-6 bg-cream border border-border rounded-lg text-center hover:border-primary transition-all">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <p className="text-sm text-muted-foreground">Academic Sources</p>
              </div>
              <div className="p-6 bg-cream border border-border rounded-lg text-center hover:border-primary transition-all">
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="text-sm text-muted-foreground">Access Available</p>
              </div>
              <div className="p-6 bg-cream border border-border rounded-lg text-center hover:border-primary transition-all">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="text-sm text-muted-foreground">Source Cited</p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="border-t border-border pt-12">
            <h3 className="text-2xl font-bold text-charcoal mb-8">Our Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 bg-cream border border-border rounded-lg">
                <h4 className="font-bold text-charcoal mb-3 text-lg">Truthfulness</h4>
                <p className="text-muted-foreground text-sm">
                  We prioritize factual accuracy over ideology. All information is
                  verified against multiple sources.
                </p>
              </div>
              <div className="p-6 bg-cream border border-border rounded-lg">
                <h4 className="font-bold text-charcoal mb-3 text-lg">Respect</h4>
                <p className="text-muted-foreground text-sm">
                  We approach all perspectives with respect while maintaining
                  historical accuracy and truth.
                </p>
              </div>
              <div className="p-6 bg-cream border border-border rounded-lg">
                <h4 className="font-bold text-charcoal mb-3 text-lg">Accessibility</h4>
                <p className="text-muted-foreground text-sm">
                  Knowledge should be available to all. We make Palestinian history
                  accessible and understandable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
