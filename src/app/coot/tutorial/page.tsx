import TutorialPage from "../TutorialPage";
import StructuredData from "../../../components/StructuredData";
import { cootTutorialHead } from "../../../data/pages";
import { pageMetadata } from "../../../metadata";

export const metadata = pageMetadata(cootTutorialHead);

export default function CootTutorialRoute() {
  return (
    <>
      <StructuredData data={cootTutorialHead.structuredData} />
      <TutorialPage />
    </>
  );
}
