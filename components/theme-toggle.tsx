'use client'

import { useTheme } from 'next-themes'
import { MoonIcon, SunIcon } from '@radix-ui/react-icons'

import { Button } from '@/components/ui/button'

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()

  return (
    <Button
      size='sm'
      variant='ghost'
      onClick={() => {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
      }}
    >
      <SunIcon className='hidden size-4 text-orange-300 dark:block' />
      <MoonIcon className='size-4 text-sky-950 dark:hidden' />

      <span className='sr-only'>Toggle theme</span>
    </Button>
  )
}
