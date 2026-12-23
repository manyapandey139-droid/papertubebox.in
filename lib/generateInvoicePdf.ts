import { jsPDF } from 'jspdf';
import { Order } from '@/data/initialOrders';
import { COMPANY_INFO } from '@/data/products';

export type BillFormat = '3x5' | 'a4';

const formatINR = (amount: number, decimals = 0): string => {
  const num = Number(amount || 0);
  return `Rs. ${num.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
};

const loadLogoDataUrl = (src: string): Promise<string | null> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve(null);
      return;
    }
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 128;
        canvas.height = img.naturalHeight || 128;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/jpeg', 0.92));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
};

export async function downloadInvoicePdf(order: Order, format: BillFormat): Promise<void> {
  const subtotal =
    typeof order.subtotalAmount === 'number'
      ? order.subtotalAmount
      : Math.round(order.items.reduce((s, it) => s + Number(it.unitPrice || 0) * Number(it.quantity || 0), 0));

  const gstRate = order.gstRate || 18;
  const gstAmount =
    typeof order.gstAmount === 'number' ? order.gstAmount : Math.round(subtotal * (gstRate / 100));
  const grandTotal = order.totalAmount || subtotal + gstAmount;
  const totalPieces = Number(
    order.totalPieces || order.items.reduce((s, it) => s + Number(it.quantity || 0), 0)
  );

  const logoDataUrl = await loadLogoDataUrl('/images/logo-ptb.jpg');
  const safeId = (order.id || 'ORDER').replace(/[^a-zA-Z0-9-_]/g, '');

  if (format === '3x5') {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'in',
      format: [3, 5],
    });

    const m = 0.14;
    const rightX = 3 - m;
    const maxW = rightX - m;
    let y = 0.16;

    // Header
    if (logoDataUrl) {
      try {
        doc.addImage(logoDataUrl, 'JPEG', m, y, 0.34, 0.34);
      } catch {
        // ignore logo draw issue
      }
    }
    const textStartX = logoDataUrl ? m + 0.4 : m;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text('PAPER TUBE BOXES', textStartX, y + 0.1);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(71, 85, 105);
    doc.text('papertubeboxes.in • Kanpur, UP', textStartX, y + 0.21);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(30, 41, 59);
    doc.text(`GSTIN: ${COMPANY_INFO.gstin}`, textStartX, y + 0.32);

    // Top-right TAX BILL badge
    doc.setFillColor(15, 23, 42);
    doc.roundedRect(rightX - 0.62, y, 0.62, 0.18, 0.03, 0.03, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(255, 255, 255);
    doc.text('TAX BILL', rightX - 0.31, y + 0.12, { align: 'center' });

    doc.setFontSize(6.5);
    doc.setTextColor(71, 85, 105);
    doc.text('3" x 5"', rightX, y + 0.28, { align: 'right' });

    y += 0.42;
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.015);
    doc.line(m, y, rightX, y);
    y += 0.13;

    // Invoice Meta
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(15, 23, 42);
    doc.text(`Bill No: #${order.id}`, m, y);
    doc.text(
      `${order.paymentStatus} (${order.paymentMethod === 'Razorpay' ? 'Online' : 'Bank'})`,
      rightX,
      y,
      { align: 'right' }
    );
    y += 0.11;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(51, 65, 85);
    doc.text(`Date: ${order.createdAt}`, m, y);
    doc.text(`Status: ${order.orderStatus}`, rightX, y, { align: 'right' });

    y += 0.08;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.008);
    doc.line(m, y, rightX, y);
    y += 0.08;

    // Customer Box
    const fullAddress = [order.address, order.city, order.state, order.pincode]
      .filter(Boolean)
      .join(', ');
    const addrLines = doc.splitTextToSize(fullAddress || '-', maxW - 0.14);
    const shipText =
      order.shippingPartner || order.biltyNumber || order.transporterName
        ? `Ship: ${order.shippingPartner || order.transporterName || 'Courier'}${
            order.biltyNumber ? ` | LR: ${order.biltyNumber}` : ''
          }`
        : '';
    const shipLines = shipText ? doc.splitTextToSize(shipText, maxW - 0.14) : [];

    let custBoxH = 0.36 + addrLines.length * 0.1;
    if (order.gstin) custBoxH += 0.1;
    if (shipLines.length > 0) custBoxH += 0.04 + shipLines.length * 0.1;

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(m, y, maxW, custBoxH, 0.04, 0.04, 'FD');

    let cy = y + 0.11;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.8);
    doc.setTextColor(100, 116, 139);
    doc.text('CUSTOMER / SHIP TO:', m + 0.07, cy);
    cy += 0.11;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text(order.customerName || 'Customer', m + 0.07, cy);
    cy += 0.1;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.text(
      `Ph: ${order.countryCode ? `${order.countryCode} ` : ''}${order.phone || '-'}`,
      m + 0.07,
      cy
    );
    cy += 0.1;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(51, 65, 85);
    doc.text(addrLines, m + 0.07, cy);
    cy += addrLines.length * 0.1;

    if (order.gstin) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.3);
      doc.text(`Buyer GSTIN: ${order.gstin}`, m + 0.07, cy);
      cy += 0.1;
    }

    if (shipLines.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.3);
      doc.setTextColor(146, 64, 14);
      doc.text(shipLines, m + 0.07, cy + 0.02);
    }

    y += custBoxH + 0.11;

    // Items Table Header
    const colQtyX = 1.94;
    const colRateX = 2.34;

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.01);
    doc.line(m, y, rightX, y);
    y += 0.12;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(15, 23, 42);
    doc.text('ITEM', m, y);
    doc.text('QTY', colQtyX, y, { align: 'right' });
    doc.text('RATE', colRateX, y, { align: 'right' });
    doc.text('AMT', rightX, y, { align: 'right' });

    y += 0.05;
    doc.line(m, y, rightX, y);
    y += 0.12;

    // Items Rows
    for (const item of order.items) {
      const qty = Number(item.quantity || 0);
      const rate = Number(item.unitPrice || 0);
      const lineAmt = qty * rate;
      const nameLines = doc.splitTextToSize(item.name || 'Box', 1.46);
      const sizeText = item.size ? String(item.size) : '';
      const rowH = nameLines.length * 0.095 + (sizeText ? 0.09 : 0) + 0.05;

      if (y + rowH > 4.28) {
        doc.addPage([3, 5], 'portrait');
        y = 0.22;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.6);
      doc.setTextColor(15, 23, 42);
      doc.text(nameLines, m, y);
      doc.text(String(qty), colQtyX, y, { align: 'right' });

      doc.setFont('helvetica', 'normal');
      doc.text(formatINR(rate, 0), colRateX, y, { align: 'right' });

      doc.setFont('helvetica', 'bold');
      doc.text(formatINR(lineAmt, 0), rightX, y, { align: 'right' });

      let subY = y + nameLines.length * 0.095;
      if (sizeText) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(5.8);
        doc.setTextColor(100, 116, 139);
        doc.text(sizeText.slice(0, 36), m, subY);
        subY += 0.085;
      }

      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.005);
      doc.line(m, subY, rightX, subY);
      y = subY + 0.1;
    }

    // Bottom Totals section (anchor near bottom if space permits)
    const totalsTopY = Math.max(y + 0.04, 4.32);
    if (totalsTopY > 4.45) {
      doc.addPage([3, 5], 'portrait');
    }
    let ty = totalsTopY > 4.45 ? 4.32 : totalsTopY;

    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.015);
    doc.line(m, ty, rightX, ty);
    ty += 0.12;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(30, 41, 59);
    doc.text(`Total Pcs: ${totalPieces.toLocaleString('en-IN')}`, m, ty);
    doc.text(`Subtotal: ${formatINR(subtotal, 0)}`, rightX, ty, { align: 'right' });
    ty += 0.11;

    doc.text('HSN: 4819', m, ty);
    doc.text(`GST (${gstRate}%): + ${formatINR(gstAmount, 0)}`, rightX, ty, { align: 'right' });
    ty += 0.06;

    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.008);
    doc.line(m, ty, rightX, ty);
    ty += 0.13;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text('GRAND TOTAL:', m, ty);
    doc.text(formatINR(grandTotal, 0), rightX, ty, { align: 'right' });
    ty += 0.08;

    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.005);
    doc.line(m, ty, rightX, ty);
    ty += 0.1;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      '100% Advance Confirmed • Kanpur Jurisdiction • Ph: +91 7007832410',
      1.5,
      ty,
      { align: 'center' }
    );

    doc.save(`Tax-Bill-${safeId}-3x5.pdf`);
    return;
  }

  // ==================== A4 FORMAT ====================
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const m = 14;
  const rightX = 210 - m;
  const maxW = rightX - m;
  let y = 16;

  // Header
  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, 'JPEG', m, y, 15, 15);
    } catch {
      // ignore logo draw issue
    }
  }
  const leftTextX = logoDataUrl ? m + 18 : m;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('PAPER TUBE BOXES', leftTextX, y + 4.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(146, 64, 14);
  doc.text('papertubeboxes.in', leftTextX, y + 9);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `${COMPANY_INFO.address.line1}, ${COMPANY_INFO.address.city}, ${COMPANY_INFO.address.state} - ${COMPANY_INFO.address.pincode}`,
    leftTextX,
    y + 13.5
  );
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(`Seller GSTIN: ${COMPANY_INFO.gstin}`, leftTextX, y + 17.8);

  // Right side TAX INVOICE badge & meta
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(rightX - 34, y, 34, 6.5, 1.5, 1.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text('TAX INVOICE', rightX - 17, y + 4.5, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(`Invoice: #${order.id}`, rightX, y + 11, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`Date: ${order.createdAt}`, rightX, y + 15.2, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(4, 120, 87);
  doc.text(`${order.paymentStatus} (${order.paymentMethod})`, rightX, y + 19.2, {
    align: 'right',
  });

  y += 23;
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.6);
  doc.line(m, y, rightX, y);
  y += 6;

  // Billed To Box
  const addrString = [order.address, order.city, order.state, order.pincode]
    .filter(Boolean)
    .join(', ');
  const addrLines = doc.splitTextToSize(addrString || '-', 96);
  const boxH = Math.max(24, 16 + addrLines.length * 4.2 + 5);

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(m, y, maxW, boxH, 2.5, 2.5, 'FD');

  let bx = y + 5.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('BILLED TO:', m + 4, bx);
  bx += 4.8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(order.customerName || 'Customer', m + 4, bx);
  bx += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text(`Phone: ${order.countryCode || '+91'} ${order.phone || '-'}`, m + 4, bx);
  bx += 4.2;
  doc.text(addrLines, m + 4, bx);
  bx += addrLines.length * 4.2;

  doc.setFont('helvetica', 'bold');
  doc.text(`GSTIN: ${order.gstin || 'Unregistered'}`, m + 4, bx);

  // Right column in Billed To Box
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text(`Status: ${order.orderStatus}`, rightX - 4, y + 7, { align: 'right' });
  doc.text(`Total Pieces: ${totalPieces.toLocaleString('en-IN')}`, rightX - 4, y + 12, {
    align: 'right',
  });
  if (order.biltyNumber || order.shippingPartner || order.transporterName) {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(146, 64, 14);
    doc.text(
      `${order.shippingPartner || order.transporterName || 'Courier'}${
        order.biltyNumber ? ` | LR: ${order.biltyNumber}` : ''
      }`,
      rightX - 4,
      y + 17,
      { align: 'right' }
    );
  }

  y += boxH + 7;

  // Table Header
  const drawTableHeader = (topY: number) => {
    doc.setFillColor(15, 23, 42);
    doc.rect(m, topY, maxW, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(255, 255, 255);
    doc.text('#', m + 3, topY + 5.3);
    doc.text('ITEM', m + 12, topY + 5.3);
    doc.text('QTY', m + 122, topY + 5.3, { align: 'right' });
    doc.text('RATE', m + 150, topY + 5.3, { align: 'right' });
    doc.text('TOTAL', rightX - 3, topY + 5.3, { align: 'right' });
  };

  drawTableHeader(y);
  y += 12;

  order.items.forEach((item, idx) => {
    const qty = Number(item.quantity || 0);
    const rate = Number(item.unitPrice || 0);
    const lineAmt = qty * rate;
    const itemTitleLines = doc.splitTextToSize(item.name || 'Packaging Box', 92);
    const rowH = Math.max(10, itemTitleLines.length * 4.2 + (item.size ? 4.5 : 1) + 3);

    if (y + rowH > 255) {
      doc.addPage('a4', 'portrait');
      y = 18;
      drawTableHeader(y);
      y += 12;
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(String(idx + 1), m + 3, y);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(itemTitleLines, m + 12, y);

    if (item.size) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text(String(item.size), m + 12, y + itemTitleLines.length * 4.2);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text(qty.toLocaleString('en-IN'), m + 122, y, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.text(formatINR(rate, 2), m + 150, y, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.text(formatINR(lineAmt, 0), rightX - 3, y, { align: 'right' });

    const lineY = y + rowH - 3.5;
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.25);
    doc.line(m, lineY, rightX, lineY);
    y += rowH;
  });

  y += 6;
  if (y + 34 > 280) {
    doc.addPage('a4', 'portrait');
    y = 20;
  }

  // Summary Box (Right aligned)
  const sumW = 72;
  const sumX = rightX - sumW;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(sumX, y, sumW, 26, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  doc.text('Subtotal:', sumX + 4, y + 6.5);
  doc.setFont('helvetica', 'bold');
  doc.text(formatINR(subtotal, 0), rightX - 4, y + 6.5, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.text(`GST (${gstRate}%):`, sumX + 4, y + 12.5);
  doc.setFont('helvetica', 'bold');
  doc.text(`+ ${formatINR(gstAmount, 0)}`, rightX - 4, y + 12.5, { align: 'right' });

  doc.setDrawColor(203, 213, 225);
  doc.line(sumX + 4, y + 15.5, rightX - 4, y + 15.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(146, 64, 14);
  doc.text('Grand Total:', sumX + 4, y + 22);
  doc.text(formatINR(grandTotal, 0), rightX - 4, y + 22, { align: 'right' });

  // Footer terms
  const footerY = Math.max(y + 36, 278);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    'HSN Code: 4819 • 100% Advance Payment Confirmed • Subject to Kanpur, UP Jurisdiction • Support: +91 7007832410',
    105,
    footerY,
    { align: 'center' }
  );

  doc.save(`Tax-Invoice-${safeId}-A4.pdf`);
}
