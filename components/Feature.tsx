import { EditorialImage } from "@/components/EditorialImage";

export function Feature() {
  return (
    <section style={{ padding: "140px 0", position: "relative" }}>
      <div className="container-maison">
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div className="kicker" style={{ marginBottom: 16 }}>
            Authentic Chinese Restaurant
          </div>
          <h2
            className="h2-section"
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 300,
              fontSize: 96,
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}
          >
            Authentic{" "}
            <em
              style={{
                fontStyle: "italic",
                color: "var(--aubergine)",
                fontWeight: 400,
              }}
            >
              Cantonese,
            </em>
            <br />
            in the heart of{" "}
            <em
              style={{
                fontStyle: "italic",
                color: "var(--aubergine)",
                fontWeight: 400,
              }}
            >
              Phuket Old Town.
            </em>
          </h2>
        </div>

        <div
          className="grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "center",
          }}
        >
          <div className="feature-copy" style={{ padding: "0 40px" }}>
            <h3
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: 56,
                lineHeight: 1.05,
                fontWeight: 400,
                marginBottom: 28,
                letterSpacing: "-0.01em",
              }}
            >
              Crisp skin, tender meat.
              <br />
              <span style={{ color: "var(--gold)" }}>
                Our Peking duck.
              </span>
            </h3>
            <p
              style={{
                fontSize: 19,
                lineHeight: 1.7,
                color: "var(--ink-soft)",
                marginBottom: 18,
                fontWeight: 300,
              }}
            >
              Yan Long Chinese Restaurant sits on the first floor of the
              Royal Phuket City Hotel, 154 Phang-Nga Road, near Phuket Old Town. Join us for a <a className="inline-link" href="/dim-sum">dim sum lunch</a> or gather around a whole roast duck for dinner.
            </p>
            <p
              style={{
                fontSize: 19,
                lineHeight: 1.7,
                color: "var(--ink-soft)",
                marginBottom: 18,
                fontWeight: 300,
              }}
            >
              Start with a piece of roast skin wrapped in a thin pancake. For the rest of the table, try honey-glazed char siu and whole grouper with sweet and sour sauce. <a className="inline-link" href="/menu">See dishes and prices</a>.
            </p>
            <div
              style={{
                marginTop: 32,
                paddingTop: 24,
                borderTop: "1px solid var(--line)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  fontSize: 22,
                  color: "var(--aubergine)",
                  fontWeight: 400,
                  marginBottom: 6,
                }}
              >
                Chinese Restaurant in Phuket Town
              </div>
              <div
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 10,
                  letterSpacing: "0.3em",
                  color: "var(--mute)",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Royal Phuket City Hotel · Phuket Old Town
              </div>
            </div>
          </div>
          <div
            className="gold-inset"
            style={{
              position: "relative",
              aspectRatio: "4 / 5",
              overflow: "hidden",
            }}
          >
            <EditorialImage
              src="/images/CU03_child_dimsum_P.jpg"
              alt="A young guest enjoying hand-folded dim sum at Yan Long, Phuket"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
