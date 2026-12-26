import ProcessTimeline from '../components/ProcessTimeline'
import { steps } from './data'

// Порядок работ «от заявки до акта» в общем стиле шагов.
export default function Timeline() {
  return <ProcessTimeline steps={steps} />
}
