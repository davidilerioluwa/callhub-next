"use client";

import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

/**
 * Programmatically builds a vector PDF layout document from a blank canvas sheet,
 * injects structured transactional order values, and handles the user download stream.
 */
export const generateInvoicePdf = async (orderData: any) => {
  if (typeof window === "undefined") return;

  try {
    // 1. Create a brand new, empty PDF document
    const pdfDoc = await PDFDocument.create();

    // 2. Add a standard standard A4 layout page (595.27 x 841.89 points)
    const page = pdfDoc.addPage([595.27, 841.89]);
    const { width, height } = page.getSize();

    // 3. Embed default clean vector typography engines
    const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    // =========================================================
    // BRAND PACKAGING / HEADER AREA
    // =========================================================
    // Company Logo / Title
    page.drawText("CALLHUB", {
      x: 40,
      y: height - 60,
      size: 24,
      font: helveticaBold,
      color: rgb(0.06, 0.09, 0.16), // Slate 900
    });

    page.drawText("123 Innovation Way, Suite 100", {
      x: 40,
      y: height - 78,
      size: 9,
      font: helvetica,
      color: rgb(0.39, 0.45, 0.55),
    });
    page.drawText("Silicon Valley, CA 94016", {
      x: 40,
      y: height - 90,
      size: 9,
      font: helvetica,
      color: rgb(0.39, 0.45, 0.55),
    });

    // Document Meta Heading (Right Side Aligned)
    page.drawText("INVOICE", {
      x: width - 160,
      y: height - 60,
      size: 26,
      font: helveticaBold,
      color: rgb(0.06, 0.09, 0.16),
    });

    page.drawText(`Order Number: ${orderData.orderId}`, {
      x: width - 160,
      y: height - 80,
      size: 9,
      font: helvetica,
      color: rgb(0.28, 0.33, 0.41),
    });
    page.drawText(
      `Date: ${new Date(orderData.createdAt).toLocaleDateString()}`,
      {
        x: width - 160,
        y: height - 94,
        size: 9,
        font: helvetica,
        color: rgb(0.28, 0.33, 0.41),
      },
    );

    // Decorative Highlight Divider Bar
    page.drawRectangle({
      x: 40,
      y: height - 120,
      width: width - 80,
      height: 2,
      color: rgb(0, 0, 0),
    });

    // =========================================================
    // TRANSACTION PARTICIPANTS GRID COLS
    // =========================================================
    const gridY = height - 160;

    // Left Column: Client Data (UPDATED: Made header Slate 900 color mapping)
    page.drawText("BILLED TO", {
      x: 40,
      y: gridY,
      size: 9,
      font: helveticaBold,
      color: rgb(0.06, 0.09, 0.16), // Rich dark slate instead of light gray
    });
    page.drawText(orderData.fullname, {
      x: 40,
      y: gridY - 16,
      size: 11,
      font: helveticaBold,
      color: rgb(0.12, 0.16, 0.23),
    });
    page.drawText(orderData.email, {
      x: 40,
      y: gridY - 30,
      size: 9,
      font: helvetica,
      color: rgb(0.28, 0.33, 0.41),
    });
    page.drawText(orderData.phoneNumber, {
      x: 40,
      y: gridY - 42,
      size: 9,
      font: helvetica,
      color: rgb(0.28, 0.33, 0.41),
    });
    page.drawText(`${orderData.address}, ${orderData.region}`, {
      x: 40,
      y: gridY - 54,
      size: 9,
      font: helvetica,
      color: rgb(0.28, 0.33, 0.41),
    });

    // Right Column: Parameters (UPDATED: Made header Slate 900 color mapping)
    page.drawText("ORDER SUMMARY", {
      x: width - 240,
      y: gridY,
      size: 9,
      font: helveticaBold,
      color: rgb(0.06, 0.09, 0.16), // Rich dark slate instead of light gray
    });
    page.drawText("Payment Status:", {
      x: width - 240,
      y: gridY - 16,
      size: 9,
      font: helvetica,
      color: rgb(0.28, 0.33, 0.41),
    });

    // Status box accent
    page.drawText(orderData.paymentStatus.toUpperCase(), {
      x: width - 155,
      y: gridY - 16,
      size: 9,
      font: helveticaBold,
      color:
        orderData.paymentStatus === "paid"
          ? rgb(0.09, 0.64, 0.29)
          : rgb(0.86, 0.15, 0.15),
    });

    page.drawText("Method:", {
      x: width - 280,
      y: gridY - 30,
      size: 9,
      font: helvetica,
      color: rgb(0.28, 0.33, 0.41),
    });
    page.drawText(
      orderData.deliveryMethod === "homeDelivery" ? "Home Delivery" : "Pickup",
      {
        x: width - 195,
        y: gridY - 30,
        size: 9,
        font: helveticaBold,
        color: rgb(0.12, 0.16, 0.23),
      },
    );

    // =========================================================
    // TRANSACTION LINE ITEMS TABLE ROW STRUCT
    // =========================================================
    let tableY = gridY - 110;

    // Header strip background box block
    page.drawRectangle({
      x: 40,
      y: tableY,
      width: width - 80,
      height: 24,
      color: rgb(0.06, 0.09, 0.16), // Slate 900
    });

    // Header Labels text positioning variables
    page.drawText("Item Description", {
      x: 50,
      y: tableY + 8,
      size: 9,
      font: helveticaBold,
      color: rgb(1, 1, 1),
    });
    page.drawText("Qty", {
      x: width - 220,
      y: tableY + 8,
      size: 9,
      font: helveticaBold,
      color: rgb(1, 1, 1),
    });
    page.drawText("Unit Price", {
      x: width - 160,
      y: tableY + 8,
      size: 9,
      font: helveticaBold,
      color: rgb(1, 1, 1),
    });
    page.drawText("Total", {
      x: width - 85,
      y: tableY + 8,
      size: 9,
      font: helveticaBold,
      color: rgb(1, 1, 1),
    });

    // Loop data rows onto document page vertical grid tracking index variables
    orderData.items.forEach((item: any, index: number) => {
      tableY -= 28;

      // Zebra striping backgrounds mapping lines safely
      if (index % 2 === 0) {
        page.drawRectangle({
          x: 40,
          y: tableY - 4,
          width: width - 80,
          height: 28,
          color: rgb(0.97, 0.98, 0.99), // Slate 50
        });
      }

      // Draw subtle horizontal dividers under row frames
      page.drawRectangle({
        x: 40,
        y: tableY - 4,
        width: width - 80,
        height: 1,
        color: rgb(0.95, 0.96, 0.97),
      });

      // Item data injections mapping bounds string parameters
      page.drawText(
        item.title.length > 40
          ? item.title.substring(0, 38) + "..."
          : item.title,
        {
          x: 50,
          y: tableY + 6,
          size: 9,
          font: helvetica,
          color: rgb(0.2, 0.25, 0.33),
        },
      );
      page.drawText(item.quantity.toString(), {
        x: width - 215,
        y: tableY + 6,
        size: 9,
        font: helvetica,
        color: rgb(0.2, 0.25, 0.33),
      });
      page.drawText(`$${item.price.toFixed(2)}`, {
        x: width - 160,
        y: tableY + 6,
        size: 9,
        font: helvetica,
        color: rgb(0.2, 0.25, 0.33),
      });

      const rowTotal = item.quantity * item.price;
      page.drawText(`$${rowTotal.toFixed(2)}`, {
        x: width - 85,
        y: tableY + 6,
        size: 9,
        font: helveticaBold,
        color: rgb(0.06, 0.09, 0.16),
      });
    });

    // =========================================================
    // CALCULATION BLOCK SECTION BREAK
    // =========================================================
    tableY -= 40;
    const calcX = width - 200;

    // Subtotal Row
    page.drawText("Subtotal:", {
      x: calcX,
      y: tableY,
      size: 9,
      font: helvetica,
      color: rgb(0.39, 0.45, 0.55),
    });
    page.drawText(`$${orderData.subTotal.toFixed(2)}`, {
      x: width - 85,
      y: tableY,
      size: 9,
      font: helveticaBold,
      color: rgb(0.12, 0.16, 0.23),
    });

    // Delivery Row
    tableY -= 18;
    page.drawText("Delivery Fee:", {
      x: calcX,
      y: tableY,
      size: 9,
      font: helvetica,
      color: rgb(0.39, 0.45, 0.55),
    });
    page.drawText(`$${orderData.deliveryPrice.toFixed(2)}`, {
      x: width - 85,
      y: tableY,
      size: 9,
      font: helveticaBold,
      color: rgb(0.12, 0.16, 0.23),
    });

    // Grand Total Block Background
    tableY -= 30;
    page.drawRectangle({
      x: calcX - 10,
      y: tableY - 6,
      width: 190,
      height: 24,
      color: rgb(0.97, 0.98, 0.99),
    });

    // Grand Total Text elements
    page.drawText("Total Amount:", {
      x: calcX,
      y: tableY,
      size: 10,
      font: helveticaBold,
      color: rgb(0, 0, 0),
    });
    const grandTotalValue = orderData.subTotal + orderData.deliveryPrice;
    page.drawText(`$${grandTotalValue.toFixed(2)}`, {
      x: width - 85,
      y: tableY,
      size: 11,
      font: helveticaBold,
      color: rgb(0, 0, 0),
    });

    // =========================================================
    // ABSOLUTE BOTTOM FOOTER LABEL
    // =========================================================
    page.drawRectangle({
      x: 40,
      y: 60,
      width: width - 80,
      height: 1,
      color: rgb(0, 0, 0),
    });

    page.drawText(
      "Thank you for your business! If you have any inquiries regarding this document, contact support@callhub.com",
      {
        x: 40,
        y: 45,
        size: 8,
        font: helvetica,
        color: rgb(0, 0, 0),
      },
    );

    // 4. Output compiled file stream sequence array bytes block
    const finalBytes = await pdfDoc.save();

    // 5. FIX: Pull the underlying ArrayBuffer memory target to satisfy strict Blob typing checks
    const fileBlob = new Blob([finalBytes as BlobPart], {
      type: "application/pdf",
    });
    const virtualLink = document.createElement("a");
    virtualLink.href = URL.createObjectURL(fileBlob);
    virtualLink.download = `Invoice-${orderData.orderId}.pdf`;
    document.body.appendChild(virtualLink);
    virtualLink.click();
    document.body.removeChild(virtualLink);
  } catch (error) {
    console.error("Vector creation run exception handled:", error);
    alert(
      "Could not construct standalone layout array stream target documentation assets.",
    );
  }
};
