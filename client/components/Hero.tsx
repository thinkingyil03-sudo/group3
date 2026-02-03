import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream to-background">
      {/* Flag background - positioned at bottom-left of middle area */}
      <div className="absolute -left-4 -bottom-12 flex items-end justify-start z-0 opacity-75">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F07992e20ba164b91bd2cd64d0ac02174%2F38b0d31180f048dba193c15cd48cd2a6?format=webp&width=800&height=1200"
          alt="Palestinian flag"
          className="h-auto w-auto max-h-80 md:max-h-[32rem]"
        />
      </div>

      {/* Map background - positioned at bottom-right of middle area */}
      <div className="absolute flex items-end justify-end z-0 opacity-75" style={{ right: "calc(-1rem + 151px)", bottom: "calc(-3rem + 49px)" }}>
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F07992e20ba164b91bd2cd64d0ac02174%2Fc31de7b4213e46eea4f5945c13543cdf?format=webp&width=800&height=1200"
          alt="Palestine map"
          className="h-auto w-auto max-h-80 md:max-h-[32rem]"
        />
      </div>

      {/* Content - centered in the middle */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full" style={{ fontFamily: "Inter, sans-serif" }}>
        <div className="space-y-6 md:space-y-8 text-center">
          {/* Main Title */}
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-tight whitespace-nowrap">
              Palestine <span className="text-primary">AI</span>
            </h1>
          </div>

          {/* Hero Image (small decorative) */}
          <img
            loading="lazy"
            src="https://cdn.builder.io/api/v1/image/assets%2F07992e20ba164b91bd2cd64d0ac02174%2Fc7f8d59dbb504736bfd5c65ca21d2b9e?format=webp&width=800&height=1200"
            alt="Olive branch decoration"
            style={{
              display: "block",
              width: "100%",
              maxWidth: "600px",
              height: "auto",
              objectFit: "contain",
              objectPosition: "center",
              marginTop: "20px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          />

          {/* Subtitle */}
          <div
            style={{
              color: "rgb(115, 115, 115)",
              maxWidth: "672px",
              margin: "32px auto 0",
              font: "400 20px/28px Gloock, serif",
            }}
          >
            An AI assistant specialized in Palestinian history, culture, and truth.
            Powered by trusted sources, historical documents, and knowledge preserved
            for generations.
          </div>

          {/* CTA Button */}
          <div className="flex gap-4 justify-center items-center pt-4 flex-wrap" style={{ fontFamily: "__Inter_d65c78, sans-serif" }}>
            <Link
              to="/chat"
              className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all duration-200 shadow-sm hover:shadow-md inline-block"
            >
              Start Chat
            </Link>
            <a
              href="#"
              className="px-8 py-4 border border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-200 inline-block"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Decorative accent line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-20"></div>
    </section>
  );
}
