import { MapPin } from 'lucide-react'
import Heading from './motion/Heading'
import EnquiryForm from './EnquiryForm'
import Fill from './Fill'
import WhatsAppIcon from './WhatsAppIcon'
import { publicLocation, waMessages, whatsappWith } from '@/lib/site'

type Part = string | { text: string; accent?: boolean }

/** The enquiry form, inside one big arch. */
export default function VisitPanel({
  id,
  kicker = 'Come and visit',
  title = ['Come and ', { text: 'say hello.', accent: true }],
  intro = 'The best way to know if it feels right is to visit. Tell me a little about your child and I’ll get back to you.',
}: {
  id?: string
  kicker?: string
  title?: Part[]
  intro?: string
}) {
  return (
    <section id={id} className="container-site scroll-mt-24 pb-16">
      <div className="mx-auto max-w-[1080px] rounded-t-[999px] rounded-b-[40px] bg-clay-100 px-4 pb-4 pt-[clamp(5rem,16vw,10rem)] sm:px-10 sm:pb-10">
        <div className="mx-auto max-w-xl text-center">
          <p className="kicker">{kicker}</p>
          <Heading className="mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={title} />
          <p className="mx-auto mt-5 max-w-md text-[17px] leading-relaxed text-plum-700">{intro}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[15px]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-clay-700" /> <Fill>{publicLocation}</Fill>
            </span>
            <a href={whatsappWith(waMessages.visit)} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-2 font-bold">
              <WhatsAppIcon className="h-4 w-4" /> Message me on WhatsApp
            </a>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-3xl rounded-[32px] bg-white p-5 sm:p-10">
          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}
