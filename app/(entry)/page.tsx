import Image from 'next/image';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { BUSINESS } from '@/config/business';
import { LanguageChoices } from '@/components/LanguageChoices';

export default async function LanguageEntry() {
  const preference = (await cookies()).get('preferred_locale')?.value;
  if (preference === 'en' || preference === 'ar') redirect(`/${preference}`);
  return (
    <main className="language-entry" id="main-content" tabIndex={-1}>
      <Image src="/images/contact-gateway.webp" alt="" fill priority sizes="100vw" />
      <div className="entry-wash" />
      <section>
        <Image src="/icon-192.png" alt="" width={92} height={92} />
        <p>{BUSINESS.brandName}</p>
        <h1>Choose your language<br /><span lang="ar">اختر لغتك</span></h1>
        <LanguageChoices />
      </section>
    </main>
  );
}
