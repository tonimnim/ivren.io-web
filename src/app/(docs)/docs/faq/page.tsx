import type { Metadata } from "next";
import { docsMetadata } from "@/lib/docs-metadata";

export const metadata: Metadata = docsMetadata("/docs/faq");

const FAQS = [
  {
    q: "Is my data uploaded anywhere?",
    a: "No. Ivren reads your files in one process, on your machine, and it works with no internet connection at all. There is no telemetry. Air-gapped machines never contact us; Ivren connects to ivren.io only to activate online, to check its licence about once a week, and when you use an AI feature, and it never sends messages or patient data.",
  },
  {
    q: "Do I need to replace my engine to use this?",
    a: "No. Mapping and assurance work directly on the exports your existing engine already produces. The local engine is optional.",
  },
  {
    q: "Will it work with our EHR?",
    a: "Ivren consumes standard healthcare wire formats — HL7 v2, FHIR R4 and R5 (JSON and XML), C-CDA, DICOM, X12, NCPDP, ASTM and plain JSON — rather than integrating with any specific EHR product. If your systems speak the standards, Ivren reads them; it is not certified by or affiliated with any EHR vendor, and we say that plainly.",
  },
  {
    q: "What happens when my license expires?",
    a: "A lapse never stops patient traffic. Routes already deployed keep running, and restart after a reboot. Changes, such as deploying or adding a route, replay and gates, refuse with exit code 4, REFUSED, until a new licence is installed. The exception is an urgent fix to a route already deployed, once a second person approves it. The estate stays readable and the console opens. The same holds when an online licence goes unconfirmed past its 14 days of grace. It never locks you out of activate, help, version, backup, restore, or uninstall.",
  },
  {
    q: "Can it run with no internet?",
    a: "Yes. The console is served locally and never binds a public interface, and the engine runs with no connection. Orion needs one, because Ivren provides its model, and it answers only on a machine activated online. An air-gapped machine activates with a request file and runs without Orion.",
  },
  {
    q: "Can we connect a mobile app?",
    a: "Yes, through your own server. Ivren sends HL7, FHIR or JSON to your server over HTTPS, and takes FHIR or JSON your server posts to a route. A phone cannot connect to Ivren directly, because a route takes messages only from the network addresses you list.",
  },
];

export default function FaqPage() {
  return (
    <div>
      <h1>FAQ</h1>
      {FAQS.map((f) => (
        <div key={f.q}>
          <h2 id={f.q.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>{f.q}</h2>
          <p>{f.a}</p>
        </div>
      ))}
    </div>
  );
}
