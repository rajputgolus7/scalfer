import potrace from 'potrace'
import fs from 'node:fs'
potrace.trace(process.argv[2] ?? 'logo-trace.png', { threshold: 128, turdSize: 20, optTolerance: 0.6, alphaMax: 1.1, color: '#ffffff', background: 'transparent' }, (err, svg) => {
  if (err) throw err
  fs.writeFileSync('public/logo.svg', svg); console.log('svg bytes', svg.length)
})
