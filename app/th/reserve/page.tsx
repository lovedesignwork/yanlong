import { Directions } from "@/components/ThaiDirections";
import { BookingForm } from "@/components/BookingForm";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
export const metadata = pageMeta("/reserve", true);
export default function Page() {
  return (
    <section className="container-maison dining">
      <JsonLd
        data={breadcrumbSchema([
          { name: "หน้าแรก", path: "/th" },
          { name: "จองโต๊ะที่หยานหลง", path: "/th/reserve" },
        ])}
      />
      <p className="kicker">หยานหลง · ภัตตาคารจีน ภูเก็ต</p>
      <h1>จองโต๊ะที่หยานหลง</h1>
      <Directions />
      <div className="form-panel thai-form">
        <BookingForm thai />
      </div>
    </section>
  );
}
