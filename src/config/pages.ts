import { repairServices, site } from './site.ts'

export type ServicePage = {
  id: 'computer-repairs' | 'custom-pcs' | 'web-design' | 'it-support'
  path: string
  title: string
  description: string
  h1: string
  kicker: string
  quoteService: string
  image: string
  imageAlt: string
  intro: string
  sections: { heading: string; body: string; items?: readonly string[] }[]
  related: { href: string; label: string }[]
}

export const servicePages: ServicePage[] = [
  {
    id: 'computer-repairs',
    path: '/computer-repairs/',
    title: 'Computer Repairs in Cape Town | Zach of All Trades',
    description:
      'Diagnostics, hardware repair, Windows recovery, cooling and upgrades for home and business computers in Cape Town.',
    h1: 'Computer repairs in Cape Town',
    kicker: 'Repairs',
    quoteService: 'PC Repair',
    image: '/media/repair.jpg',
    imageAlt: 'Computer motherboard on a diagnostic bench under inspection lighting',
    intro:
      'When a machine is slow, overheating, or will not boot, we isolate the fault first — hardware, Windows, or both — then repair the part that actually failed.',
    sections: [
      {
        heading: 'How a repair starts',
        body: 'Computer repairs start with diagnostics. We tell you what failed and what is still fine, so you are not paying to replace the whole machine by default.',
        items: repairServices,
      },
      {
        heading: 'Hardware and Windows',
        body: 'Failed boards, power, storage and cooling are diagnosed then fixed. Boot loops, drivers and installs use your genuine Windows license. Heat is usually a hardware problem: dust, paste, fans and airflow.',
      },
      {
        heading: 'When an upgrade is the fix',
        body: 'A slow PC is often storage, memory, or a tired drive. If the chassis is sound, we can upgrade the bottleneck instead of building a new machine. That work lives with custom PC builds and upgrades.',
      },
    ],
    related: [
      { href: '/custom-pcs/', label: 'Custom PC builds and upgrades' },
      { href: '/it-support/', label: 'IT support and consulting' },
      { href: '/#systems', label: 'Windows and Microsoft 365' },
    ],
  },
  {
    id: 'custom-pcs',
    path: '/custom-pcs/',
    title: 'Custom PC Builds & Upgrades | Zach of All Trades Cape Town',
    description:
      'Custom gaming, work and business PCs, plus RAM, SSD, GPU and cooling upgrades, specified around the software you actually run.',
    h1: 'Custom PC builds and upgrades',
    kicker: 'Hardware',
    quoteService: 'PC Build',
    image: '/media/build.jpg',
    imageAlt: 'Custom-built desktop PC with an open chassis and cyan edge lighting',
    intro:
      'Custom gaming, work and business PCs specified around the software you actually run — assembled, cabled and ready. If the chassis you have is still sound, we upgrade the parts that hold it back.',
    sections: [
      {
        heading: 'Built around the job',
        body: 'The machine is specified for how you work and play: quiet workstations, gaming PCs with the GPU and cooling the titles need, and denser builds for the apps in the job. Performance, budget and space all go into the quote.',
        items: ['Work PCs', 'Gaming PCs', 'Creative workstations', 'Business machines'],
      },
      {
        heading: 'Upgrades without a new chassis',
        body: 'Keep the machine you have. Change RAM, SSD, GPU or cooling — the parts that are actually the bottleneck. We tell you which, before you buy parts you do not need.',
        items: ['RAM', 'SSD', 'GPU', 'Cooling'],
      },
      {
        heading: 'If something is already broken',
        body: 'A build or upgrade assumes the rest of the machine is honest. If it is not, that is a repair: diagnostics first, then the failed part.',
      },
    ],
    related: [
      { href: '/computer-repairs/', label: 'Computer repairs' },
      { href: '/it-support/', label: 'IT support and consulting' },
    ],
  },
  {
    id: 'web-design',
    path: '/web-design/',
    title: 'Web Design Cape Town from R2,500 | Zach of All Trades',
    description:
      'Compare Cape Town web design prices from R2,500, business websites from R3,900 and online shops from R7,500. See our work and request a quote from ZOAT.',
    h1: 'Website design in Cape Town',
    kicker: 'Web',
    quoteService: 'Website Development',
    image: '/media/hangar.jpg',
    imageAlt: 'Zach of All Trades studio hangar used as the web design page still',
    intro:
      'We build websites for Cape Town businesses. Tell us what a customer should be able to do, from requesting a quote on WhatsApp to paying for an order online.',
    sections: [
      {
        heading: 'Starting prices',
        body: 'Professional websites start at R2,500. Your quote depends on the pages, features and integrations you need.',
        items: [
          'Professional Website — from R2,500',
          'Business Website — from R3,900',
          'E-Commerce — from R7,500',
          'Custom Web Development — custom quote',
        ],
      },
      {
        heading: 'What a professional site can include',
        body: 'Custom website design; mobile, tablet and desktop layouts; contact forms; WhatsApp; basic SEO setup; SSL/HTTPS; performance work; and deployment. Larger business sites and shops are quoted from the starting prices above.',
      },
      {
        heading: 'After launch',
        body: 'Website maintenance is an agreed monthly plan from R450/month. New pages, major redesigns and new functionality are quoted separately. Facebook, Instagram and Google advertising management is a separate monthly service; ad spend is paid to the platforms.',
      },
    ],
    related: [
      { href: '/#web', label: 'Full website packages and details' },
      { href: '/#care', label: 'Website maintenance' },
      { href: '/#ads', label: 'Advertising management' },
      { href: `${site.studioUrl}/work`, label: 'See our web design portfolio' },
      { href: `${site.studioUrl}/work/thenextgen`, label: 'How we built TheNextGen online shop' },
      { href: `${site.studioUrl}/contact`, label: 'Request a website quote from ZOAT Studio' },
    ],
  },
  {
    id: 'it-support',
    path: '/it-support/',
    title: 'IT Support & Consulting | Zach of All Trades Cape Town',
    description:
      'IT support and consulting in Cape Town: help choosing, setting up and fixing computers, Windows, Microsoft 365 and the software you already use.',
    h1: 'IT support and consulting',
    kicker: 'IT Support',
    quoteService: 'IT Consulting',
    image: '/media/hangar.jpg',
    imageAlt: 'Zach of All Trades studio hangar in Cape Town',
    intro:
      'Tell us what you are trying to get done. IT support and consulting is the advice and hands-on help before you buy, build, or rebuild — and when the machine you have is not doing the job.',
    sections: [
      {
        heading: 'What this is for',
        body: 'A slow PC, a purchase you do not want to get wrong, Windows that will not settle, or a small business that needs the next step named clearly. We work in Cape Town with homes and businesses.',
        items: [
          'IT consulting before you buy or rebuild',
          'Hands-on tech support',
          'Windows and Microsoft 365 setup on your licence',
          'Network and software that will not behave',
        ],
      },
      {
        heading: 'When it is a repair or a build',
        body: 'If a part has failed, that is a computer repair. If the chassis is sound and the bottleneck is RAM, storage or a GPU, that is an upgrade. If you need a new machine, that is a custom PC. Consulting is how we tell those apart before you spend.',
      },
      {
        heading: 'Windows and Microsoft 365',
        body: 'Installs, drivers, accounts and configuration use your genuine Windows licence or Microsoft 365 subscription. We do not sell Microsoft licences.',
      },
    ],
    related: [
      { href: '/computer-repairs/', label: 'Computer repairs' },
      { href: '/custom-pcs/', label: 'Custom PC builds and upgrades' },
      { href: '/contact/', label: 'Contact' },
    ],
  },
]

export const contactPage = {
  path: '/contact/',
  title: 'Contact | Zach of All Trades Cape Town',
  description:
    'Contact Zach of All Trades in Cape Town for computer repairs, custom PCs, website design, IT support, WhatsApp, phone or a quote.',
  h1: 'Contact Zach of All Trades',
  kicker: 'Contact',
} as const

export function findServicePage(pathname = window.location.pathname): ServicePage | undefined {
  const slug = pathname.replace(/\/+$/, '')
  return servicePages.find((page) => page.path.replace(/\/+$/, '') === slug)
}

export function isHomePath(pathname = window.location.pathname): boolean {
  return pathname === '/' || pathname === ''
}

export function isContactPath(pathname = window.location.pathname): boolean {
  return pathname.replace(/\/+$/, '') === '/contact'
}
