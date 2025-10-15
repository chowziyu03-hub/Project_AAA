import React, { useState } from 'react';
import './App.css';

function App() {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('Professional');
  const [captions, setCaptions] = useState<string[]>([]);
  const [hashtags, setHashtags] = useState<string[]>([]);

  const handleGenerate = () => {
    // Mock AI generation
    const generatedCaptions = [
      `This is a professional caption about ${topic}.`,
      `Presenting our latest work on ${topic}.`,
      `Exploring the future of ${topic}.`,
    ];
    const generatedHashtags = [
      `#${topic.split(' ').join('')}`,
      '#innovation',
      '#future',
      '#tech',
      '#business',
      '#marketing',
      '#creativity',
      '#digital',
      '#socialmedia',
      '#content',
    ];
    setCaptions(generatedCaptions);
    setHashtags(generatedHashtags);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Caption & Hashtag Assistant</h1>
      </header>
      <main className="container mt-5">
        <div className="row">
          <div className="col-md-8 offset-md-2">
            <div className="card shadow-sm">
              <div className="card-body">
                <h2 className="card-title">Generate Perfect Captions in Seconds</h2>
                <p className="card-subtitle mb-4 text-muted">Your AI-powered assistant for on-brand social media content.</p>
                
                <div className="mb-3">
                  <label htmlFor="topic" className="form-label">Topic/Keywords:</label>
                  <textarea
                    id="topic"
                    className="form-control"
                    rows={3}
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., new product launch for a coffee brand"
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label htmlFor="tone" className="form-label">Tone:</label>
                  <select
                    id="tone"
                    className="form-select"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                  >
                    <option>Professional</option>
                    <option>Friendly</option>
                    <option>Witty</option>
                    <option>Inspiring</option>
                  </select>
                </div>

                <button className="btn btn-primary w-100" onClick={handleGenerate}>
                  Generate
                </button>
              </div>
            </div>
          </div>
        </div>

        {captions.length > 0 && (
          <div className="row mt-5">
            <div className="col-md-8 offset-md-2">
              <h3 className="section-title">Generated Captions</h3>
              {captions.map((caption, index) => (
                <div className="card mb-3" key={index}>
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <p className="mb-0">{caption}</p>
                    <button className="btn btn-secondary btn-sm" onClick={() => copyToClipboard(caption)}>
                      Copy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {hashtags.length > 0 && (
          <div className="row mt-4">
            <div className="col-md-8 offset-md-2">
              <h3 className="section-title">Suggested Hashtags</h3>
              <div className="card">
                <div className="card-body d-flex flex-wrap gap-2">
                  {hashtags.map((tag, index) => (
                    <span className="badge bg-light text-dark" key={index}>{tag}</span>
                  ))}
                   <button className="btn btn-secondary btn-sm ms-auto" onClick={() => copyToClipboard(hashtags.join(' '))}>
                      Copy All
                    </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;