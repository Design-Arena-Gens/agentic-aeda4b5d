"use client";

import { useMemo, useState } from 'react';
import { generateCinematicPrompts, type StyleOption } from '../lib/promptGenerator';

type Aspect = '16:9' | '9:16' | '1:1' | '2.39:1';

const defaultIdea = '';

export default function HomePage() {
  const [idea, setIdea] = useState<string>(defaultIdea);
  const [style, setStyle] = useState<StyleOption>('cinematic');
  const [emotion, setEmotion] = useState<string>('Cinematic and emotional');
  const [sceneCount, setSceneCount] = useState<number>(5);
  const [aspect, setAspect] = useState<Aspect>('16:9');

  const [voiceover, setVoiceover] = useState(true);
  const [dialogue, setDialogue] = useState(false);
  const [thumbnail, setThumbnail] = useState(true);
  const [captions, setCaptions] = useState(true);
  const [music, setMusic] = useState(true);

  const isReady = idea.trim().length > 0;

  const output = useMemo(() => {
    return generateCinematicPrompts(idea, {
      style,
      emotion,
      sceneCount,
      aspect,
      addOns: { voiceover, dialogue, thumbnail, captions, music },
    });
  }, [idea, style, emotion, sceneCount, aspect, voiceover, dialogue, thumbnail, captions, music]);

  function copy(text: string) {
    navigator.clipboard.writeText(text);
  }

  return (
    <div className="grid">
      <section className="card">
        <div>
          <label className="label">Idea or topic</label>
          <textarea
            className="textarea"
            placeholder="e.g., A lone astronaut crosses a glass desert at dusk"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
          />
          <small className="help">Use simple language. I will convert it into a full cinematic prompt.</small>
        </div>

        <div className="row" style={{ marginTop: 12 }}>
          <div>
            <label className="label">Style</label>
            <select className="select" value={style} onChange={(e) => setStyle(e.target.value as StyleOption)}>
              <option value="cinematic">Cinematic</option>
              <option value="dramatic">Dramatic</option>
              <option value="soft">Soft</option>
              <option value="documentary">Documentary</option>
              <option value="surreal">Surreal</option>
              <option value="noir">Noir</option>
              <option value="epic">Epic</option>
            </select>
          </div>
          <div>
            <label className="label">Emotion / mood</label>
            <input className="input" value={emotion} onChange={(e) => setEmotion(e.target.value)} />
          </div>
        </div>

        <div className="row" style={{ marginTop: 12 }}>
          <div>
            <label className="label">Scenes</label>
            <input
              className="input"
              type="number"
              min={3}
              max={9}
              value={sceneCount}
              onChange={(e) => setSceneCount(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="label">Aspect ratio</label>
            <select className="select" value={aspect} onChange={(e) => setAspect(e.target.value as Aspect)}>
              <option value="16:9">16:9</option>
              <option value="9:16">9:16</option>
              <option value="1:1">1:1</option>
              <option value="2.39:1">2.39:1</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
          <label className="label">Optional add-ons</label>
          <label className="checkbox"><input type="checkbox" checked={voiceover} onChange={(e) => setVoiceover(e.target.checked)} /> Voiceover script</label>
          <label className="checkbox"><input type="checkbox" checked={dialogue} onChange={(e) => setDialogue(e.target.checked)} /> Dialogue</label>
          <label className="checkbox"><input type="checkbox" checked={thumbnail} onChange={(e) => setThumbnail(e.target.checked)} /> Thumbnail / Poster prompt</label>
          <label className="checkbox"><input type="checkbox" checked={captions} onChange={(e) => setCaptions(e.target.checked)} /> Captions & tags</label>
          <label className="checkbox"><input type="checkbox" checked={music} onChange={(e) => setMusic(e.target.checked)} /> Music style and sound mood</label>
        </div>

        <div className="actions" style={{ marginTop: 16 }}>
          <button className="button" disabled={!isReady} onClick={() => copy(output.fullPrompt)}>
            Copy full prompt
          </button>
          <button className="button secondary" disabled={!isReady} onClick={() => copy(JSON.stringify(output, null, 2))}>
            Copy JSON
          </button>
          <span className="badge"><span className="kbd">Enter</span> to submit, <span className="kbd">Ctrl/Cmd+C</span> to copy</span>
        </div>
      </section>

      <section className="card">
        <div style={{ display: 'grid', gap: 14 }}>
          <div>
            <div className="section-title">1) Video Concept</div>
            <div className="output">
              <strong>Title:</strong> {output.title}\n
              <strong>One-line idea:</strong> {output.oneLine}\n
              <strong>Mood & emotion:</strong> {output.mood}\n
              <strong>Style:</strong> {output.style}
            </div>
          </div>

          <div>
            <div className="section-title">2) Scene Breakdown</div>
            <div className="output">{output.sceneBreakdown}</div>
          </div>

          <div>
            <div className="section-title">3) Full Text-to-Video Prompt</div>
            <div className="output">{output.fullPrompt}</div>
          </div>

          {(voiceover || dialogue || thumbnail || captions || music) && (
            <div>
              <div className="section-title">4) Optional Add-ons</div>
              <div className="output">
                {voiceover && output.addOns?.voiceover && (<>
                  <strong>Voiceover script</strong>\n{output.addOns.voiceover}\n\n
                </>)}
                {dialogue && output.addOns?.dialogue && (<>
                  <strong>Dialogue</strong>\n{output.addOns.dialogue}\n\n
                </>)}
                {thumbnail && output.addOns?.thumbnail && (<>
                  <strong>Thumbnail/Poster prompt</strong>\n{output.addOns.thumbnail}\n\n
                </>)}
                {captions && output.addOns?.captions && (<>
                  <strong>Captions & tags</strong>\n{output.addOns.captions}\n\n
                </>)}
                {music && output.addOns?.music && (<>
                  <strong>Music & sound mood</strong>\n{output.addOns.music}
                </>)}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
