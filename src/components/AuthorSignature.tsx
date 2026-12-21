import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { IDENTITY } from '@/data/identity';

export function AuthorSignature() {
  const { locale, navigate } = useSite();
  const DirArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <aside className="author-card" aria-label={locale === 'ar' ? 'عن الكاتب' : 'About the author'}>
      <img
        src="/assets/brand/mohamed-editorial-portrait.jpg"
        alt={
          locale === 'ar'
            ? 'بورتريه خطي تحريري للمهندس محمد شعبان إبراهيم العتماني'
            : 'Editorial ink line-art portrait of Eng. Mohamed Shaban Ibrahim El-Atmani'
        }
        className="author-card__avatar"
        loading="lazy"
      />
      <div className="author-card__body">
        <span className="section-kicker">
          {locale === 'ar' ? 'عن الكاتب' : 'About the Author'}
        </span>
        <h3 className="author-card__name">{IDENTITY.fullName[locale]}</h3>
        <p className="author-card__bio">
          {locale === 'ar'
            ? 'مهندس ميكاترونكس وذكاء اصطناعي، مؤسس شركة «نسرونكس» للبرمجيات والأنظمة الذكية، ومؤسس مبادرة «تكنو إيجيبت»، وعضو لجنة بنقابة المهندسين بالجيزة.'
            : 'Mechatronics and Applied AI Engineer, Founder of Nisronix Systems, Founder of Techno Egypt, and committee member at the Giza Syndicate of Engineers.'}
        </p>
        <div className="author-card__links">
          <a
            href="/biography"
            className="section-more"
            onClick={(e) => {
              e.preventDefault();
              navigate('/biography');
            }}
          >
            <span>{locale === 'ar' ? 'السيرة الكاملة' : 'Full Biography'}</span>
            <DirArrow size={14} aria-hidden="true" />
          </a>
          <a
            href="/press"
            className="section-more"
            onClick={(e) => {
              e.preventDefault();
              navigate('/press');
            }}
          >
            <Mail size={13} aria-hidden="true" />
            <span>{locale === 'ar' ? 'تواصل ودعوات' : 'Press & Contact'}</span>
          </a>
          <a
            href={IDENTITY.links.nisronix}
            target="_blank"
            rel="noreferrer noopener"
            className="section-more ltr"
          >
            <span>nisronix.com</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
