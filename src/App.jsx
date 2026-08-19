import React from "react"
import { Navbar } from "../components/Navbar"
import { Footer } from "../components/Footer"

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-20">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default App