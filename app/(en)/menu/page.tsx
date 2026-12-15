import { pageMeta } from "@/lib/seo";
import { Collection } from "@/components/Collection";
import { Reserve } from "@/components/Reserve";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, menuSchema } from "@/lib/seo";

export const metadata = pageMeta("/menu");

export default function MenuPage() {
  return (
    <>
      <JsonLd
        data={[
          menuSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Menu", path: "/menu" },
          ]),
        ]}
      />
      <section style={{ padding: "120px 0 60px" }}>
        <div className="container-maison" style={{ textAlign: "center" }}>
          <div
            className="kicker"
            style={{
              marginBottom: 20,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: 44,
                height: 1,
                background: "var(--gold)",
              }}
            />
            Our Menu
            <span
              style={{
                display: "inline-block",
                width: 44,
                height: 1,
                background: "var(--gold)",
              }}
            />
          </div>
          <h1
            className="h1-hero"
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 300,
              fontSize: 112,
              lineHeight: 0.96,
              letterSpacing: "-0.025em",
              color: "var(--ink)",
              maxWidth: 1100,
              margin: "0 auto",
            }}
          >
            Our{" "}
            <em
              style={{
                fontStyle: "italic",
                color: "var(--aubergine)",
                fontWeight: 400,
              }}
            >
              Chinese
            </em>{" "}
            <span style={{ color: "var(--gold)" }}>menu</span>
            {" "}<br />
            in Phuket Town.
          </h1>
          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 11,
              color: "var(--mute)",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              marginTop: 24,
              fontWeight: 500,
            }}
          >
            — Food Well Told —
          </div>
          <p
            style={{
              maxWidth: 680,
              margin: "32px auto 0",
              fontSize: 19,
              fontStyle: "italic",
              color: "var(--ink-soft)",
              lineHeight: 1.7,
              fontWeight: 300,
            }}
          >
            Choose from six signature dishes below. The full menu is available at the restaurant. For <a className="inline-link" href="/dim-sum">dim sum</a>, join us between 11:00 and 14:00. For a <a className="inline-link" href="/rooms">family banquet</a>, ask about group menus and advance orders.
          </p>
        </div>
      </section>

      <Collection
        heading={
          <>
            Six{" "}
            <em
              style={{
                fontStyle: "italic",
                color: "var(--aubergine)",
                fontWeight: 400,
              }}
            >
              signatures,
            </em>
            <br />
            from one kitchen.
          </>
        }
        note="A selection from our printed menu — Cantonese and Peking traditions served from the first floor of the Royal Phuket City Hotel in Phuket Old Town."
      />

      <Reserve />
    </>
  );
}
