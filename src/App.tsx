import {useRef, useState} from "react";
import {ArrowDownToLine, X} from "lucide-react";
import {PrivacyContent, TermsContent} from "./components/LegalContent";
import Postcard from "./components/Postcard";

const download = "https://github.com/Srihar1-raman/qopy-releases/releases/latest/download/qopy.dmg";
const titles = {setup: "Set up qopy", privacy: "Privacy", terms: "Terms of service"};

function Setup() {
  return <>
    <p>You'll need a Mac running macOS 14 or later.</p>
    <ol>
      <li>Open the downloaded disk image, drag qopy to Applications and launch it.</li>
      <li>When prompted, allow Screen Recording and Accessibility under System Settings → Privacy &amp; Security. Reopen qopy if macOS asks.</li>
      <li>Press ⌘⇧2 and drag over the words you want. Press ⌘V to paste them.</li>
    </ol>
    <details>
      <summary>What if macOS blocks the app?</summary>
      <p>Check that you downloaded qopy from the linked GitHub release. If you trust the app, go to System Settings → Privacy &amp; Security and choose Open Anyway for qopy.</p>
    </details>
    <a className="download" href={download}>Download for Mac <ArrowDownToLine size={16}/></a>
  </>;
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
      <a className="download" href={download}>Download for Mac <ArrowDownToLine size={16}/></a>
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
