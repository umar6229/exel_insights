'use client';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

export default function ExportButtons() {
  const exportPDF = async () => {
    const element = document.getElementById("dashboard");
    if (!element) return;
    const dataUrl = await toPng(element);
    const pdf = new jsPDF();
    pdf.addImage(dataUrl, "PNG", 0, 0, 210, 297);
    pdf.save("dashboard.pdf");
  };

  return (
    <div className="flex space-x-2 mb-4">
      <button onClick={exportPDF} className="px-3 py-1 bg-green-600 text-white rounded">
        Export PDF
      </button>
    </div>
  );
}