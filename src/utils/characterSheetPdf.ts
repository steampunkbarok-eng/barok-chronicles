import jsPDF from "jspdf";
import html2canvas from "html2canvas";

/** Render in an isolated document, never in the app's off-screen coordinate space. */
export async function generateCharacterSheetPdfBase64(fullHtml: string): Promise<string> {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;left:0;top:0;width:794px;height:1123px;border:0;z-index:-1;pointer-events:none;";
  document.body.appendChild(frame);
  try {
    const doc = frame.contentDocument;
    if (!doc) throw new Error("PDF document unavailable");
    doc.open();
    doc.write(fullHtml);
    doc.close();
    doc.querySelectorAll<HTMLElement>(".page").forEach((page) => {
      page.style.display = "flow-root";
      page.style.paddingBottom = "20px";
    });
    await doc.fonts.ready;
    const view = frame.contentWindow;
    if (!view) throw new Error("PDF window unavailable");
    await new Promise<void>((resolve) => view.requestAnimationFrame(() => view.requestAnimationFrame(() => resolve())));
    const pages = Array.from(doc.querySelectorAll<HTMLElement>(".page"));
    if (!pages.length || pages.length > 3) throw new Error("Invalid PDF page count");
    const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
    for (const [index, page] of pages.entries()) {
      if (!page.textContent?.trim()) throw new Error("Empty PDF page");
      const canvas = await html2canvas(page, {
        scale: 2, backgroundColor: "#ffffff", logging: false,
        windowWidth: 794, windowHeight: 1123, scrollX: 0, scrollY: 0,
      });
      const pixels = canvas.getContext("2d")?.getImageData(0, 0, canvas.width, canvas.height).data;
      if (!pixels || !pixels.some((value, i) => i % 4 !== 3 && value < 220)) throw new Error("Blank PDF rendering");
      const scale = Math.min(190 / canvas.width, 277 / canvas.height);
      if (index) pdf.addPage();
      pdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 10, 10, canvas.width * scale, canvas.height * scale);
    }
    return pdf.output("datauristring").split(",")[1];
  } finally {
    frame.remove();
  }
}

export async function downloadSheetPdf(html: string, filename: string): Promise<void> {
  const base64 = await generateCharacterSheetPdfBase64(html);
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/** Open immediately (so popup blockers do not swallow an awaited print request). */
export function fitSheetForPrint(doc: Document): void {
  const style = doc.createElement("style");
  style.textContent = "@page { size: A4 portrait; margin: 10mm; } body { padding:0; margin:0; width:190mm; max-width:190mm; } .page { display:flow-root; break-after:page; } .page:last-child { break-after:auto; }";
  doc.head.appendChild(style);
  doc.querySelectorAll<HTMLElement>(".page").forEach((page) => {
    const box = page.getBoundingClientRect();
    const ratio = Math.min(1, (277 * 96 / 25.4 - 4) / box.height, (190 * 96 / 25.4 - 4) / box.width);
    page.style.setProperty("zoom", String(ratio));
  });
}

export function printSheet(html: string): void {
  const popup = window.open("", "_blank");
  if (!popup) throw new Error("Print popup blocked");
  popup.document.open();
  popup.document.write(html);
  popup.document.close();
  void popup.document.fonts.ready.then(() => {
    if (!popup.closed) { fitSheetForPrint(popup.document); popup.focus(); popup.print(); }
  });
}