import React from 'react'
import { Link } from 'react-router'
import './Home.css'

function Home() {
  return (
    <main className="home-page">
      <section className="home-intro">
        <p className="home-eyebrow">STUDENT OPERATIONS</p>
        <h1>Keep every student journey moving.</h1>
        <p className="home-copy">A clear, focused workspace for tracking student records, progress, and status in one place.</p>
        <div className="home-actions">
          <Link className="home-primary" to="/dashboard">Open dashboard</Link>
          <Link className="home-secondary" to="/studentlist">Browse students</Link>
        </div>
      </section>
      <section className="home-highlight" aria-label="System highlights">
        <div><strong>01</strong><span>One organized student directory</span></div>
        <div><strong>02</strong><span>Progress you can understand at a glance</span></div>
      </section>
    </main>
  )
}

export default Home