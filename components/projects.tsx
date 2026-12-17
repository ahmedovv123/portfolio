import Image from 'next/image'
import Link from 'next/link'

import { ProjectMetadata } from '@/lib/projects'

export default function Projects({
  projects
}: {
  projects: ProjectMetadata[]
}) {
  return (
    <ul className='grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2'>
      {projects.map(project => (
        <li key={project.slug} className='group'>
          <Link href={`/projects/${project.slug}`} className='block'>
            {project.image && (
              <div className='relative h-72 w-full overflow-hidden rounded-lg bg-muted sm:h-60'>
                <Image
                  src={project.image}
                  alt={project.title || ''}
                  fill
                  sizes='(max-width: 640px) 100vw, 50vw'
                  className='object-cover object-top transition-transform duration-500 group-hover:scale-105'
                />
              </div>
            )}

            <h2 className='mt-5 font-serif text-xl font-bold underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-border'>
              {project.title}
            </h2>
            <p className='mt-2 line-clamp-2 text-sm font-light text-muted-foreground'>
              {project.summary}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
