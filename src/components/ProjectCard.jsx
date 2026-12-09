import Icon from './Icon'
import { categories } from '../data/projects'

export default function ProjectCard({ cat, icon, title, text }) {
  const c = categories[cat]
  return (
    <article className="proj" data-cat={cat}>
      <div className={`proj-art ${c.art}`}>
        <span className="sample">Sample project</span>
        <Icon name={icon} className="ico big" />
      </div>
      <div className="proj-body">
        <div className="chips">
          <span className={`pc ${c.chip}`}>{c.label}</span>
        </div>
        <h3>{title}</h3>
        <p>{text}</p>
        <p className="pending">Partners and results to be added</p>
      </div>
    </article>
  )
}
