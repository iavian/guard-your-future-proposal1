import React from 'react';
import { Scale } from 'lucide-react';
import ServicePageHero from '../components/shared/ServicePageHero';
import BenefitsGrid from '../components/shared/BenefitsGrid';
import FAQSection from '../components/shared/FAQSection';
import GetStartedSection from '../components/shared/GetStartedSection';

const HERO_IMAGE = "https://media.base44.com/images/public/69bf91b81f90cb6313eddded/edda1020f_generated_25a1ad99.png";

const benefits = [
  { title: 'Protect Your Property & Legacy', description: 'Ensure your assets go exactly where you want them — to the people and causes you care about most.' },
  { title: 'Care for Minor Children', description: 'Designate guardians and set up financial provisions for your children\'s future care and education.' },
  { title: 'Avoid Probate Delays', description: 'A Trust can help your family avoid the lengthy, costly probate process and receive assets faster.' },
  { title: 'Reduce Family Conflicts', description: 'Clear, legally-binding instructions prevent disputes and confusion among family members.' },
  { title: 'Healthcare Directives', description: 'Appoint someone to make medical decisions on your behalf if you become unable to do so.' },
  { title: 'Power of Attorney', description: 'Designate a trusted person to manage your financial affairs if you\'re incapacitated.' },
  { title: 'Tax Planning Benefits', description: 'Proper estate planning can minimize estate taxes, preserving more wealth for your beneficiaries.' },
  { title: 'Business Succession', description: 'Protect your business and ensure a smooth transition to the next generation or chosen successor.' },
  { title: 'Digital Asset Planning', description: 'Include provisions for your digital assets, online accounts, and cryptocurrency in your estate plan.' },
];

const faqs = [
  { question: 'What\'s the difference between a Will and a Trust?', answer: 'A Will takes effect after death and must go through probate. A Trust takes effect immediately, avoids probate, and offers more control over how and when assets are distributed. Many families benefit from having both.' },
  { question: 'Do I really need estate planning?', answer: 'Absolutely. Without a Will or Trust, the government decides what happens to your assets through intestate succession laws. This process is slow, expensive, and may not align with your wishes.' },
  { question: 'How much does Will & Trust planning cost?', answer: 'Through FamilyGuard360 and our partner NetLaw, estate planning is more affordable than you might think. We offer competitive rates and comprehensive packages that include Wills, Trusts, Powers of Attorney, and Healthcare Directives.' },
  { question: 'How often should I update my estate plan?', answer: 'You should review your estate plan every 3-5 years or after major life events like marriage, divorce, birth of a child, significant financial changes, or moving to a new state.' },
  { question: 'What happens if I die without a Will?', answer: 'Without a Will, the state determines how your assets are distributed according to intestate succession laws. This can lead to lengthy court proceedings, family disputes, and your assets going to people you didn\'t intend.' },
  { question: 'Can I create a Trust even if I\'m not wealthy?', answer: 'Yes! Trusts aren\'t just for the wealthy. A Trust can benefit anyone who owns a home, has minor children, or wants to avoid probate and maintain privacy over their estate distribution.' },
];

export default function WillAndTrust() {
  return (
    <div>
      <ServicePageHero
        title="Will & Trust Planning"
        subtitle="Pillar 3"
        description="Your family's roadmap for handling assets and wishes. Without a Will or Trust, the government decides what happens to your assets. Take control of your legacy."
        image={HERO_IMAGE}
        icon={Scale}
      />
      <BenefitsGrid
        title="Estate Planning Benefits"
        subtitle="Protect What Matters"
        benefits={benefits}
      />
      <FAQSection title="Will & Trust FAQ" faqs={faqs} />
      <GetStartedSection
        interest="will_and_trust"
        title="Start Your Estate Plan Today"
        description="Protect your legacy and give your family clear direction. Our partners at NetLaw make estate planning simple and affordable."
      />
    </div>
  );
}