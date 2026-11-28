import type { Metadata } from 'next';
import { LandingExperience } from '@/components/page/landing/landing-experience';

export const metadata: Metadata = {
  title: 'لند | اعتبار تازه‌ای برای زندگی امروز',
  description: 'فروشگاه‌های منتخب و راهکارهای اعتباری متناسب با سبک زندگی امروز را کشف کنید.',
};

export default function LandingPage() {
  return <LandingExperience />;
}
