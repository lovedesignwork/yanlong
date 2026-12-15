import { DimSum } from "@/components/DimSum";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";

export const metadata = pageMeta("/dim-sum");
export default function Lunch(){
  return <><JsonLd data={breadcrumbSchema([{name:"Home",path:"/"},{name:"Dim sum",path:"/dim-sum"}])}/><DimSum/></>
}
