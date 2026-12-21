import OverviewPage from "./OverviewPage";
import StructuredData from "../../components/StructuredData";
import { cootOverviewHead } from "../../data/pages";
import { pageMetadata } from "../../metadata";

export const metadata = pageMetadata(cootOverviewHead);

export default function CootOverviewRoute() {
  return (
    <>
      <StructuredData data={cootOverviewHead.structuredData} />
      <OverviewPage />
    </>
  );
}
