// Reads the finished PDF and writes what the viewer shows: a sharp picture of the page (page.png), and the
// page's own text lines and links with their positions (page.json). Run by scripts/cv.mjs; needs macOS.
import AppKit
import PDFKit

let args = CommandLine.arguments
let document = PDFDocument(url: URL(fileURLWithPath: args[1]))!
guard document.pageCount == 1, let page = document.page(at: 0) else { fatalError("The CV must be one page; it has \(document.pageCount).") }
let box = page.bounds(for: .mediaBox)
let round2 = { (v: CGFloat) in (Double(v) * 100).rounded() / 100 }

let width = 2480, height = Int((CGFloat(width) * box.height / box.width).rounded())
let context = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue)!
context.setFillColor(gray: 1, alpha: 1)
context.fill(CGRect(x: 0, y: 0, width: width, height: height))
context.scaleBy(x: CGFloat(width) / box.width, y: CGFloat(width) / box.width)
page.draw(with: .mediaBox, to: context)
try! NSBitmapImageRep(cgImage: context.makeImage()!).representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: args[2]))

let lines = page.selection(for: box)!.selectionsByLine().compactMap { line -> [String: Any]? in
  let text = (line.string ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
  if text.isEmpty { return nil }
  let r = line.bounds(for: page)
  return ["text": text, "x": round2(r.minX), "y": round2(box.height - r.maxY), "w": round2(r.width), "h": round2(r.height)]
}
let links = page.annotations.compactMap { a -> [String: Any]? in
  guard let url = a.url else { return nil }
  let r = a.bounds
  let label = (page.selection(for: r)?.string ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
  return ["href": url.absoluteString, "label": label, "x": round2(r.minX), "y": round2(box.height - r.maxY), "w": round2(r.width), "h": round2(r.height)]
}
let out: [String: Any] = ["width": round2(box.width), "height": round2(box.height), "lines": lines, "links": links]
try! JSONSerialization.data(withJSONObject: out, options: [.prettyPrinted, .sortedKeys, .withoutEscapingSlashes]).write(to: URL(fileURLWithPath: args[3]))
