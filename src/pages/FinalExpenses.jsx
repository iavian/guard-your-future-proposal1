import React from 'react';
import { Flower2 } from 'lucide-react';
import ServicePageHero from '../components/shared/ServicePageHero';
import BenefitsGrid from '../components/shared/BenefitsGrid';
import FAQSection from '../components/shared/FAQSection';
import GetStartedSection from '../components/shared/GetStartedSection';
import CarrierLogos from '../components/home/CarrierLogos';

const HERO_IMAGE = "https://media.base44.com/images/public/69bf91b81f90cb6313eddded/cfef738ed_generated_a99af81c.png";

const benefits = [
  { title: 'Funeral & Burial Costs', description: 'Cover all funeral arrangements, burial or cremation costs, and memorial service expenses so your family isn\'t burdened.' },
  { title: 'Outstanding Medical Bills', description: 'Pay off remaining medical bills and hospital expenses that may accumulate toward end of life.' },
  { title: 'Small Debts & Obligations', description: 'Cover credit card balances, personal loans, and other outstanding debts to leave a clean slate.' },
  { title: 'Immediate Cash Benefit', description: 'Benefits are paid quickly to your beneficiaries, providing immediate financial relief when they need it most.' },
  { title: 'Guaranteed Acceptance Options', description: 'Many plans accept everyone ages 50-85 regardless of health conditions. No medical exam required.' },
  { title: 'Fixed Premiums', description: 'Your premium never increases and your coverage never decreases. Lock in today\'s rate for life.' },
];

const faqs = [
  { question: 'What are final expenses?', answer: 'Final expenses include all costs associated with end-of-life events: funeral services, burial or cremation, casket or urn, memorial service, headstone, outstanding medical bills, and any remaining debts.' },
  { question: 'How much does a funeral cost?', answer: 'The average funeral in the United States costs between $7,000 and $12,000, with some services exceeding $15,000. These unexpected costs can create significant financial stress for families.' },
  { question: 'Who needs final expense insurance?', answer: 'Anyone who wants to ensure their loved ones aren\'t financially burdened by end-of-life costs. It\'s especially important for those who don\'t have enough savings to cover these expenses or who want to preserve their estate for beneficiaries.' },
  { question: 'Can I qualify even with health issues?', answer: 'Yes! Many of our final expense plans through carriers like Mutual of Omaha offer guaranteed acceptance with no health questions asked. Coverage is available regardless of your health condition.' },
  { question: 'How much coverage do I need?', answer: 'Most people choose between $5,000 and $25,000 in final expense coverage. This amount typically covers funeral costs and small outstanding debts. Our specialists will help you determine the right amount.' },
  { question: 'When does coverage begin?', answer: 'Most plans begin coverage immediately upon approval. Some guaranteed acceptance plans may have a graded benefit period of 2 years, after which full benefits are available.' },
];

export default function FinalExpenses() {
  return (
    <div>
      <ServicePageHero
        title="Final Expense Coverage"
        subtitle="Pillar 4"
        description="Take care of end-of-life costs with dignity so your family isn't burdened financially during an emotional time. Leave a legacy of love, not debt."
        image={HERO_IMAGE}
        icon={Flower2}
      />
      <BenefitsGrid
        title="Coverage Benefits"
        subtitle="Peace of Mind for Your Family"
        benefits={benefits}
      />
      <FAQSection title="Final Expense FAQ" faqs={faqs} />
      <CarrierLogos />
      <GetStartedSection
        interest="final_expenses"
        title="Get Final Expense Coverage"
        description="Plans starting as low as $20/month. No medical exam required. Guaranteed acceptance available for ages 50-85."
      />
    </div>
  );
}