import Lead from './Routing/lead'
import About from './Routing/About'
import Contact from './Routing/Contact'
import { Route, Routes } from 'react-router-dom'
import Nested from './Routing/Nested'

const App = () => {
  return (

    <Routes>
      <Route path="/" element={<Lead />} />
      <Route  path="/h" element={<Nested />}>
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>

    </Routes>

  )
}

export default App
