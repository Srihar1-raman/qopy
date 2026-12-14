import {useRef, useState} from "react";
import {ArrowDownToLine, MoveRight, X} from "lucide-react";
import {PrivacyContent, TermsContent} from "./components/LegalContent";
import Postcard from "./components/Postcard";

const download = "https://qopy.combif1am.site/qopy.dmg";
const titles = {setup: "Set up qopy", privacy: "Privacy", terms: "Terms of service"};

function Setup() {
  return <div className="install">
    <p>Open the .dmg, then drag qopy into Applications.</p>
    <div className="install-drag" aria-hidden="true">
      <div><img src="/qopy.png" width="66" height="66" alt=""/>qopy</div>
      <MoveRight size={54} strokeWidth={1.4}/>
      <div>
        <svg width="82" height="66" viewBox="0 0 82 66" fill="none">
          <defs>
            <linearGradient id="folder" x2="0" y2="1">
              <stop stopColor="#8cdeff"/><stop offset="1" stopColor="#31a7ef"/>
            </linearGradient>
          </defs>
          <path fill="#248ed2" d="M2 10Q2 4 8 4H29Q32 4 35 7L40 12H74Q80 12 80 18V54H2Z"/>
          <rect x="5" y="16" width="72" height="30" rx="4" fill="white"/>
          <rect x="1" y="18" width="80" height="46" rx="6" fill="url(#folder)"/>
          <path d="M31 53 44 30M38 30l13 23M27 46h28" stroke="#227fb8" strokeWidth="4" strokeLinecap="round"/>
        </svg>
        Applications
      </div>
    </div>
    <strong>Open qopy from Applications.</strong>
    <p>If Apple can’t verify it, click <b>Done</b>. Only continue if you trust the download.</p>
    <img className="security-guide" src="/qopy-security.svg" width="448" height="146"
      alt="In System Settings, open Privacy &amp; Security. Scroll to Security and click Open Anyway next to qopy."/>
    <details>
      <summary>Need help?</summary>
      <p>No window? Open the qopy drive in Finder’s sidebar or on your desktop.</p>
      <p>This release isn’t notarized. Open Anyway appears after a blocked launch. Leave “Allow applications from” unchanged.</p>
      <p>Look for qopy in the menu bar. Allow Screen Recording and Accessibility when prompted, then press ⌘⇧2.</p>
    </details>
    <a className="download" href={download}>Download for Mac <ArrowDownToLine size={16}/></a>
  </div>;
}

export default function App() {
  const [section, setSection] = useState<keyof typeof titles>("setup");
  const dialog = useRef<HTMLDialogElement>(null);
  function open(section: keyof typeof titles) {
    setSection(section);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }

  return <>
    <header>
      <div className="brand"><img src="/qopy.png" alt="" width="40" height="40"/>qopy</div>
      <button className="setup" onClick={() => open("setup")}>How to install</button>
      <a className="download" href={download} onClick={() => open("setup")}>Download for Mac <ArrowDownToLine size={16}/></a>
    </header>
    <main>
      <h1>Copy text from your screen</h1>
      <p className="intro">Press <kbd aria-label="Command Shift 2">⌘ ⇧ 2</kbd> on your Mac and drag over text in an image or video. <span>Paste with <kbd aria-label="Command V">⌘ V</kbd>.</span></p>
      <Postcard/>
    </main>
    <footer>
      <span>macOS 14 or later</span>
      <button onClick={() => open("setup")}>Setup</button>
      <button onClick={() => open("privacy")}>Privacy</button>
      <button onClick={() => open("terms")}>Terms</button>
      <a href="https://github.com/Srihar1-raman/qopy">GitHub</a>
    </footer>
    <dialog ref={dialog} aria-labelledby="title" onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close();
    }}>
      <article>
        <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}><X size={20}/></button>
        <h2 id="title">{titles[section]}</h2>
        {section === "setup" ? <Setup/> : section === "privacy" ? <PrivacyContent/> : <TermsContent/>}
      </article>
    </dialog>
  </>;
}
