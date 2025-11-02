import { useState } from 'react'

export default function TextForm({ heading = "Transform Your Text" }) {
  const [text, setText] = useState("")

  const handleUpClick = () => setText(text.toUpperCase())
  const handleLoClick = () => setText(text.toLowerCase())
  const handleClearClick = () => setText("")
  const handleCopyClick = () => {
    navigator.clipboard.writeText(text)
    alert('Text copied to clipboard!')
  }
  const handleOnChange = (e) => setText(e.target.value)
  
  const speak = () => {
    if (!text.trim()) return
    const msg = new SpeechSynthesisUtterance(text)
    window.speechSynthesis.speak(msg)
  }

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
  const charCount = text.length
  const sentenceCount = text.split(/[.!?]+/).filter(Boolean).length
  const paragraphCount = text.split(/\n+/).filter(p => p.trim()).length
  const readingTime = (wordCount * 0.008).toFixed(1)

  const features = [
    { name: "UPPERCASE", action: handleUpClick, color: "primary" },
    { name: "lowercase", action: handleLoClick, color: "secondary" },
    { name: "Clear", action: handleClearClick, color: "danger" },
    { name: "Copy", action: handleCopyClick, color: "success" },
    { name: "Speak", action: speak, color: "warning" },
  ]

  return (
    <div className="fade-in">
      <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <div className="text-center mb-4">
          <h1 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '2.5rem' }}>
            {heading}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>
            Powerful text transformation tools at your fingertips
          </p>
        </div>

        <textarea 
          className="modern-textarea"
          value={text} 
          onChange={handleOnChange} 
          rows="8"
          placeholder="Start typing your text here... "
        />
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <button
              key={index}
              className={`btn-modern btn-${feature.color}`}
              onClick={feature.action}
              disabled={!text.trim() && feature.name !== "Clear"}
            >
              <span style={{ fontSize: '1.2rem', marginRight: '8px' }}>
                {feature.icon}
              </span>
              {feature.name}
            </button>
          ))}
        </div>

        {text && (
          <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
            <div className="stats-card">
              <div className="stats-number">{wordCount}</div>
              <div className="stats-label">Words</div>
            </div>
            <div className="stats-card">
              <div className="stats-number">{charCount}</div>
              <div className="stats-label">Characters</div>
            </div>
            <div className="stats-card">
              <div className="stats-number">{sentenceCount}</div>
              <div className="stats-label">Sentences</div>
            </div>
            <div className="stats-card">
              <div className="stats-number">{paragraphCount}</div>
              <div className="stats-label">Paragraphs</div>
            </div>
            <div className="stats-card">
              <div className="stats-number">{readingTime}</div>
              <div className="stats-label">Minutes Read</div>
            </div>
          </div>
        )}
      </div>

      {text && (
        <div className="preview-box fade-in">
          <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
           Text Preview
          </h3>
          <p style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
            {text || "Nothing to preview... Start typing above! "}
          </p>
        </div>
      )}
    </div>
  )
}