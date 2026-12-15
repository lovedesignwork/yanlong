import { Directions } from "@/components/ThaiDirections";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
export const metadata = pageMeta("/contact", true);
export default function Page() {
  return (
    <section className="container-maison dining">
      <JsonLd
        data={breadcrumbSchema([
          { name: "หน้าแรก", path: "/th" },
          { name: "ติดต่อและจัดเลี้ยง", path: "/th/contact" },
        ])}
      />
      <p className="kicker">หยานหลง · ภัตตาคารจีน ภูเก็ต</p>
      <h1>ติดต่อและจัดเลี้ยง</h1>
      <Directions />
      <div className="form-panel thai-form">
        <ContactForm thai />
      </div>
    </section>
  );
}
