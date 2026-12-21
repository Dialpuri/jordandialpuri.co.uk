import CommandsPage from "../CommandsPage";
import StructuredData from "../../../components/StructuredData";
import { cootCommandsHead } from "../../../data/pages";
import { pageMetadata } from "../../../metadata";

export const metadata = pageMetadata(cootCommandsHead);

export default function CootCommandsRoute() {
  return (
    <>
      <StructuredData data={cootCommandsHead.structuredData} />
      <CommandsPage />
    </>
  );
}
