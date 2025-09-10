// htmlpdf.js -- Converte HTML para PDF usando o Google Chrome/Chromium via Puppeteer
const fs = require('fs')
const puppeteer = require('puppeteer')
const process = require('process')

const convertHTMLToPDF = async (
  url,
  output,
  options = null,
  puppeteerArgs = null
) => {
  let browser
  if (puppeteerArgs) {
    browser = await puppeteer.launch(puppeteerArgs)
  } else {
    browser = await puppeteer.launch()
  }

  const page = await browser.newPage()
  await page.goto(url, { waitUntil: 'networkidle0' })
  const result = await page.pdf(options)
  await browser.close()
  return result
}

let input = process.argv[2]
if (!input.includes('://')) {
  input = 'file:///' + fs.realpathSync(input) // file:// urls devem ser absolutas
}
const output = process.argv[3]
const options = {
  format: 'A4',
  path: output,
  printBackground: true,
  margin: {
    top: '15px',
    right: '15px',
    bottom: '15px',
    left: '15px'
  }
}
convertHTMLToPDF(input, output, options).catch(error => console.log(error))
