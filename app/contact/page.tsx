import type { Metadata } from 'next'
import ContactForm from '@/components/contact-form'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Ahmet Ahmedov about full-stack and AI engineering roles and contracts.'
}

export default function Contact() {
  return (
    <section className='pb-24 pt-40'>
      <div className='container max-w-3xl'>
        <h2 className='title'>Let&apos;s get in touch</h2>

        <ContactForm />
      </div>
    </section>
  )
}