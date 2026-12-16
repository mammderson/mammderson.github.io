import { BulletList } from '../components/BulletList'
import { Callout } from '../components/Callout'
import { friday } from '../content'

// Rendered inside Night Activities.
export function Friday() {
  return (
    <div id="friday">
      <p>{friday.intro}</p>
      {/* Collapsed by default, so the PJ Party stays the main event */}
      <details className="group-rates nights-box">
        <summary>Things to do</summary>
        {friday.options.map((o) => (
          <div key={o.title}>
            <h4>{o.title}</h4>
            <p>{o.body}</p>
            {'warning' in o && o.warning && <Callout type="warning">{o.warning}</Callout>}
          </div>
        ))}
        <h4>{friday.dinnerTitle}</h4>
        <BulletList items={friday.dinner} />
      </details>
    </div>
  )
}
