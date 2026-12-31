import PolicyLayout from "../components/PolicyLayout";
import { privacyPolicy } from "../data/policies";

export default function PrivacyPolicy() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      updated="December 31, 2026"
      sections={privacyPolicy}
    />
  );
}
