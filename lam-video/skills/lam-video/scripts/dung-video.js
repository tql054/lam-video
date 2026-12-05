// Dựng video dọc 1080x1920 từ file kịch bản JSON.
// Chạy: osascript -l JavaScript dung-video.js <kich-ban.json>
// Chỉ dùng thứ có sẵn trên mọi máy Mac (JXA + AppKit) và ffmpeg do cai-dat.sh tải về.
// Cấu trúc JSON: references/kich-ban.md

ObjC.import('AppKit')
ObjC.import('QuartzCore')
ObjC.import('Vision')

const W = 1080, H = 1920, FPS = 30
const FONT = 'AvenirNext-Bold' // Heavy thiếu chữ có dấu tiếng Việt
const HOME = ObjC.unwrap($.NSHomeDirectory())
const FFMPEG = HOME + '/Library/Application Support/LamVideo/ffmpeg'
const ANH = /\.(jpe?g|png|heic|heif|webp|tiff?|gif|bmp)$/i
const PHIM = /\.(mp4|mov|m4v|webm|mkv|avi)$/i

// ---------- Tiện ích ----------

function loi(msg) { throw new Error(msg) }

function chay(path, args) {
  const t = $.NSTask.alloc.init, p = $.NSPipe.pipe
  t.launchPath = path
  t.arguments = $(args.map(String))
  t.standardOutput = p
  t.standardError = p
  t.standardInput = $.NSFileHandle.fileHandleWithNullDevice
  t.launch
  const d = p.fileHandleForReading.readDataToEndOfFile
  t.waitUntilExit
  let s = $.NSString.alloc.initWithDataEncoding(d, $.NSUTF8StringEncoding)
  if (s.isNil()) s = $.NSString.alloc.initWithDataEncoding(d, $.NSISOLatin1StringEncoding)
  return { code: t.terminationStatus, out: ObjC.unwrap(s) || '' }
}

function ff(args, viec) {
  const r = chay(FFMPEG, ['-hide_banner', '-nostdin', '-y', ...args])
  if (r.code !== 0) loi(`${viec} không thành công:\n${r.out.split('\n').slice(-12).join('\n')}`)
  return r.out
}

const tonTai = p => $.NSFileManager.defaultManager.fileExistsAtPath(p)
const taoThuMuc = p => $.NSFileManager.defaultManager
  .createDirectoryAtPathWithIntermediateDirectoriesAttributesError(p, true, $(), null)
const docFile = p => ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError(p, $.NSUTF8StringEncoding, null))
const ghiFile = (p, s) => $(s).writeToFileAtomicallyEncodingError(p, true, $.NSUTF8StringEncoding, null)
const so = n => Number(n).toFixed(3)

/** Thông tin media đọc từ `ffmpeg -i`; kích thước đã tính cả góc xoay của điện thoại. */
function thongTin(file) {
  const o = chay(FFMPEG, ['-hide_banner', '-i', file]).out
  const d = o.match(/Duration: (\d+):(\d+):([\d.]+)/)
  const v = o.match(/Video:.*?(\d{2,5})x(\d{2,5})/)
  const xoay = o.match(/rotation of (-?[\d.]+)/)
  let w = v ? +v[1] : 0, h = v ? +v[2] : 0
  if (xoay && Math.abs(Math.round(+xoay[1])) % 180 === 90) [w, h] = [h, w]
  return {
    dur: d ? +d[1] * 3600 + +d[2] * 60 + +d[3] : 0, w, h,
    tieng: /Stream.*Audio:/.test(o),
    hdr: /arib-std-b67|smpte2084/.test(o),
  }
}

// ---------- Vẽ chữ và ảnh ----------

const mau = (hex, a = 1) => {
  const n = parseInt(hex.slice(1), 16)
  return $.NSColor.colorWithSRGBRedGreenBlueAlpha((n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255, a)
}

/** `phong` phóng to cả hình vẽ mà chữ vẫn nét; `ve` luôn làm việc với kích thước gốc. */
function veAnh(rong, cao, file, ve, phong = 1) {
  rong = Math.ceil(rong); cao = Math.ceil(cao)
  const w = Math.round(rong * phong), h = Math.round(cao * phong)
  const rep = $.NSBitmapImageRep.alloc.initWithBitmapDataPlanesPixelsWidePixelsHighBitsPerSampleSamplesPerPixelHasAlphaIsPlanarColorSpaceNameBytesPerRowBitsPerPixel(
    null, w, h, 8, 4, true, false, $.NSDeviceRGBColorSpace, 0, 0)
  const ctx = $.NSGraphicsContext.graphicsContextWithBitmapImageRep(rep)
  $.NSGraphicsContext.saveGraphicsState
  $.NSGraphicsContext.setCurrentContext(ctx)
  ctx.imageInterpolation = $.NSImageInterpolationHigh
  const t = $.NSAffineTransform.transform
  t.scaleXByYBy(w / rong, h / cao); t.concat
  ve(rong, cao)
  ctx.flushGraphics
  $.NSGraphicsContext.restoreGraphicsState
  rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $({})).writeToFileAtomically(file, true)
  return { file, w, h }
}

function hop(x, y, w, h, r, c) {
  c.setFill
  $.NSBezierPath.bezierPathWithRoundedRectXRadiusYRadius($.NSMakeRect(x, y, w, h), r, r).fill
}

function chu(s, size, c, vien, mauVien) {
  const f = $.NSFont.fontWithNameSize(FONT, size)
  const d = { NSFont: f, NSColor: c }
  // strokeWidth tính theo % cỡ chữ, dương = chỉ vẽ viền.
  if (vien) { d.NSStrokeWidth = vien / size * 100; d.NSStrokeColor = mauVien }
  const t = $(s), o = $(d)
  return { size: t.sizeWithAttributes(o), drawAtPoint: pt => t.drawAtPointWithAttributes(pt, o) }
}

function ngatDong(text, size, max) {
  const rong = s => chu(s, size, $.NSColor.whiteColor).size.width
  const ra = []
  for (const doan of String(text).split('\n')) {
    let dong = ''
    for (const tu of doan.trim().split(/\s+/)) {
      const thu = dong ? dong + ' ' + tu : tu
      if (dong && rong(thu) > max) { ra.push(dong); dong = tu } else dong = thu
    }
    ra.push(dong)
  }
  return ra.map(s => ({ s, w: rong(s) }))
}

// size: cỡ chữ · max: bề rộng tối đa một dòng · cao: chiều cao một dòng
const KIEU = {
  'tieu-de': { size: 68, max: 820, cao: 98 },
  'nhan': { size: 50, max: 760, cao: 70 },
  'gia': { size: 118, max: 900, cao: 142 },
  'khuyen-mai': { size: 66, max: 800, cao: 96 },
  'phu-de': { size: 56, max: 920, cao: 74 },
  'danh-sach': { size: 48, max: 840, cao: 70 },
}

function veChu(text, kieu, file, co = 1) {
  const k = KIEU[kieu] || loi(`Không có kiểu chữ "${kieu}". Dùng: ${Object.keys(KIEU).join(', ')}`)
  const dong = ngatDong(text, k.size, k.max), n = dong.length
  const rong = Math.max(...dong.map(d => d.w))
  const ve = (w, h, f, v) => veAnh(w, h, f, v, Math.min(co, 1000 / w))
  const day = (k.cao - chu('Ấg', k.size, $.NSColor.blackColor).size.height) / 2
  // Gốc toạ độ AppKit ở dưới, nên dòng đầu tiên có y lớn nhất.
  const yDong = (i, le) => le + (n - 1 - i) * k.cao

  if (kieu === 'tieu-de') return ve(rong + 76, n * (k.cao + 6) + 20, file, (w, h) => {
    hop(0, 0, 18, h, 0, mau('#E02D1B'))
    hop(0, h - 14, 90, 14, 0, mau('#E02D1B'))
    hop(0, 0, 90, 14, 0, mau('#E02D1B'))
    dong.forEach((d, i) => {
      const y = 10 + (n - 1 - i) * (k.cao + 6)
      hop(18, y, d.w + 52, k.cao, 6, mau('#FFFFFF'))
      chu(d.s, k.size, mau('#111111')).drawAtPoint($.NSMakePoint(44, y + day))
    })
  })

  if (kieu === 'nhan') return ve(rong + 140, n * k.cao + 28, file, (w, h) => {
    hop(0, 0, w, h, Math.min(h / 2, 50), mau('#FFFFFF'))
    const r = 60, cy = h / 2
    hop(20, cy - r / 2, r, r, r / 2, mau('#22A652'))
    const p = $.NSBezierPath.bezierPath
    p.moveToPoint($.NSMakePoint(36, cy)); p.lineToPoint($.NSMakePoint(46, cy - 11)); p.lineToPoint($.NSMakePoint(65, cy + 12))
    p.lineWidth = 8; p.lineCapStyle = 1; p.lineJoinStyle = 1
    mau('#FFFFFF').setStroke; p.stroke
    dong.forEach((d, i) => chu(d.s, k.size, mau('#111111')).drawAtPoint($.NSMakePoint(98, yDong(i, 14) + day)))
  })

  if (kieu === 'khuyen-mai') return ve(rong + 68, n * k.cao + 20, file, (w, h) => {
    hop(0, 0, w, h, 8, mau('#E02D1B'))
    dong.forEach((d, i) => chu(d.s, k.size, mau('#FFFFFF')).drawAtPoint($.NSMakePoint((w - d.w) / 2, yDong(i, 10) + day)))
  })

  if (kieu === 'danh-sach') return ve(rong + 90, n * k.cao + 60, file, (w, h) => {
    hop(0, 0, w, h, 28, mau('#000000', 0.62))
    dong.forEach((d, i) => chu(d.s, k.size, i ? mau('#FFFFFF') : mau('#FFE23D')).drawAtPoint($.NSMakePoint(45, yDong(i, 30) + day)))
  })

  // Chữ có viền: vẽ viền dày trước, rồi đè chữ đặc lên để nét chữ không bị ăn mòn.
  const gia = kieu === 'gia', le = gia ? 24 : 14
  return ve(rong + le * 2, n * k.cao + le * 2, file, w => {
    dong.forEach((d, i) => {
      const pt = $.NSMakePoint((w - d.w) / 2, yDong(i, le) + day)
      const trong = gia ? mau('#E02D1B') : mau('#FFFFFF'), ngoai = gia ? mau('#FFFFFF') : mau('#000000')
      chu(d.s, k.size, ngoai, gia ? 30 : 16, ngoai).drawAtPoint(pt)
      chu(d.s, k.size, trong).drawAtPoint(pt)
    })
  })
}

/** Đọc mọi loại ảnh (kể cả HEIC của iPhone), xoay đúng chiều, thu về tối đa `max` px. */
function chuanAnh(src, file, max = 2600) {
  const im = $.NSImage.alloc.initWithContentsOfFile(src)
  if (im.isNil() || !im.isValid) loi(`Không mở được ảnh: ${src}`)
  const rep = im.representations.objectAtIndex(0)
  const s = im.size, ngang = Math.max(Number(rep.pixelsWide), Number(rep.pixelsHigh))
  const tl = Math.min(max, ngang || max) / Math.max(s.width, s.height)
  return veAnh(s.width * tl, s.height * tl, file, (w, h) =>
    im.drawInRectFromRectOperationFraction($.NSMakeRect(0, 0, w, h), $.NSZeroRect, $.NSCompositingOperationCopy, 1))
}

/** Tách sản phẩm khỏi nền. Trả `null` khi máy dưới macOS 14 hoặc không nhận ra vật thể. */
function tachNen(src, file) {
  try {
    const url = $.NSURL.fileURLWithPath(src)
    const req = $.VNGenerateForegroundInstanceMaskRequest.alloc.init
    const h = $.VNImageRequestHandler.alloc.initWithURLOptions(url, $({}))
    if (!h.performRequestsError($([req]), null) || !Number(req.results.count)) return null
    const ob = req.results.objectAtIndex(0)
    const buf = ob.generateMaskedImageOfInstancesFromRequestHandlerCroppedToInstancesExtentError(ob.allInstances, h, true, null)
    const rep = $.NSBitmapImageRep.alloc.initWithCIImage($.CIImage.imageWithCVPixelBuffer(buf))
    if (rep.isNil()) return null
    rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $({})).writeToFileAtomically(file, true)
    return tonTai(file) ? file : null
  } catch (e) { return null }
}

/** Hàng ảnh sản phẩm nằm trên đầu người nói. */
function veSanPham(files, tam, ten, cat) {
  const sach = files.map((f, i) => chuanAnh(f, `${tam}/${ten}-${i}.png`, 900).file)
  const tach = cat === false ? [] : sach.map((f, i) => tachNen(f, `${tam}/${ten}-${i}-cat.png`))
  // Một ảnh không tách được thì cả hàng giữ nền, trộn hai kiểu trông lộn xộn.
  const duoc = tach.length > 0 && tach.every(Boolean)
  const ims = (duoc ? tach : sach).map(f => {
    const im = $.NSImage.alloc.initWithContentsOfFile(f)
    return { im, tl: im.size.width / im.size.height, cat: duoc }
  })
  const cach = 30
  let cao = 380
  const tong = ims.reduce((a, b) => a + b.tl, 0)
  const cho = 900 - cach * (ims.length - 1) - 40
  if (tong * cao > cho) cao = cho / tong
  return veAnh(tong * cao + cach * (ims.length - 1) + 40, cao + 40, `${tam}/${ten}.png`, () => {
    let x = 20
    for (const { im, tl, cat } of ims) {
      const w = tl * cao, o = $.NSMakeRect(x, 20, w, cao)
      $.NSGraphicsContext.saveGraphicsState
      if (cat) {
        const b = $.NSShadow.alloc.init
        b.shadowBlurRadius = 16; b.shadowColor = mau('#000000', 0.55); b.set
      } else {
        hop(x - 10, 10, w + 20, cao + 20, 26, mau('#FFFFFF'))
        $.NSBezierPath.bezierPathWithRoundedRectXRadiusYRadius(o, 18, 18).addClip
      }
      im.drawInRectFromRectOperationFraction(o, $.NSZeroRect, $.NSCompositingOperationSourceOver, 1)
      $.NSGraphicsContext.restoreGraphicsState
      x += w + cach
    }
  })
}

// ---------- Phụ đề ----------

/** Chia lời nói thành cụm tối đa 6 tiếng, ngắt ở dấu câu, các cụm trong câu dài gần bằng nhau. */
function chiaCum(loi) {
  const cau = [[]]
  for (const tu of loi.trim().split(/\s+/)) {
    cau[cau.length - 1].push(tu)
    if (/[.,!?;:…]$/.test(tu)) cau.push([])
  }
  const ra = []
  for (const c of cau.filter(c => c.length)) {
    const n = Math.ceil(c.length / 6)
    for (let i = 0; i < n; i++) ra.push(c.slice(Math.round(i * c.length / n), Math.round((i + 1) * c.length / n)))
  }
  return ra.map(c => ({
    text: c.join(' ').replace(/[.,;:]$/, ''),
    // Tiếng Việt mỗi tiếng dài gần bằng nhau; con số đọc dài hơn nên tính theo chữ số.
    nang: c.reduce((a, t) => a + Math.max(1, (t.match(/\d/g) || []).length * 1.3), 0),
  }))
}

/** Các khoảng có tiếng nói, để phụ đề không chạy trong lúc im lặng. */
function khoangNoi(file, tu, dur) {
  const o = chay(FFMPEG, ['-hide_banner', '-nostdin', '-ss', so(tu), '-t', so(dur), '-i', file,
    '-vn', '-af', 'highpass=f=120,silencedetect=noise=-32dB:d=0.3', '-f', 'null', '-']).out
  const ra = []
  let t = 0
  for (const m of o.matchAll(/silence_(start|end): (-?[\d.]+)/g)) {
    if (m[1] === 'start') { if (+m[2] - t > 0.1) ra.push([t, +m[2]]); t = dur } else t = +m[2]
  }
  if (dur - t > 0.1) ra.push([t, dur])
  return ra.length ? ra : [[0, dur]]
}

function khopPhuDe(loi, khoang) {
  const cum = chiaCum(loi), tong = cum.reduce((a, c) => a + c.nang, 0)
  const noi = khoang.reduce((a, [b, c]) => a + c - b, 0)
  const doi = (x, dau) => { // vị trí trong phần có tiếng → thời điểm thật
    for (const [b, c] of khoang) {
      if (x < c - b || (!dau && x <= c - b + 1e-6)) return b + x
      x -= c - b
    }
    return khoang[khoang.length - 1][1]
  }
  let x = 0
  return cum.map(c => {
    const at = doi(x / tong * noi, true); x += c.nang
    return { text: c.text, at, until: doi(x / tong * noi, false) }
  })
}

// ---------- Dựng từng cảnh ----------

const PHU = `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}`

/** Đưa hình bất kỳ về khung dọc: hình ngang giữ nguyên, lấp hai đầu bằng chính nó làm mờ. */
function vaoKhung(vao, ra, w, h, fit) {
  if (fit === 'day' || (fit !== 'vua' && w / h < 0.8)) return `${vao}${PHU},setsar=1${ra}`
  const id = ra.replace(/\W/g, '')
  return `${vao}split[${id}a][${id}b];[${id}a]scale=270:480:force_original_aspect_ratio=increase,crop=270:480,` +
    `gblur=sigma=12,eq=brightness=-0.12,scale=${W}:${H}[${id}n];` +
    `[${id}b]scale=${W}:${H}:force_original_aspect_ratio=decrease[${id}t];` +
    `[${id}n][${id}t]overlay=(W-w)/2:(H-h)/2,setsar=1${ra}`
}

// iPhone quay HDR mặc định; không đổi về SDR thì lên TikTok màu bị bạc.
const SDR = 'zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:param=0.6:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,'

function dungCanh(c, i, goc, tam) {
  const ten = `c${i + 1}`
  const tim = f => {
    const p = f.startsWith('/') ? f : `${goc}/${f}`
    return tonTai(p) ? p : loi(`Cảnh ${i + 1}: không thấy file "${f}"`)
  }
  const nguon = c.source ? tim(c.source) : null
  const laPhim = nguon && PHIM.test(nguon)
  if (nguon && !laPhim && !ANH.test(nguon)) loi(`Cảnh ${i + 1}: không hỗ trợ loại file "${c.source}"`)
  const tt = laPhim ? thongTin(nguon) : null
  const start = c.start || 0
  if (tt && start >= tt.dur) loi(`Cảnh ${i + 1}: clip chỉ dài ${so(tt.dur)}s, không cắt từ giây ${start} được`)

  let giong = null
  if (c.voice === 'linh') {
    if (!c.say) loi(`Cảnh ${i + 1}: cần "say" để đọc bằng giọng Linh`)
    ghiFile(`${tam}/${ten}.txt`, c.say)
    giong = `${tam}/${ten}.aiff`
    const r = chay('/usr/bin/say', ['-v', 'Linh', '-o', giong, '-f', `${tam}/${ten}.txt`])
    if (r.code !== 0 || !tonTai(giong)) loi('Máy chưa có giọng đọc tiếng Việt "Linh"')
  } else if (c.voice) giong = tim(c.voice)
  const dGiong = giong ? thongTin(giong).dur : 0

  // Làm tròn theo khung hình để hình và tiếng không lệch dần sau nhiều cảnh.
  let dur = c.duration || (giong ? dGiong + 0.35 : tt ? tt.dur - start : 4)
  if (giong && dur < dGiong) dur = dGiong + 0.2
  dur = Math.round(dur * FPS) / FPS

  const vao = [], loc = []
  const them = (...a) => { vao.push(...a); return vao.filter(x => x === '-i').length - 1 }

  if (laPhim) {
    const n = them('-ss', so(start), '-t', so(dur), '-i', nguon)
    loc.push(vaoKhung(`[${n}:v]fps=${FPS},${tt.hdr ? `scale='min(1920,iw)':-2,${SDR}` : ''}`, '[khung]', tt.w, tt.h, c.fit))
    loc.push(`[khung]tpad=stop_mode=clone:stop_duration=${so(dur)},trim=duration=${so(dur)},setpts=PTS-STARTPTS,format=yuv420p[v0]`)
  } else {
    const nen = nguon ? chuanAnh(nguon, `${tam}/${ten}-nen.png`) : veAnh(W, H, `${tam}/${ten}-nen.png`, () => {
      const [a, b] = c.colors || ['#1B2A6B', '#4C7BD9']
      $.NSGradient.alloc.initWithStartingColorEndingColor(mau(a), mau(b)).drawInRectAngle($.NSMakeRect(0, 0, W, H), 70)
    })
    const n = them('-i', nen.file), khung = Math.round(dur * FPS)
    loc.push(vaoKhung(`[${n}:v]`, '[khung]', nen.w, nen.h, c.fit))
    // Phóng gấp đôi trước khi zoom, nếu không ảnh sẽ rung từng pixel.
    loc.push(`[khung]scale=${W * 2}:${H * 2},zoompan=z='1+0.07*on/${khung}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=${khung}:s=${W}x${H}:fps=${FPS},format=yuv420p[v0]`)
  }

  // Thứ tự xếp lớp: hình chèn toàn khung → sản phẩm → chữ → phụ đề.
  let v = 'v0', k = 0
  const lop = (n, x, y, at, until) => {
    loc.push(`[${v}][${n}]overlay=x='${x}':y='${y}':eof_action=repeat:enable='between(t,${so(at)},${so(until - 0.001)})'[l${++k}]`)
    v = `l${k}`
  }

  for (const [j, s] of (c.inserts || []).entries()) {
    const f = tim(s.file), at = s.at || 0, until = Math.min(s.until || dur, dur)
    if (PHIM.test(f)) {
      const t = thongTin(f), n = them('-ss', so(s.start || 0), '-t', so(until - at), '-i', f)
      loc.push(vaoKhung(`[${n}:v]fps=${FPS},${t.hdr ? `scale='min(1920,iw)':-2,${SDR}` : ''}`, `[ch${j}]`, t.w, t.h, s.fit))
      loc.push(`[ch${j}]setpts=PTS-STARTPTS+${so(at)}/TB[chen${j}]`)
    } else {
      const a = chuanAnh(f, `${tam}/${ten}-chen${j}.png`), n = them('-i', a.file)
      loc.push(vaoKhung(`[${n}:v]`, `[chen${j}]`, a.w, a.h, s.fit))
    }
    lop(`chen${j}`, 0, 0, at, until)
  }

  // Các lớp cùng vị trí và cùng lúc được xếp chồng theo chiều dọc, không đè lên nhau.
  const daDat = []
  const dat = (o, vt, at, until) => {
    const trung = daDat.filter(d => d.vt === vt && d.at < until && at < d.until)
    const y = vt === 'duoi'
      ? Math.min(1270, ...trung.map(d => d.y - 24)) - o.h
      : Math.max(vt === 'giua' ? 780 : 210, ...trung.map(d => d.y + d.h + 24))
    daDat.push({ vt, at, until, y, h: o.h })
    return Math.round(y)
  }
  const bat = (o, vt, at, until, trai) => {
    const n = them('-i', o.file), y = dat(o, vt, at, until), x = Math.round((W - o.w) / 2)
    const lech = `pow(max(0,1-(t-${so(at)})/0.2),2)`
    if (trai) lop(`${n}:v`, `${x}-500*${lech}`, y, at, until)
    else lop(`${n}:v`, x, `${y}+70*${lech}`, at, until)
  }

  for (const [j, p] of (c.products || []).entries()) {
    const at = p.at || 0, until = Math.min(p.until || dur, dur)
    bat(veSanPham(p.files.map(tim), tam, `${ten}-sp${j}`, p.cutout), p.pos || 'tren', at, until)
  }
  for (const [j, t] of (c.texts || []).entries()) {
    const at = t.at || 0, until = Math.min(t.until || dur, dur), kieu = t.style || 'tieu-de'
    const o = veChu(t.text, kieu, `${tam}/${ten}-chu${j}.png`, t.scale)
    bat(o, t.pos || (kieu === 'gia' || kieu === 'khuyen-mai' ? 'duoi' : 'tren'), at, until, kieu === 'tieu-de')
  }

  const coTieng = laPhim && tt.tieng && !c.mute && !giong
  if (c.say && c.subtitles !== false) {
    const khoang = giong ? khoangNoi(giong, 0, dGiong) : coTieng ? khoangNoi(nguon, start, Math.min(dur, tt.dur - start)) : [[0, dur]]
    khopPhuDe(c.say, khoang).forEach((p, j) => {
      const o = veChu(p.text, 'phu-de', `${tam}/${ten}-pd${j}.png`)
      lop(`${them('-i', o.file)}:v`, Math.round((W - o.w) / 2), 1370 - Math.round(o.h / 2), p.at, p.until)
    })
  }

  const CHUAN = 'aresample=48000,aformat=sample_fmts=s16:channel_layouts=stereo'
  if (giong) {
    const n = them('-i', giong)
    loc.push(`[${n}:a]${CHUAN},apad,atrim=duration=${so(dur)}[a]`)
  } else if (coTieng) loc.push(`[0:a]${CHUAN},apad,atrim=duration=${so(dur)}[a]`)
  else loc.push(`anullsrc=r=48000:cl=stereo,atrim=duration=${so(dur)},${CHUAN}[a]`)

  const ra = `${tam}/${ten}.mov`
  ff([...vao, '-filter_complex', loc.join(';'), '-map', `[${v}]`, '-map', '[a]', '-t', so(dur), '-r', FPS,
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-video_track_timescale', '30000',
    '-c:a', 'pcm_s16le', ra], `Dựng cảnh ${i + 1}`)
  return { file: ra, dur, tieng: !!(giong || coTieng) }
}

// ---------- Chạy ----------

function dung(file) {
  if (!file) loi('Thiếu đường dẫn file kịch bản')
  if (!tonTai(FFMPEG)) loi('Chưa cài ffmpeg. Chạy cai-dat.sh trước.')
  const day = ObjC.unwrap($(file).stringByStandardizingPath)
  const kb = day.startsWith('/') ? day : ObjC.unwrap($.NSFileManager.defaultManager.currentDirectoryPath) + '/' + day
  if (!tonTai(kb)) loi(`Không thấy file kịch bản: ${kb}`)
  const goc = kb.replace(/\/[^/]*$/, '')
  const d = JSON.parse(docFile(kb))
  if (!d.scenes || !d.scenes.length) loi('Kịch bản chưa có cảnh nào')

  const tam = ObjC.unwrap($.NSTemporaryDirectory()) + 'lam-video-' + ObjC.unwrap($.NSUUID.UUID.UUIDString)
  taoThuMuc(tam)
  try {
    const canh = d.scenes.map((c, i) => dungCanh(c, i, goc, tam))
    const tong = canh.reduce((a, c) => a + c.dur, 0), coGiong = canh.some(c => c.tieng)
    ghiFile(`${tam}/ds.txt`, canh.map(c => `file '${c.file}'`).join('\n'))

    const ra = `${goc}/${d.output || 'video.mp4'}`
    const vao = ['-f', 'concat', '-safe', '0', '-i', `${tam}/ds.txt`]
    let am = coGiong ? '[0:a]loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[g]' : '[0:a]anull[g]'
    if (d.music && d.music.file) {
      const m = d.music.file.startsWith('/') ? d.music.file : `${goc}/${d.music.file}`
      if (!tonTai(m)) loi(`Không thấy file nhạc "${d.music.file}"`)
      vao.push('-stream_loop', '-1', '-i', m)
      // Đưa mọi bài nhạc về cùng độ to trước, để mức mặc định không phụ thuộc bản thu.
      const muc = d.music.volume === undefined ? (coGiong ? 0.12 : 0.9) : d.music.volume
      am += `;[1:a]loudnorm=I=-15:TP=-1.5,aresample=48000,aformat=channel_layouts=stereo,volume=${muc},` +
        `atrim=duration=${so(tong)},afade=t=out:st=${so(Math.max(0, tong - 1.2))}:d=1.2[n];` +
        '[g][n]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]'
    } else am += ';[g]anull[a]'
    ff([...vao, '-filter_complex', am, '-map', '0:v', '-map', '[a]', '-c:v', 'copy',
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', so(tong), '-movflags', '+faststart', ra], 'Ghép video')

    const xem = `${goc}/xem-nhanh.jpg`
    ff(['-i', ra, '-vf', `fps=${so(15 / tong)},scale=270:-2,tile=5x3:padding=6`, '-frames:v', '1', '-update', '1', '-q:v', '3', xem], 'Tạo ảnh xem nhanh')
    return [`OK: ${ra}`, `Dài: ${tong.toFixed(1)} giây, ${canh.length} cảnh (${canh.map(c => c.dur.toFixed(1)).join(' + ')})`, `Ảnh xem nhanh: ${xem}`].join('\n')
  } finally {
    $.NSFileManager.defaultManager.removeItemAtPathError(tam, null)
  }
}

function run(argv) {
  try { return dung(argv[0]) } catch (e) { return 'LỖI: ' + e.message }
}
