// Usage : npm run qr -- https://votre-site.vercel.app
import QRCode from 'qrcode'
const url = process.argv[2]
if (!url) { console.error('Usage : npm run qr -- https://votre-site.vercel.app'); process.exit(1) }
await QRCode.toFile('qr-la-foret-noire.png', url, { width: 1024, margin: 3, errorCorrectionLevel: 'H', color: { dark: '#1f4f4b', light: '#ffffff' } })
await QRCode.toFile('qr-la-foret-noire.svg', url, { type: 'svg', margin: 3, errorCorrectionLevel: 'H', color: { dark: '#1f4f4b', light: '#ffffff' } })
console.log('✔ qr-la-foret-noire.png / .svg générés pour', url)
