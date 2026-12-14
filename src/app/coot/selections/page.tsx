import SelectionsPage from "../SelectionsPage";
import StructuredData from "../../../components/StructuredData";
import { cootSelectionsHead } from "../../../data/pages";
import { pageMetadata } from "../../../metadata";

export const metadata = pageMetadata(cootSelectionsHead);

export default function CootSelectionsRoute() {
  return (
    <>
      <StructuredData data={cootSelectionsHead.structuredData} />
      <SelectionsPage />
    </>
  );
}
