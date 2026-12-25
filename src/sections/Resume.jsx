
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { Download } from "lucide-react";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function Resume() {
  const resumePath = "/karthikresume.pdf";
  const [numPages, setNumPages] = useState(null);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  return (
    <main
  className=" relative min-h-screen bg-cover bg-center bg-fixed px-3 pb-16 pt-28 sm:px-8"
  style={{
    backgroundImage: "url('/images/space3.png')",
  }}
>
      {/* Download Button */}
      <div className="mx-auto mb-6 flex max-w-5xl justify-center">
        <a
          href={resumePath}
          download="karthikresume.pdf"
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-500"
        >
          <Download size={18} />
          Download CV
        </a>
      </div>

     {/* Resume Pages */}
<div className="mx-auto flex w-full max-w-5xl flex-col items-center">

  <Document
    file={resumePath}
    onLoadSuccess={onDocumentLoadSuccess}
    loading={
      <p className="text-center text-white">Loading resume...</p>
    }
    error={
      <p className="text-center text-red-400">
        Unable to load resume.
      </p>
    }
  >
    {Array.from(new Array(numPages || 0), (_, index) => (
      <div
        key={`page_${index + 1}`}
        className="mb-5 flex w-full justify-center"
      >
        <Page
          pageNumber={index + 1}
          width={850}
          renderTextLayer={true}
          renderAnnotationLayer={true}
        />
      </div>
      
    ))}
  </Document>

   {/* Download Button */}
      <div className="mx-auto mb-6 flex max-w-5xl justify-center">
        <a
          href={resumePath}
          download="karthikresume.pdf"
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-3 font-medium text-white transition hover:bg-violet-500"
        >
          <Download size={18} />
          Download CV
        </a>
      </div>

</div>
    </main>
  );
}

export default Resume;
