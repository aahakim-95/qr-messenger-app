import { QRCodeSVG } from "qrcode.react";

export default function QRPage() {
  const formUrl = "https://qr-messenger-app.vercel.app/form";

  return (
    <div style={{ padding: 40 }}>
      <h1>QR Code Generator</h1>

      <p>Scan to open signup form:</p>

      <QRCodeSVG value={formUrl} size={220} />

      <p style={{ marginTop: 20 }}>
        {formUrl}
      </p>
    </div>
  );
}
