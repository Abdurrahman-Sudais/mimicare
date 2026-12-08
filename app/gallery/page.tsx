import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import GalleryGrid from '@/components/GalleryGrid'
import { gallery } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'A glimpse of play, stories, creativity and fresh air at Mimi Care.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="Gallery"
        title={['Little moments, ', { text: 'big days.', accent: true }]}
        intro="Painting, building, stories and muddy boots: the everyday moments that make a good day."
      />
      <section className="container-site pb-28 sm:pb-36">
        <GalleryGrid items={gallery} />
      </section>
    </>
  )
}
