import { ChevronDown } from "lucide-react";

const faqs = [
  ["What exactly is Horizon Workspaces?", "Horizon Workspaces provides remote access to a computer hosted in the United Kingdom. You connect from your own compatible device in Kenya and interact with the remote computer's desktop and supported applications."],
  ["Is this a VPN?", "No. A VPN primarily routes network traffic through another network. Horizon is centred on remote access to a computer and its desktop environment. A VPN by itself does not normally provide a complete remote desktop."],
  ["How is it different from using a proxy?", "A proxy forwards traffic for an application or connection. It does not, by itself, give you a full computer to operate. Horizon provides a remote-computer experience, subject to the host setup and applications available."],
  ["Do I need my own laptop?", "You need a supported device and an internet connection to start a remote session. Join the waitlist and share your device details when early-access onboarding opens, so compatibility can be confirmed before subscribing."],
  ["Can I access the UK computer from Kenya?", "That is the service's intended use: connecting from Kenya to a computer hosted in the UK. Actual connection suitability depends on your internet connection, device and the service setup."],
  ["How much does the service cost?", "The advertised monthly plan is KES 2,500 per month. Join the waitlist for updates, then confirm availability, included features and setup details before payment."],
  ["How do I receive access after subscribing?", "After joining the waitlist, the team will share early-access information. Before paying, confirm that the service fits your device and intended workflow and agree on the plan details. Connection instructions are provided after successful onboarding."],
  ["What happens if I experience connection difficulties?", "The available support channel and support hours will be confirmed during onboarding. Keep your device and connection details ready when requesting help."],
  ["Which devices and operating systems are supported?", "Compatibility depends on the remote-access software and host setup. Share your device type and operating system during onboarding before payment. We do not list unverified device guarantees."],
  ["Can I use the service for my remote work?", "You can use the remote computer for compatible work tasks where the employer, client, software provider and relevant platform permit remote-computer access. Check their rules before using the service for a particular workflow."],
  ["Does a UK computer automatically make me eligible for UK-only employment opportunities?", "No. A UK-hosted computer does not change your actual location, residence, immigration status, right to work or eligibility under an employer's requirements. It does not guarantee access to a job, application or platform. Always provide accurate information and check the employer's and platform's rules."]
];

export function FAQAccordion() {
  return (
    <div className="faq-list">
      {faqs.map(([question, answer], index) => (
        <details className="faq-item" key={question} open={index === 0}>
          <summary>
            <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
            <span>{question}</span>
            <ChevronDown className="faq-chevron" size={20} />
          </summary>
          <div className="faq-answer"><p>{answer}</p></div>
        </details>
      ))}
    </div>
  );
}
