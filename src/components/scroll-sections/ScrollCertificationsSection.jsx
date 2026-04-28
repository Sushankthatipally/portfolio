import { useState } from "react";
import {
  VscChevronDown,
  VscChevronRight,
  VscEllipsis,
  VscFile,
  VscFolder,
  VscFolderOpened,
  VscLinkExternal,
} from "react-icons/vsc";

const CERT_TREE = [
  {
    name: "hackathons",
    files: [
      {
        name: "Hackathon_Certificate_01.cert",
        url: "https://drive.google.com/file/d/1uFun0nJmidYHsOa8bElN6ECYZxZRYYI9/view?usp=sharing",
      },
      {
        name: "Hackathon_Certificate_02.cert",
        url: "https://drive.google.com/file/d/1S_qRbBKM-DdckHUi-xK_Nkrp68nMrwK8/view?usp=sharing",
      },
      {
        name: "Hackathon_Certificate_03.cert",
        url: "https://drive.google.com/file/d/1J9wB4Yle9dmD02gbXrSwREK_mYLCzJsv/view?usp=sharing",
      },
    ],
  },
];

function ScrollCertificationsSection() {
  const [rootOpen, setRootOpen] = useState(true);
  const [openFolders, setOpenFolders] = useState(() =>
    Object.fromEntries(CERT_TREE.map((folder) => [folder.name, true])),
  );

  const toggleFolder = (name) => {
    setOpenFolders((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));
  };

  const certCount = CERT_TREE.reduce(
    (total, folder) => total + folder.files.length,
    0,
  );

  return (
    <section
      id="certifications"
      className="certifications-section relative w-full overflow-hidden bg-black px-6 py-24 text-white md:py-32"
    >
      <div className="certifications-grid-bg absolute inset-0 opacity-60" />
      <div className="certifications-vignette pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-3xl">
        <h2
          className="mb-10 text-center text-4xl font-bold tracking-tight text-white/90 md:mb-12 md:text-6xl"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          Certifications
        </h2>

        <div className="overflow-hidden rounded-lg border border-white/10 bg-[#1e1e1e] shadow-2xl">
          <div className="flex items-center justify-between border-b border-black/40 bg-[#3c3c3c] px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <span className="font-mono text-[11px] tracking-wider text-white/60">
              certifications - VS Code
            </span>
            <span className="w-12" />
          </div>

          <div className="bg-[#252526] font-mono text-[13px] text-[#cccccc]">
            <div className="flex items-center justify-between px-4 py-2 text-[11px] uppercase tracking-[0.15em] text-[#bbbbbb]">
              <span>Explorer</span>
              <VscEllipsis className="text-[14px]" />
            </div>

            <button
              type="button"
              className="flex w-full cursor-pointer select-none items-center gap-1 px-2 py-1 text-left text-[11px] uppercase tracking-[0.15em] text-[#bbbbbb] hover:bg-[#2a2d2e]"
              onClick={() => setRootOpen((value) => !value)}
            >
              {rootOpen ? (
                <VscChevronDown className="text-[14px]" />
              ) : (
                <VscChevronRight className="text-[14px]" />
              )}
              <span>Certificates</span>
            </button>

            {rootOpen && (
              <div className="pb-3">
                {CERT_TREE.map((folder) => {
                  const open = openFolders[folder.name];

                  return (
                    <div key={folder.name}>
                      <button
                        type="button"
                        className="flex w-full cursor-pointer select-none items-center gap-1 py-[3px] pl-4 pr-2 text-left hover:bg-[#2a2d2e]"
                        onClick={() => toggleFolder(folder.name)}
                      >
                        {open ? (
                          <VscChevronDown className="text-[14px] text-[#cccccc]" />
                        ) : (
                          <VscChevronRight className="text-[14px] text-[#cccccc]" />
                        )}
                        {open ? (
                          <VscFolderOpened className="text-[14px] text-[#dcb67a]" />
                        ) : (
                          <VscFolder className="text-[14px] text-[#dcb67a]" />
                        )}
                        <span className="ml-1 text-[#cccccc]">
                          {folder.name}
                        </span>
                      </button>

                      {open && (
                        <ul>
                          {folder.files.map((file) => (
                            <li key={file.name}>
                              <a
                                href={file.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-1 py-[3px] pl-10 pr-3 text-[#cccccc] transition-colors hover:bg-[#2a2d2e] hover:text-white focus:bg-[#094771] focus:outline-none"
                              >
                                <VscFile className="text-[14px] text-[#75beff]" />
                                <span className="ml-1 truncate">
                                  {file.name}
                                </span>
                                <VscLinkExternal className="ml-auto text-[12px] text-white/30 transition-colors group-hover:text-white/80" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between bg-[#007acc] px-3 py-1 font-mono text-[11px] text-white/95">
            <div className="flex items-center gap-3">
              <span>main</span>
              <span>-</span>
              <span>{certCount} certs</span>
            </div>
            <div className="flex items-center gap-3">
              <span>UTF-8</span>
              <span>plaintext</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScrollCertificationsSection;
