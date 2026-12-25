import './Apps.css'
import { useState } from 'react'

import mira from '/src/assets/apps/mira.svg'
import nokk from '/src/assets/apps/nokk.svg'
import raycast from '/src/assets/apps/raycast.png'
import vscode from '/src/assets/apps/vscode.png'
import onepassword from '/src/assets/apps/1password.png'
import spotify from '/src/assets/apps/spotify.png'

// Apps I've made. `link` is optional; `demo` is an optional component shown beside the text.
const madeByMe = [
  {
    name: 'Mira',
    kind: 'macOS menu bar app',
    icon: mira,
    about:
      "Sometimes I like my laptop beside the monitor, sometimes below it. Mira switches between the two display arrangements with one shortcut, so I don't have to open System Settings.",
    shortcut: ['⌃', '⌥', '⌘', 'D'],
    demo: MiraDemo,
    link: 'https://github.com/ritthickkt/mira',
  },
  {
    name: 'Nokk',
    kind: 'macOS notch app',
    icon: nokk,
    about:
      "A dynamic island for my MacBook. Nokk hides in the notch, shows the album cover while Spotify plays, and opens into a small player when I hover over it.",
    demo: NokkDemo,
    link: 'https://github.com/ritthickkt/nokk',
  },
]

// Popular apps I use. `extra` is an optional second link, hidden until it has a `link`.
const everyday = [
  { name: 'Raycast', kind: 'Launcher', icon: raycast, about: 'Opens apps, finds files and runs commands from the keyboard.', link: 'https://www.raycast.com' },
  { name: 'VS Code', kind: 'Code editor', icon: vscode, about: 'My editor, and the home of two extensions I built.', link: 'https://code.visualstudio.com' },
  { name: '1Password', kind: 'Passwords', icon: onepassword, about: 'Keeps logins in one vault and fills them in for me.', link: 'https://1password.com' },
  {
    name: 'Spotify',
    kind: 'Music',
    icon: spotify,
    about: "What I listen to while I'm coding or locked in.",
    link: 'https://www.spotify.com',
    // Paste the playlist URL here once it's public.
    extra: { label: 'My coding playlist', link: null },
  },
]

function MiraDemo() {
  const [stacked, setStacked] = useState(false)

  return (
    <div className="mira-demo">
      <div className={`mira-stage${stacked ? ' is-stacked' : ''}`} aria-hidden="true">
        <span className="mira-screen mira-monitor">Monitor</span>
        <span className="mira-screen mira-laptop">Laptop</span>
      </div>
      <div className="mira-controls">
        <span className="mira-layout" aria-live="polite">
          {stacked ? 'Stacked' : 'Side by side'}
        </span>
        <button type="button" className="mira-button" onClick={() => setStacked((s) => !s)}>
          Switch
        </button>
      </div>
    </div>
  )
}

function NokkDemo() {
  const [open, setOpen] = useState(false)

  return (
    <div className="mira-demo">
      <div className={`nokk-screen${open ? ' is-open' : ''}`} aria-hidden="true">
        <div
          className="nokk-island"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <span className="nokk-cover" />
          <span className="nokk-bars">
            <i /><i /><i /><i />
          </span>
          <div className="nokk-player">
            <span className="nokk-title">Now playing</span>
            <span className="nokk-artist">Spotify</span>
            <span className="nokk-progress" />
          </div>
        </div>
      </div>
      <div className="mira-controls">
        <span className="mira-layout" aria-live="polite">
          {open ? 'Open' : 'In the notch'}
        </span>
        <button type="button" className="mira-button" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Open'}
        </button>
      </div>
    </div>
  )
}

function Apps() {
  return (
    <div className="apps">
      <div className="apps-group">
        <h3 className="apps-subhead">Made by me</h3>
        {madeByMe.map(({ demo: Demo, ...app }) => (
          <article className="app-feature" key={app.name}>
            <div className="app-feature-text">
              <div className="app-head">
                <img src={app.icon} alt="" width={56} height={56} />
                <div>
                  <h4 className="app-name">{app.name}</h4>
                  <span className="app-kind">{app.kind}</span>
                </div>
              </div>
              <p className="app-about">{app.about}</p>
              {app.shortcut && (
                <div className="app-shortcut" role="img" aria-label={`Shortcut: ${app.shortcut.join(' ')}`}>
                  {app.shortcut.map((key) => (
                    <kbd key={key}>{key}</kbd>
                  ))}
                </div>
              )}
              {app.link && (
                <a className="app-link app-card-link" href={app.link} target="_blank" rel="noreferrer">
                  View on GitHub
                </a>
              )}
            </div>
            {Demo && <Demo />}
          </article>
        ))}
      </div>

      <div className="apps-group">
        <h3 className="apps-subhead">Everyday apps</h3>
        <div className="apps-grid">
          {everyday.map((app) => (
            <div className="app-card" key={app.name}>
              <div className="app-head">
                <img src={app.icon} alt="" width={48} height={48} loading="lazy" />
                <div>
                  <h4 className="app-name">
                    <a className="app-card-link" href={app.link} target="_blank" rel="noreferrer">
                      {app.name}
                    </a>
                  </h4>
                  <span className="app-kind">{app.kind}</span>
                </div>
              </div>
              <p className="app-about">{app.about}</p>
              {app.extra?.link && (
                <a className="app-link app-extra" href={app.extra.link} target="_blank" rel="noreferrer">
                  {app.extra.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Apps
