
// ==========================================
// DOWNLOAD PORTFOLIO PDF — DESKTOP VERSION
// ==========================================

async function downloadPortfolioPDF() {

    const button = document.getElementById("downloadPortfolio");
    const originalContent = button.innerHTML;

    let exportContainer;

    try {

        button.disabled = true;
        button.textContent = "Generating PDF...";

        await document.fonts.ready;

        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF({
            orientation: "landscape",
            unit: "mm",
            format: [338.67, 190.5],
            compress: true
        });

        const sectionIds = [
            "home",
            "about",
            "experience",
            "skills",
            "projects",
            "certificates",
            "contact"
        ];

        exportContainer = document.createElement("div");
        exportContainer.className = "pdf-export-container";

        document.body.appendChild(exportContainer);

        let pageCount = 0;

        for (const id of sectionIds) {

            const section = document.getElementById(id);

            if (!section) continue;

            const page = document.createElement("div");
            page.className = "pdf-export-page";

            const clonedSection = section.cloneNode(true);

            clonedSection.querySelectorAll(
                ".hero-downloads, .journey-footer"
            ).forEach(element => element.remove());

            page.appendChild(clonedSection);
            exportContainer.appendChild(page);

            const canvas = await html2canvas(page, {
                scale: 2,
                useCORS: true,
                backgroundColor: "#080B0D",
                windowWidth: 1440,
                windowHeight: Math.max(810, page.scrollHeight),
                logging: false
            });

            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();

            const imageData = canvas.toDataURL("image/jpeg", 0.98);

            const ratio = Math.min(
                pageWidth / canvas.width,
                pageHeight / canvas.height
            );

            const imageWidth = canvas.width * ratio;
            const imageHeight = canvas.height * ratio;

            const x = (pageWidth - imageWidth) / 2;
            const y = (pageHeight - imageHeight) / 2;

            if (pageCount > 0) {
                pdf.addPage();
            }

            pdf.setFillColor(8, 11, 13);
            pdf.rect(0, 0, pageWidth, pageHeight, "F");

            pdf.addImage(
                imageData,
                "JPEG",
                x,
                y,
                imageWidth,
                imageHeight
            );

            pageCount++;

            page.remove();

        }

        if (pageCount === 0) {
            throw new Error("No portfolio sections found.");
        }

        pdf.save("Portfolio-Dwi-Humaira-Hafizah.pdf");

    } catch (error) {

        console.error("PDF Export Error:", error);

        alert("Failed to generate PDF. Please try again.");

    } finally {

        if (exportContainer) {
            exportContainer.remove();
        }

        button.disabled = false;
        button.innerHTML = originalContent;

        if (window.lucide) {
            lucide.createIcons();
        }

    }

}
