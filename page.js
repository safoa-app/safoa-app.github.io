// Reads the newest release from GitHub so that a release needs no page edit. Text is set with textContent only.
(async () => {
  try {
    const r = await fetch("https://api.github.com/repos/safoa-app/safoa-app.github.io/releases/latest");
    if (!r.ok) return; // nothing published yet: the page already says so
    const release = await r.json();
    const button = document.getElementById("button");
    button.href = "https://github.com/safoa-app/safoa-app.github.io/releases/latest/download/app.apk";
    button.textContent = "Download Safoa";
    button.classList.remove("off");
    button.removeAttribute("aria-disabled");
    const date = new Date(release.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    document.getElementById("version").textContent = `${release.name}, published ${date}.`;
    // release.sh writes the review line first in the notes.
    const line = String(release.body || "").split("\n")[0].trim();
    if (line.startsWith("AI-assisted security review:")) document.getElementById("review").textContent = line;
    const print = String(release.body || "").match(/^Signing fingerprint \(SHA-256\): ([0-9a-f]{64})\s*$/m);
    if (print) document.getElementById("fingerprint").textContent = print[1];
  } catch {
    // Offline or rate limited: keep what the page says.
  }
})();
