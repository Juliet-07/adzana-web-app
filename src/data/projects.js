/**
 * SAMPLE CONTENT. Replace with Adzana's real projects (title, summary, partners, results).
 * `cat` must be one of: digital | training | research.
 */
export const categories = {
  digital: { label: 'Digital solutions', chip: 'pc-d', art: 'pa-d' },
  training: { label: 'Professional training', chip: 'pc-t', art: 'pa-t' },
  research: { label: 'Research', chip: 'pc-r', art: 'pa-r' },
}

export const filters = [
  { key: 'all', label: 'All projects' },
  { key: 'digital', label: 'Digital solutions' },
  { key: 'training', label: 'Professional training' },
  { key: 'research', label: 'Research' },
]

export const projects = [
  {
    cat: 'digital',
    icon: 'digital',
    title: 'Facility reporting platform',
    text: 'A web and mobile system that lets health facilities submit routine reports, with dashboards that help managers spot problems early.',
  },
  {
    cat: 'training',
    icon: 'training',
    title: 'Digital skills for health workers',
    text: 'A blended programme that builds confidence with health records, telehealth and data in everyday practice.',
  },
  {
    cat: 'research',
    icon: 'research',
    title: 'Evaluating digital health tools',
    text: 'A study of how digital tools change access, quality and workload in health facilities.',
  },
  {
    cat: 'digital',
    icon: 'video',
    title: 'Remote consultation service',
    text: 'Video and messaging tools that connect community health workers with specialist support.',
  },
  {
    cat: 'training',
    icon: 'stetho',
    title: 'Clinical skills refresher series',
    text: 'Short, practical workshops that help nurses and midwives keep their skills current.',
  },
  {
    cat: 'research',
    icon: 'chart',
    title: 'Health workforce needs assessment',
    text: 'Evidence on skills gaps that shows where training investment matters most.',
  },
]
