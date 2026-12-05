// Dựng short quảng cáo từ một trang HTML chuyển động.
// Chạy: osascript -l JavaScript dung-short.js <short.html>
// WebKit có sẵn trên mọi máy Mac chụp từng khung; ffmpeg (do lam-video/scripts/cai-dat.sh tải) ghép thành MP4.
// Cách viết trang: references/thanh-phan.md

ObjC.import('WebKit')
ObjC.import('AppKit')

const FPS = 30
const DOAN = 120, SONG_SONG = 3
const HOME = ObjC.unwrap($.NSHomeDirectory())
const FFMPEG = HOME + '/Library/Application Support/LamVideo/ffmpeg'
const fm = $.NSFileManager.defaultManager

function loi(msg) { throw new Error(msg) }
const tonTai = p => fm.fileExistsAtPath(p)
const docFile = p => ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError(p, $.NSUTF8StringEncoding, null))
const ghiFile = (p, s) => $(s).writeToFileAtomicallyEncodingError(p, true, $.NSUTF8StringEncoding, null)
const so = n => Number(n).toFixed(3)

/** Chạy vòng lặp sự kiện tới khi `dk()` đúng: WebKit chỉ làm việc khi run loop chạy. */
function cho(dk, giay, viec) {
  const het = Date.now() + giay * 1000
  while (!dk()) {
    if (Date.now() > het) loi(`Quá lâu khi ${viec}`)
    $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(0.004))
  }
}

function chayJS(wv, ma) {
  let xong = false, kq = null, sai = null
  // WebKit có lúc báo "unsupported type" khi lệnh trả undefined: luôn trả null thay vào.
  wv.evaluateJavaScriptCompletionHandler(`(() => { const r = (${ma}); return r === undefined ? null : r })()`, (r, e) => {
    if (e && !e.isNil()) sai = ObjC.unwrap(e.localizedDescription)
    else kq = r && !r.isNil() ? ObjC.unwrap(r) : null
    xong = true
  })
  cho(() => xong, 20, 'chạy trang')
  if (sai) loi(`Trang có lỗi: ${sai}`)
  return kq
}

function thuMucScript() {
  const args = ObjC.deepUnwrap($.NSProcessInfo.processInfo.arguments)
  const p = args.find(a => /dung-short\.js$/.test(a)) || loi('Không tìm thấy đường dẫn của dung-short.js')
  return ObjC.unwrap($(p).stringByStandardizingPath).replace(/\/[^/]*\/[^/]*$/, '')
}

function moTrang(tam, goc) {
  $.NSApplication.sharedApplication
  // Màn hình Retina vẽ 2 điểm ảnh cho mỗi điểm: thu nhỏ khung xem để ảnh chụp ra đúng 1080x1920.
  const sc = Number($.NSScreen.mainScreen.backingScaleFactor) || 1
  const wv = $.WKWebView.alloc.initWithFrameConfiguration($.NSMakeRect(0, 0, 1080 / sc, 1920 / sc), $.WKWebViewConfiguration.alloc.init)
  wv.pageZoom = 1 / sc
  wv.loadFileURLAllowingReadAccessToURL($.NSURL.fileURLWithPath(tam), $.NSURL.fileURLWithPath(goc))
  cho(() => !wv.isLoading, 30, 'mở trang')
  cho(() => chayJS(wv, 'typeof __sanSang === "function" && __sanSang()') === true, 30, 'tải chữ và ảnh')
  return wv
}

/** Tiến trình con: chụp khung [tu, den) vào thư mục `ra`. */
function chupDoan(tam, goc, tu, den, ra) {
  const wv = moTrang(tam, goc)
  for (let k = tu; k < den; k++) {
    chayJS(wv, `__dat(${so(k / FPS)})`)
    let xong = null
    // Ghi PNG ngay trong callback: callback chạy trong vòng lặp sự kiện nên ảnh tạm được xả sau mỗi khung.
    wv.takeSnapshotWithConfigurationCompletionHandler($.WKSnapshotConfiguration.alloc.init, im => {
      if (!im || im.isNil()) { xong = false; return }
      xong = $.NSBitmapImageRep.imageRepWithData(im.TIFFRepresentation)
        .representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $({}))
        .writeToFileAtomically(`${ra}/${String(k).padStart(5, '0')}.png`, true)
    })
    cho(() => xong !== null, 20, `chụp khung ${k}`)
    if (!xong) loi(`Không chụp được khung ${k}`)
  }
  return 'OK'
}

function dung(file) {
  if (!file) loi('Thiếu đường dẫn file short.html')
  if (!tonTai(FFMPEG)) loi('Chưa cài ffmpeg. Chạy lam-video/scripts/cai-dat.sh trước.')
  let duong = ObjC.unwrap($(file).stringByStandardizingPath)
  if (!duong.startsWith('/')) duong = ObjC.unwrap(fm.currentDirectoryPath) + '/' + duong
  if (!tonTai(duong)) loi(`Không thấy file: ${duong}`)
  const goc = duong.replace(/\/[^/]*$/, '')
  const skill = thuMucScript()
  const css = docFile(`${skill}/assets/short.css`), chay = docFile(`${skill}/assets/short-runtime.js`)

  // Ghép bộ thành phần vào trang; file tạm nằm cạnh trang để ảnh đường dẫn tương đối vẫn tìm thấy.
  let html = docFile(duong)
  const dau = `<meta charset="utf-8"><style>${css}</style>`, cuoi = `<script>${chay}</script>`
  html = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, dau + '</head>') : dau + html
  html = /<\/body>/i.test(html) ? html.replace(/<\/body>(?![\s\S]*<\/body>)/i, cuoi + '</body>') : html + cuoi
  const tam = `${goc}/.dung-short-${ObjC.unwrap($.NSUUID.UUID.UUIDString)}.html`
  ghiFile(tam, html)

  const khungTam = `${ObjC.unwrap($.NSTemporaryDirectory())}lam-short-${ObjC.unwrap($.NSUUID.UUID.UUIDString)}`
  fm.createDirectoryAtPathWithIntermediateDirectoriesAttributesError(khungTam, true, $.NSDictionary.dictionary, null)
  try {
    const wv = moTrang(tam, goc)
    const tt = JSON.parse(chayJS(wv, '__thongTin()'))
    if (tt.thieu.length) loi(`Không mở được ảnh: ${tt.thieu.join(', ')}`)
    if (tt.loi.length) loi(tt.loi.join('; '))
    const dur = tt.thoiLuong, n = Math.round(dur * FPS)
    if (!(dur > 0 && dur <= 180)) loi(`Thời lượng ${dur} giây không hợp lệ`)

    const ra = `${goc}/${tt.ra || duong.replace(/^.*\//, '').replace(/\.html?$/i, '') + '.mp4'}`
    let nhac = null
    if (tt.nhac) {
      nhac = tt.nhac.startsWith('/') ? tt.nhac : `${goc}/${tt.nhac}`
      if (!tonTai(nhac)) loi(`Không thấy file nhạc "${tt.nhac}"`)
    }

    // JXA không xả bộ nhớ tạm của ảnh chụp (~2,5 MB mỗi khung còn đọng lại, 600 khung là hơn 1,5 GB, WebKit bắt
    // đầu trả lỗi giả). Mỗi đoạn chụp trong một tiến trình riêng rồi thoát, chạy song song vài đoạn cho nhanh.
    const doan = []
    for (let k = 0; k < n; k += DOAN) doan.push([k, Math.min(n, k + DOAN)])
    const dangChay = [], script = `${skill}/scripts/dung-short.js`
    while (doan.length || dangChay.length) {
      while (doan.length && dangChay.length < SONG_SONG) {
        const [a, b] = doan.shift(), t = $.NSTask.alloc.init, p = $.NSPipe.pipe
        t.launchPath = '/usr/bin/osascript'
        t.arguments = $(['-l', 'JavaScript', script, '--doan', tam, goc, String(a), String(b), khungTam])
        t.standardOutput = p; t.standardError = p
        t.launch
        dangChay.push({ t, p, a })
      }
      cho(() => dangChay.some(c => !c.t.isRunning), 600, 'chụp khung hình')
      for (const c of dangChay.filter(c => !c.t.isRunning)) {
        const o = ObjC.unwrap($.NSString.alloc.initWithDataEncoding(c.p.fileHandleForReading.readDataToEndOfFile, $.NSUTF8StringEncoding)) || ''
        if (c.t.terminationStatus !== 0 || !/^OK/m.test(o)) {
          dangChay.forEach(x => x.t.isRunning && x.t.terminate)
          loi(`Chụp từ khung ${c.a} không được: ${o.trim().split('\n').pop()}`)
        }
        dangChay.splice(dangChay.indexOf(c), 1)
      }
    }

    const vao = ['-framerate', FPS, '-i', `${khungTam}/%05d.png`]
    let am
    if (nhac) {
      vao.push('-stream_loop', '-1', '-i', nhac)
      am = `[1:a]loudnorm=I=-15:TP=-1.5,aresample=48000,aformat=channel_layouts=stereo,volume=0.9,atrim=duration=${so(dur)},` +
        `afade=t=in:d=0.4,afade=t=out:st=${so(Math.max(0, dur - 1.2))}:d=1.2[a]`
    } else am = `anullsrc=r=48000:cl=stereo,atrim=duration=${so(dur)}[a]`
    const t = $.NSTask.alloc.init, p = $.NSPipe.pipe
    t.launchPath = FFMPEG
    t.arguments = $(['-hide_banner', '-nostdin', '-y', ...vao, '-filter_complex', am, '-map', '0:v', '-map', '[a]',
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', FPS,
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
      '-c:a', 'aac', '-b:a', '192k', '-t', so(dur), '-movflags', '+faststart', ra].map(String))
    t.standardOutput = p; t.standardError = p
    t.launch
    const d = p.fileHandleForReading.readDataToEndOfFile
    t.waitUntilExit
    if (t.terminationStatus !== 0) {
      const o = ObjC.unwrap($.NSString.alloc.initWithDataEncoding(d, $.NSUTF8StringEncoding)) || ''
      loi(`Ghép video không thành công:\n${o.split('\n').slice(-10).join('\n')}`)
    }

    const xem = `${goc}/xem-nhanh.jpg`, tx = $.NSTask.alloc.init
    tx.launchPath = FFMPEG
    tx.arguments = $(['-hide_banner', '-nostdin', '-y', '-loglevel', 'error', '-i', ra,
      '-vf', `fps=${so(15 / dur)},scale=270:-2,tile=5x3:padding=6`, '-frames:v', '1', '-update', '1', '-q:v', '3', xem])
    tx.launch; tx.waitUntilExit
    return [`OK: ${ra}`, `Dài: ${dur.toFixed(1)} giây, ${n} khung`, `Ảnh xem nhanh: ${xem}`].join('\n')
  } finally {
    fm.removeItemAtPathError(tam, null)
    fm.removeItemAtPathError(khungTam, null)
  }
}

function run(argv) {
  try {
    if (argv[0] === '--doan') return chupDoan(argv[1], argv[2], +argv[3], +argv[4], argv[5])
    return dung(argv[0])
  } catch (e) { return 'LỖI: ' + e.message }
}
