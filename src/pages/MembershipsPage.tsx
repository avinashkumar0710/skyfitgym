import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { MembershipSection } from '../components/MembershipSection';
import { PlanComparison } from '../components/PlanComparison';
import { FAQs } from '../components/FAQs';
import { PageId, MembershipPlan } from '../types';
import { ShieldCheck, Sparkles, CreditCard, Phone, MessageSquare } from 'lucide-react';
import { GYM_DETAILS } from '../data/gymData';

interface MembershipsPageProps {
  onNavigate: (page: PageId) => void;
  onSelectPlan: (plan: MembershipPlan) => void;
}

export const MembershipsPage: React.FC<MembershipsPageProps> = ({
  onNavigate,
  onSelectPlan,
}) => {
  const [comparePlan1, setComparePlan1] = useState<string>('quarterly');
  const [comparePlan2, setComparePlan2] = useState<string>('annual');

  const handleComparePlan = (selectedId: string) => {
    if (selectedId === comparePlan2) {
      // If same as plan 2, swap so it's plan 1
      setComparePlan2(comparePlan1);
      setComparePlan1(selectedId);
    } else {
      setComparePlan1(selectedId);
    }

    const element = document.getElementById('plan-comparison');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <PageHeader
        pageId="memberships"
        title="MEMBERSHIPS &"
        italicWord="PRICING"
        subtitle="Transparent enrollment packages with no hidden registration fees. Includes access to our 4th floor strength equipment, cardio floor, and locker facilities."
        onNavigate={onNavigate}
      />

      {/* Main Memberships Section */}
      <MembershipSection 
        onSelectPlan={onSelectPlan} 
        onComparePlan={handleComparePlan}
      />

      {/* Side-by-Side Comparison Feature */}
      <section className="py-20 bg-[#070707] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PlanComparison
            onSelectPlan={onSelectPlan}
            initialPlan1Id={comparePlan1}
            initialPlan2Id={comparePlan2}
          />
        </div>
      </section>

      {/* Membership FAQs Section */}
      <section className="py-20 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQs
            onNavigate={onNavigate}
            defaultCategory="membership"
            title="MEMBERSHIP & PLAN FREQUENTLY ASKED QUESTIONS"
            subtitle="Clear answers on freezing policies, student concessions, refund rules, and payment options."
          />
        </div>
      </section>
    </div>
  );
};

