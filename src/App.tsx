import { useMemo, useRef, useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import {
  DEFAULT_COMPANY,
  POSITIONS,
  SIGNER_NAMES,
  type Position,
  type SignerName,
} from './constants'
import './App.css'

function formatSignedDate(date: Date): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(date)
}

function buildQrPayload(
  documentName: string,
  signedAt: Date,
  signedBy: SignerName,
  position: Position,
): string {
  const doc = documentName.trim() || '(untitled)'
  return [
    `Document: ${doc}`,
    `Signed: ${formatSignedDate(signedAt)}`,
    `Company: ${DEFAULT_COMPANY}`,
    `Signed By: ${signedBy}`,
    `Position: ${position}`,
  ].join('\n')
}

function slugFilePart(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9._-]/g, '')
    .slice(0, 80) || 'document'
}

function App() {
  const [documentName, setDocumentName] = useState('')
  const [signedAt] = useState(() => new Date())
  const [signedBy, setSignedBy] = useState<SignerName>(SIGNER_NAMES[0])
  const [position, setPosition] = useState<Position>(POSITIONS[0])

  const qrRef = useRef<HTMLCanvasElement>(null)

  const payload = useMemo(
    () => buildQrPayload(documentName, signedAt, signedBy, position),
    [documentName, signedAt, signedBy, position],
  )

  const handleDownloadPng = () => {
    const canvas = qrRef.current
    if (!canvas) return
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      const base = slugFilePart(documentName)
      a.href = url
      a.download = `qr-signature-${base}.png`
      a.click()
      URL.revokeObjectURL(url)
    }, 'image/png')
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">QR Signature</h1>
        <p className="app__subtitle">
          Aplikasi Internal eSignature Trans Continent
        </p>
      </header>

      <div className="app__grid">
        <section className="panel" aria-labelledby="form-heading">
          <h2 id="form-heading" className="panel__title">
            Details
          </h2>
          <form className="form" onSubmit={(e) => e.preventDefault()}>
            <label className="field">
              <span className="field__label">Document name</span>
              <input
                className="field__input"
                type="text"
                value={documentName}
                onChange={(e) => setDocumentName(e.target.value)}
                placeholder="e.g. Service Agreement — Acme Corp"
                autoComplete="off"
              />
            </label>

            <div className="field field--readonly">
              <span className="field__label">Signed date</span>
              <output className="field__readonly">
                {formatSignedDate(signedAt)}
              </output>
              <span className="field__hint">Set when this page was opened</span>
            </div>

            <div className="field field--readonly">
              <span className="field__label">Company</span>
              <output className="field__readonly">{DEFAULT_COMPANY}</output>
            </div>

            <label className="field">
              <span className="field__label">Signed by</span>
              <select
                className="field__select"
                value={signedBy}
                onChange={(e) =>
                  setSignedBy(e.target.value as SignerName)
                }
              >
                {SIGNER_NAMES.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span className="field__label">Position</span>
              <select
                className="field__select"
                value={position}
                onChange={(e) =>
                  setPosition(e.target.value as Position)
                }
              >
                {POSITIONS.map((pos) => (
                  <option key={pos} value={pos}>
                    {pos}
                  </option>
                ))}
              </select>
            </label>
          </form>
        </section>

        <section className="panel panel--qr" aria-labelledby="qr-heading">
          <h2 id="qr-heading" className="panel__title">
            QR code
          </h2>
          <div className="qr-wrap">
            <QRCodeCanvas
              ref={qrRef}
              value={payload}
              size={280}
              level="M"
              includeMargin
              className="qr-canvas"
            />
          </div>
          <button type="button" className="btn" onClick={handleDownloadPng}>
            Download PNG
          </button>

          <details className="payload-details">
            <summary>Encoded text</summary>
            <pre className="payload-pre">{payload}</pre>
          </details>
        </section>
      </div>
    </div>
  )
}

export default App
