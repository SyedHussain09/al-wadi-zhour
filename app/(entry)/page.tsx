import Image from 'next/image';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { BUSINESS } from '@/config/business';

export default async function LanguageEntry() {
  const preference = (await cookies()).get('preferred_locale')?.value;
  if (preference === 'en' || preference === 'ar') redirect(`/${preference}`);
  return (
    <main className="language-entry" id="main-content">
      <Image src="/images/contact-gateway.webp" alt="" fill priority sizes="100vw" />
      <div className="entry-wash" />
      <section>
        <Image src="/icon-192.png" alt="" width={92} height={92} />
        <p>{BUSINESS.brandName}</p>
        <h1>Choose your language<br /><span lang="ar">اختر لغتك</span></h1>
        <div>
          <Link href="/en">Continue in English <b aria-hidden="true">↗</b></Link>
          <Link href="/ar" lang="ar">المتابعة بالعربية <b aria-hidden="true">↖</b></Link>
        </div>
      </section>
    </main>
  );
}
