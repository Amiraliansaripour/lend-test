'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  BadgePercent,
  CircleCheck,
  CreditCard,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wallet,
} from 'lucide-react';

const landingBanner =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/landin-banner-0KmcfjybEDPTo3JL4PT6c26UexPsgD.jpg';
const shopBanner =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/shop-banner-4BsDe9LfWiqiLmyDPuEMnnyu2GhYpC.jpg';

const stories = [
  {
    number: '۰۱',
    title: 'خرید امروز، پرداخت در زمان دلخواه',
    text: 'از فروشگاه‌های منتخب خرید کنید و هزینه را با اعتبار هوشمند مدیریت کنید.',
    icon: ShoppingBag,
  },
  {
    number: '۰۲',
    title: 'اعتبار، متناسب با زندگی شما',
    text: 'مسیرهای اعتباری متنوع برای خریدهای روزمره و تصمیم‌های بزرگ‌تر.',
    icon: CreditCard,
  },
  {
    number: '۰۳',
    title: 'شفاف از ابتدا تا انتها',
    text: 'شرایط، مبلغ و جزئیات بازپرداخت را پیش از هر انتخاب، روشن ببینید.',
    icon: ShieldCheck,
  },
];

const collections = [
  {
    title: 'تازه‌های دیجیتال',
    category: 'فناوری و دیجیتال',
    image:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=85',
    tone: 'collection-blue',
  },
  {
    title: 'انتخاب‌های خانه',
    category: 'خانه و سبک زندگی',
    image:
      'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=85',
    tone: 'collection-sand',
  },
  {
    title: 'روزهای پرتحرک',
    category: 'ورزش و سفر',
    image:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=85',
    tone: 'collection-lilac',
  },
];

export function LandingExperience() {
  const collectionTrack = useRef<HTMLDivElement>(null);

  const moveCollection = (direction: -1 | 1) => {
    collectionTrack.current?.scrollBy({ left: direction * -340, behavior: 'smooth' });
  };

  return (
    <main dir='rtl' className='landing-page min-w-0 overflow-hidden'>
      <section className='landing-hero relative isolate min-h-[560px] overflow-hidden md:min-h-[650px]'>
        <Image
          src={landingBanner}
          alt='تصویر انتزاعی از فناوری مالی و اعتبار دیجیتال'
          fill
          priority
          unoptimized
          sizes='100vw'
          className='-z-20 object-cover object-center'
        />
        <div className='absolute inset-0 -z-10 bg-gradient-to-l from-[#031923]/95 via-[#062536]/70 to-[#062536]/10' />
        <div className='mx-auto flex min-h-[560px] max-w-7xl items-center px-5 pb-14 pt-24 md:min-h-[650px] md:px-10'>
          <div className='max-w-2xl text-white'>
            <div className='mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-cyan-50 backdrop-blur'>
              <Sparkles className='size-4 text-cyan-300' />
              <span>خریدی آسوده‌تر، با انتخابی هوشمندانه</span>
            </div>
            <h1 className='text-4xl leading-[1.35] font-bold tracking-tight md:text-6xl md:leading-[1.3]'>
              اعتبار تازه‌ای برای <span className='text-cyan-300'>زندگی امروز</span>
            </h1>
            <p className='mt-5 max-w-xl text-base leading-8 text-white/80 md:text-lg'>
              دنیایی از فروشگاه‌های معتبر و راهکارهای اعتباری؛ برای خریدهایی که با سبک زندگی شما
              هماهنگ‌اند.
            </p>
            <div className='mt-9 flex flex-wrap gap-3'>
              <Link
                href='/shops'
                className='inline-flex items-center gap-3 rounded-full bg-cyan-300 px-6 py-3.5 font-bold text-slate-950 transition hover:bg-white'
              >
                ورود به فروشگاه‌ها <ArrowLeft className='size-4' />
              </Link>
              <Link
                href='/requests/request-credit'
                className='inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10'
              >
                آشنایی با اعتبار
              </Link>
            </div>
            <div className='mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/75'>
              <span className='inline-flex items-center gap-2'>
                <CircleCheck className='size-4 text-cyan-300' /> انتخاب شفاف
              </span>
              <span className='inline-flex items-center gap-2'>
                <CircleCheck className='size-4 text-cyan-300' /> فروشگاه‌های متنوع
              </span>
              <span className='inline-flex items-center gap-2'>
                <CircleCheck className='size-4 text-cyan-300' /> تجربه‌ای امن
              </span>
            </div>
          </div>
        </div>
        <div className='absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#f6f8fa] to-transparent' />
      </section>

      <section className='mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20'>
        <div className='mb-8 flex items-end justify-between gap-4'>
          <div>
            <p className='mb-2 text-sm font-bold tracking-wide text-cyan-700'>
              مسیرهای تازه برای خرید
            </p>
            <h2 className='text-2xl font-bold text-slate-950 md:text-4xl'>انتخابی برای هر روز</h2>
          </div>
          <div className='hidden gap-2 sm:flex'>
            <button
              type='button'
              aria-label='نمایش پیشنهادهای قبلی'
              onClick={() => moveCollection(-1)}
              className='landing-arrow'
            >
              <ArrowRight className='size-5' />
            </button>
            <button
              type='button'
              aria-label='نمایش پیشنهادهای بعدی'
              onClick={() => moveCollection(1)}
              className='landing-arrow'
            >
              <ArrowLeft className='size-5' />
            </button>
          </div>
        </div>
        <div
          ref={collectionTrack}
          className='landing-collection-track flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3'
        >
          {collections.map(item => (
            <Link key={item.title} href='/shops' className={`landing-collection ${item.tone}`}>
              <Image
                src={item.image}
                alt=''
                fill
                unoptimized
                sizes='(max-width: 768px) 80vw, 33vw'
                className='object-cover transition duration-500 hover:scale-105'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent' />
              <div className='absolute inset-x-0 bottom-0 p-5 text-white md:p-7'>
                <span className='text-sm text-white/75'>{item.category}</span>
                <h3 className='mt-2 text-2xl font-bold'>{item.title}</h3>
                <span className='mt-4 inline-flex items-center gap-2 text-sm font-semibold'>
                  مشاهده فروشگاه‌ها <ArrowUpLeft className='size-4' />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-5 pb-16 md:px-10 md:pb-24'>
        <div className='relative min-h-[300px] overflow-hidden rounded-[2rem] bg-slate-950 md:min-h-[360px]'>
          <Image
            src={shopBanner}
            alt='تصویر فروش آنلاین با تلفن همراه، سبد خرید و محصولات'
            fill
            unoptimized
            sizes='100vw'
            className='object-cover object-left'
          />
          <div className='absolute inset-0 bg-gradient-to-l from-slate-950/95 via-slate-950/70 to-transparent' />
          <div className='relative max-w-xl px-6 py-12 text-white md:px-12 md:py-16'>
            <span className='mb-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300'>
              <BadgePercent className='size-4' /> پیشنهادهای منتخب
            </span>
            <h2 className='text-3xl leading-relaxed font-bold md:text-4xl'>
              خرید بهتر، با فرصت‌های بیشتر
            </h2>
            <p className='mt-3 leading-7 text-white/75'>
              ویترین فروشگاه‌ها را ببینید و پیشنهاد مناسب خودتان را پیدا کنید.
            </p>
            <Link
              href='/shops'
              className='mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-200'
            >
              کشف فروشگاه‌ها <ArrowLeft className='size-4' />
            </Link>
          </div>
        </div>
      </section>

      <section className='landing-stories py-16 md:py-24'>
        <div className='mx-auto max-w-7xl px-5 md:px-10'>
          <div className='mb-10 max-w-xl'>
            <p className='mb-2 text-sm font-bold text-cyan-700'>تجربه‌ای با نگاه تازه</p>
            <h2 className='text-3xl leading-relaxed font-bold text-slate-950 md:text-4xl'>
              اعتبار باید همراه زندگی باشد
            </h2>
          </div>
          <div className='grid gap-4 md:grid-cols-3'>
            {stories.map(({ number, title, text, icon: Icon }) => (
              <article
                key={number}
                className='rounded-3xl border border-slate-200 bg-white p-6 md:p-8'
              >
                <div className='flex items-center justify-between'>
                  <span className='text-sm font-bold text-cyan-700'>{number}</span>
                  <span className='flex size-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-800'>
                    <Icon className='size-5' />
                  </span>
                </div>
                <h3 className='mt-7 text-xl font-bold text-slate-950'>{title}</h3>
                <p className='mt-3 leading-7 text-slate-600'>{text}</p>
              </article>
            ))}
          </div>
          <div className='mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#e7f3f5] p-6 md:flex-row md:items-center md:p-9'>
            <div className='flex items-start gap-4'>
              <span className='flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-cyan-800'>
                <Wallet className='size-5' />
              </span>
              <div>
                <h3 className='text-lg font-bold text-slate-950'>قدم بعدی را با اطمینان بردارید</h3>
                <p className='mt-1 text-sm leading-6 text-slate-600'>
                  فروشگاه موردنظرتان را پیدا کنید یا مسیر دریافت اعتبار را ببینید.
                </p>
              </div>
            </div>
            <Link
              href='/shops'
              className='inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-900'
            >
              شروع جست‌وجو <ArrowLeft className='size-4' />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
