const particlesRoot = document.getElementById("particles");

for (let i = 0; i < 36; i += 1) {
  const dot = document.createElement("span");
  dot.className = "particle";
  dot.style.width = `${Math.random() * 3 + 1}px`;
  dot.style.height = dot.style.width;
  dot.style.left = `${Math.random() * 100}%`;
  dot.style.top = `${Math.random() * 100}%`;
  dot.style.animationDelay = `${Math.random() * 5}s`;
  dot.style.animationDuration = `${Math.random() * 8 + 8}s`;
  particlesRoot.appendChild(dot);
}

const highlightDataValues = () => {
  const main = document.querySelector("main");
  if (!main) return;

  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  const textNodes = [];

  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentNode;
    if (!parent) continue;
    if (parent.closest("svg")) continue;
    if (!node.textContent.trim()) continue;
    textNodes.push(node);
  }

  const regex = /(\d+(?:\.\d+)?(?:–\d+(?:\.\d+)?)?\s*(?:%|pct|亿元|亿|万元|万|元|家|次|天|个月|岁))(?:\+)?|(\d+(?:\.\d+)?\+)|(\d{4}年)/g;

  textNodes.forEach((node) => {
    const text = node.textContent;
    if (!regex.test(text)) return;
    regex.lastIndex = 0;
    const html = text.replace(regex, (match) => `<span class="data-highlight">${match}</span>`);
    const span = document.createElement("span");
    span.innerHTML = html;
    node.parentNode.replaceChild(span, node);
  });
};

highlightDataValues();

const exportButton = document.getElementById("export-word");

if (exportButton) {
  exportButton.addEventListener("click", () => {
    const contentRoot = document.querySelector("main");
    if (!contentRoot) return;

    const cloned = contentRoot.cloneNode(true);
    const exportSection = cloned.querySelector(".export-section");
    if (exportSection) exportSection.remove();

    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="utf-8">
          <title>乐纯拼多多全品类战略研究</title>
          <style>
            body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; color: #17324d; line-height: 1.75; padding: 24px; }
            h1, h2, h3, strong { color: #17324d; }
            table { width: 100%; border-collapse: collapse; margin: 12px 0 18px; }
            th, td { border: 1px solid #bfd5df; padding: 8px 10px; text-align: left; vertical-align: top; }
            th { background: #eef8fb; }
            .card-tag, .summary-label { color: #0f9f8a; font-weight: 700; }
            .summary-emphasis { border-left: 4px solid #0f9f8a; padding: 10px 12px; background: #f1fbf8; font-weight: 600; }
          </style>
        </head>
        <body>
          <h1>乐纯拼多多全品类战略研究</h1>
          ${cloned.innerHTML}
        </body>
      </html>
    `;

    const blob = new Blob(["\ufeff", html], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "乐纯拼多多全品类战略研究.doc";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });
}
