import React from 'react';
import { Heart } from 'lucide-react';
import ServicePageHero from '../components/shared/ServicePageHero';
import BenefitsGrid from '../components/shared/BenefitsGrid';
import ComparisonTable from '../components/shared/ComparisonTable';
import FAQSection from '../components/shared/FAQSection';
import GetStartedSection from '../components/shared/GetStartedSection';
import CarrierLogos from '../components/home/CarrierLogos';

const HERO_IMAGE = "https://media.base44.com/images/public/69bf91b81f90cb6313eddded/ce14dc970_generated_b64e60e4.png";

const benefits = [
  { title: 'Doctor Visits & Preventive Care', description: 'Cover routine checkups, screenings, and preventive care to catch health issues early.' },
  { title: 'Hospital & Surgery Coverage', description: 'Protection against the high costs of hospital stays, surgeries, and emergency procedures.' },
  { title: 'Prescription Medications', description: 'Affordable access to the medications you need without breaking the bank.' },
  { title: 'Medicare Supplement Plans', description: 'Fill the gaps in Medicare coverage so you\'re never surprised by out-of-pocket costs.' },
  { title: 'Mental Health Support', description: 'Coverage for therapy, counseling, and mental health services when you need them most.' },
  { title: 'Specialist Referrals', description: 'Access to a wide network of specialists and second opinions for complex health needs.' },
];

const comparisonRows = [
  { feature: 'Comprehensive Coverage', values: [true, 'Varies', 'Limited'] },
  { feature: 'Medicare Supplement Plans', values: [true, false, 'Varies'] },
  { feature: 'Low Out-of-Pocket Costs', values: [true, false, false] },
  { feature: 'Wide Provider Network', values: [true, 'Varies', 'Limited'] },
  { feature: 'Prescription Drug Coverage', values: [true, 'Varies', 'Varies'] },
  { feature: 'Dental & Vision Options', values: [true, false, 'Varies'] },
  { feature: 'Personalized Plan Selection', values: [true, false, false] },
  { feature: 'No-Hassle Enrollment', values: [true, false, 'Varies'] },
];

const faqs = [
  { question: 'What does health insurance typically cover?', answer: 'Health insurance covers doctor visits, hospital stays, surgeries, prescription medications, preventive care, mental health services, and more. The exact coverage depends on your plan.' },
  { question: 'What is a Medicare Supplement?', answer: 'Medicare Supplements (Medigap) are private insurance policies that fill the gaps in Original Medicare, covering costs like copayments, coinsurance, and deductibles that Medicare doesn\'t fully cover.' },
  { question: 'When can I enroll in health insurance?', answer: 'Open enrollment typically occurs once a year, but qualifying life events (marriage, birth, job loss) can trigger a Special Enrollment Period. Contact us to check your eligibility.' },
  { question: 'Which carriers do you work with?', answer: 'We partner with top carriers including United Healthcare, Aetna, BlueCross BlueShield, and many more to find you the best coverage at competitive rates.' },
  { question: 'Can I keep my current doctor?', answer: 'We help you find plans that include your preferred doctors and hospitals in their network so you can maintain your existing healthcare relationships.' },
  { question: 'How do I know which plan is right for me?', answer: 'Our specialists analyze your healthcare needs, budget, and preferences to recommend the best plan. We compare options across multiple carriers to find your perfect fit.' },
];

export default function HealthInsurance() {
  return (
    <div>
      <ServicePageHero
        title="Health Insurance & Medicare Supplements"
        subtitle="Pillar 2"
        description="Ensure you can afford the care you need. Our health insurance solutions fill the gaps so you're never left with overwhelming medical bills. A healthy life is a happy life."
        image={HERO_IMAGE}
        icon={Heart}
      />
      <BenefitsGrid
        title="Complete Health Coverage"
        subtitle="What's Included"
        benefits={benefits}
      />
      <ComparisonTable
        title="Why Choose FamilyGuard360"
        subtitle="Compare Your Options"
        columns={['FamilyGuard360', 'Marketplace Plans', 'Direct Carrier']}
        rows={comparisonRows}
      />
      <FAQSection title="Health Insurance FAQ" faqs={faqs} />
      <CarrierLogos />
      <GetStartedSection
        interest="health_insurance"
        title="Find Your Perfect Health Plan"
        description="Compare plans from United Healthcare, Aetna, BlueCross BlueShield and more. Get covered today."
      />
    </div>
  );
}