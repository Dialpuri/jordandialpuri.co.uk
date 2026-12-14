import PresentationsPage from "../../PresentationsPage";
import StructuredData from "../../components/StructuredData";
import { presentationsHead } from "../../data/pages";
import { pageMetadata } from "../../metadata";

export const metadata = pageMetadata(presentationsHead);

export default function PresentationsRoute() {
  return (
    <>
      <StructuredData data={presentationsHead.structuredData} />
      <PresentationsPage />
    </>
  );
}
