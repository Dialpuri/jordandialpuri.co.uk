import App from "../App";
import StructuredData from "../components/StructuredData";
import { homeHead } from "../data/pages";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata(homeHead);

export default function HomeRoute() {
  return (
    <>
      <StructuredData data={homeHead.structuredData} />
      <App />
    </>
  );
}
