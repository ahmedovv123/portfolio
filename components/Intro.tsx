import Image from 'next/image'
import Link from 'next/link'

const linkClass =
  'underline decoration-1 underline-offset-2 transition-colors hover:text-foreground'

export default function Intro() {
  return (
    <section className='flex flex-col-reverse items-center gap-x-10 gap-y-4 pb-24 md:flex-row md:items-center'>
      <div className='mt-2 flex-1 md:mt-0'>
        <h1 className='title no-underline'>Hey, I&#39;m Ahmet.</h1>
        <div className='mt-3 space-y-3 font-light text-muted-foreground'>
          <p>
            I&#39;m a full-stack engineer with 5+ years of experience, based in
            Varna, Bulgaria. I build and run my own products at my company,
            Arenix Ltd.
          </p>
          <p>
            <Link href='/projects/uslugo' className={linkClass}>
              Uslugo
            </Link>{' '}
            is a nationwide marketplace for local services in Bulgaria, with AI
            search that understands plain sentences.{' '}
            <Link href='/projects/agent-i' className={linkClass}>
              Agent I
            </Link>{' '}
            was an AI receptionist for beauty salons that booked appointments
            over Messenger, Instagram and phone.
          </p>
          <p>
            I enjoy building with AI, both inside products and as part of how I
            work. I&#39;m{' '}
            <Link href='/contact' className={linkClass}>
              open to full-stack and AI engineering roles and contracts
            </Link>
            .
          </p>
        </div>
      </div>
      <div className='relative'>
        <Image
          className='flex-1 rounded-lg'
          src='/images/authors/IMG_2928.JPG'
          alt='Ahmet Ahmedov'
          width={175}
          height={175}
          priority
        />
      </div>
    </section>
  )
}
