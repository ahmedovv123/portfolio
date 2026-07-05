import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | Ahmet Ahmedov',
  description: 'How this portfolio site collects and uses personal data.'
}

export default function PrivacyPage() {
  return (
    <section className='pb-24 pt-40'>
      <div className='container max-w-3xl'>
        <h1 className='title'>Privacy Policy</h1>
        <p className='mt-3 text-sm text-muted-foreground'>Last updated: July 5, 2026</p>

        <div className='prose mt-12 dark:prose-invert'>
          <p>
            This policy explains how Ahmet Ahmedov (&quot;I&quot;, &quot;me&quot;) handles
            personal data on <Link href='/'>ahmetahmedov.com</Link> (the
            &quot;Site&quot;).
          </p>

          <h2>Who is responsible</h2>
          <p>
            Data controller: Ahmet Ahmedov
            <br />
            Email:{' '}
            <a href='mailto:ahmedovv123@gmail.com'>ahmedovv123@gmail.com</a>
            <br />
            Location: Varna, Bulgaria
          </p>

          <h2>What data I collect</h2>
          <p>I may collect the following data when you use the Site:</p>
          <ul>
            <li>
              <strong>Contact form:</strong> name, email address, and message
              content
            </li>
            <li>
              <strong>Newsletter form:</strong> email address
            </li>
            <li>
              <strong>Bot protection:</strong> data processed by Google reCAPTCHA
              when you submit the contact form, such as IP address and browser
              information
            </li>
            <li>
              <strong>Server logs:</strong> basic technical data that hosting
              providers may record automatically, such as IP address, browser
              type, and request timestamps
            </li>
          </ul>

          <h2>How I use your data</h2>
          <p>I use personal data only to:</p>
          <ul>
            <li>read and respond to contact form messages</li>
            <li>send newsletter updates if you subscribe</li>
            <li>protect the Site from spam and abuse</li>
            <li>operate, secure, and maintain the Site</li>
          </ul>
          <p>I do not sell your personal data.</p>

          <h2>Legal basis (GDPR)</h2>
          <p>If you are in the EU/EEA, I process personal data on these bases:</p>
          <ul>
            <li>
              <strong>Consent:</strong> when you submit the contact or newsletter
              form
            </li>
            <li>
              <strong>Legitimate interest:</strong> to secure the Site and prevent
              abuse
            </li>
          </ul>

          <h2>Third-party services</h2>
          <p>The Site uses these providers, which may process personal data:</p>
          <ul>
            <li>
              <strong>Resend</strong> - email delivery for contact form messages
            </li>
            <li>
              <strong>Google reCAPTCHA</strong> - spam and bot protection on the
              contact form
            </li>
            <li>
              <strong>Vercel</strong> - website hosting and infrastructure
            </li>
          </ul>
          <p>
            Each provider has its own privacy policy. Google reCAPTCHA is subject
            to Google&apos;s{' '}
            <a
              href='https://policies.google.com/privacy'
              target='_blank'
              rel='noreferrer noopener'
            >
              Privacy Policy
            </a>{' '}
            and{' '}
            <a
              href='https://policies.google.com/terms'
              target='_blank'
              rel='noreferrer noopener'
            >
              Terms of Service
            </a>
            .
          </p>

          <h2>How long I keep data</h2>
          <ul>
            <li>
              Contact form messages are kept only as long as needed to respond and
              handle follow-up, then deleted unless a longer period is required
              for a legitimate reason
            </li>
            <li>
              Newsletter email addresses are kept until you unsubscribe or ask
              for deletion
            </li>
            <li>Server logs are retained according to the hosting provider</li>
          </ul>

          <h2>Your rights</h2>
          <p>
            If GDPR applies to you, you may have the right to access, correct,
            delete, restrict, or object to processing of your personal data, and
            to withdraw consent at any time.
          </p>
          <p>
            To make a request, email{' '}
            <a href='mailto:ahmedovv123@gmail.com'>ahmedovv123@gmail.com</a>.
            You also have the right to lodge a complaint with your local data
            protection authority.
          </p>

          <h2>Cookies</h2>
          <p>
            The Site does not use analytics or advertising cookies. Google
            reCAPTCHA may set cookies or use similar technologies when you submit
            the contact form.
          </p>

          <h2>Children</h2>
          <p>
            The Site is not intended for children under 16, and I do not knowingly
            collect their personal data.
          </p>

          <h2>Changes</h2>
          <p>
            I may update this policy from time to time. The latest version will
            always be available on this page.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy:{' '}
            <a href='mailto:ahmedovv123@gmail.com'>ahmedovv123@gmail.com</a>
          </p>
        </div>
      </div>
    </section>
  )
}
