import React from 'react';
import { Shield } from 'lucide-react';
import ServicePageHero from '../components/shared/ServicePageHero';
import BenefitsGrid from '../components/shared/BenefitsGrid';
import ComparisonTable from '../components/shared/ComparisonTable';
import FAQSection from '../components/shared/FAQSection';
import GetStartedSection from '../components/shared/GetStartedSection';
import CarrierLogos from '../components/home/CarrierLogos';

const HERO_IMAGE = "https://media.base44.com/images/public/69bf91b81f90cb6313eddded/dc16b533f_generated_72e618f3.png";

const benefits = [
  { title: 'Living Benefits', description: 'Access funds during critical, chronic, or terminal illness — not just after death. Your policy works for you while you\'re alive.' },
  { title: 'Income Replacement', description: 'If an unexpected illness or accident stops your income, Living Benefits help cover bills, household expenses, and medical costs.' },
  { title: 'Death Benefit Protection', description: 'Your family receives a guaranteed death benefit to stay financially secure even in your absence.' },
  { title: 'No Medical Exam Options', description: 'Many of our plans require no medical examination. Get approved quickly and start coverage immediately.' },
  { title: 'Flexible Coverage Amounts', description: 'Choose from a wide range of coverage amounts tailored to your family\'s specific needs and budget.' },
  { title: 'Cash Value Accumulation', description: 'Certain permanent policies build cash value over time that you can borrow against or withdraw.' },
];

const comparisonRows = [
  { feature: 'Living Benefits (Critical Illness)', values: [true, false, false] },
  { feature: 'Portability (keep when you leave)', values: [true, false, 'Varies'] },
  { feature: 'Coverage Amount Flexibility', values: [true, 'Limited', 'Varies'] },
  { feature: 'No Medical Exam Options', values: [true, false, 'Varies'] },
  { feature: 'Cash Value Growth', values: [true, false, 'Varies'] },
  { feature: 'Rate Lock (never increases)', values: [true, false, false] },
  { feature: 'Customizable Riders', values: [true, false, 'Limited'] },
  { feature: 'Family Coverage Options', values: [true, 'Limited', 'Varies'] },
];

const faqs = [
  { question: 'What are Living Benefits?', answer: 'Living Benefits allow you to access a portion of your death benefit while you\'re still alive if you\'re diagnosed with a critical, chronic, or terminal illness. This money can be used for medical bills, lost income, mortgage payments, or any other expense.' },
  { question: 'How is this different from employer life insurance?', answer: 'Employer life insurance is tied to your job — if you leave, you lose coverage. Personal life insurance stays with you forever, typically offers much higher coverage amounts, includes Living Benefits, and your rates are locked in and never increase.' },
  { question: 'Do I need a medical exam?', answer: 'Many of our plans through carriers like AIG, North American, and Nationwide offer no-exam options. You can get approved and covered in as little as 24 hours.' },
  { question: 'How much coverage do I need?', answer: 'A general rule is 10-15 times your annual income, but we\'ll help you calculate the right amount based on your debts, dependents, future education costs, and retirement goals.' },
  { question: 'Can I have both employer and personal life insurance?', answer: 'Absolutely! In fact, it\'s recommended. Your employer coverage can serve as a supplement, while your personal policy ensures you\'re always protected regardless of employment status.' },
  { question: 'How do I get started?', answer: 'Simply fill out our contact form below or call us. A dedicated FamilyGuard360 specialist will review your situation, compare options from top carriers, and help you find the best coverage at the most competitive rate.' },
];

export default function LifeInsurance() {
  return (
    <div>
      <ServicePageHero
        title="Life Insurance with Living Benefits"
        subtitle="Pillar 1"
        description="Financial protection for your family in the event of your passing, plus support while you're alive if you face serious health challenges. Turn your life insurance into a safety net you can use during life."
        image={HERO_IMAGE}
        icon={Shield}
      />
      <BenefitsGrid
        title="Key Benefits"
        subtitle="Why Choose Living Benefits"
        benefits={benefits}
      />
      <ComparisonTable
        title="How We Compare"
        subtitle="See the Difference"
        columns={['FamilyGuard360', 'Employer Insurance', 'Other Carriers']}
        rows={comparisonRows}
      />
      <FAQSection title="Life Insurance FAQ" faqs={faqs} />
      <CarrierLogos />
      <GetStartedSection
        interest="life_insurance"
        title="Get Your Life Insurance Quote"
        description="Find out how affordable Living Benefits coverage can be. Compare rates from top carriers like AIG, North American, and Nationwide."
      />
    </div>
  );
}