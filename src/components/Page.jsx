import { useEffect } from 'react'

/** Page wrapper: sets the document title and plays the page-in animation. */
export default function Page({ title, children }) {
  useEffect(() => {
    document.title = title
  }, [title])
  return <div className="page">{children}</div>
}
