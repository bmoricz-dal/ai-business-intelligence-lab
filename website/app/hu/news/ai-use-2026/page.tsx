import { Publication } from "../../../publication";
import copy from "../../../review-copy.json";

export const metadata = {
  title: copy.hu.title + " | DAL Research & Intelligence",
  description: copy.hu.intro,
  robots: { index: true, follow: true },
};

export default function Page() {
  return <Publication locale="hu" reader={true} />;
}
