// Sinh một cảnh bằng AI của Google (trả phí, dùng mã API của người dùng).
//   osascript -l JavaScript canh-ai.js kiem-tra
//   osascript -l JavaScript canh-ai.js nhap-ma
//   osascript -l JavaScript canh-ai.js tao <ra.mp4> <số giây 3-15> <mo-ta.txt> [ảnh-đầu]
//
// Mã API chỉ nằm trong Keychain: không in ra màn hình, không nằm trong tham số lệnh (ps đọc được).

ObjC.import('Foundation')

const MODEL = 'gemini-omni-1.2-flash'
const GOC = 'https://generativelanguage.googleapis.com/v1beta'
const KHO = 'LamVideo-Gemini'

const loi = m => { throw new Error(m) }
const doc = p => ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError(p, $.NSUTF8StringEncoding, null))
const ghi = (p, s) => $(s).writeToFileAtomicallyEncodingError(p, true, $.NSUTF8StringEncoding, null)

function chay(path, args, stdin) {
  const t = $.NSTask.alloc.init, ra = $.NSPipe.pipe, vao = $.NSPipe.pipe
  t.launchPath = path; t.arguments = $(args.map(String))
  t.standardOutput = ra; t.standardError = ra; t.standardInput = vao
  t.launch
  if (stdin) vao.fileHandleForWriting.writeData($(stdin).dataUsingEncoding($.NSUTF8StringEncoding))
  vao.fileHandleForWriting.closeFile
  const d = ra.fileHandleForReading.readDataToEndOfFile
  t.waitUntilExit
  return { code: t.terminationStatus, out: ObjC.unwrap($.NSString.alloc.initWithDataEncoding(d, $.NSUTF8StringEncoding)) || '' }
}

function layMa() {
  const r = chay('/usr/bin/security', ['find-generic-password', '-s', KHO, '-w'])
  return r.code === 0 ? r.out.trim() : null
}

function nhapMa() {
  const app = Application.currentApplication()
  app.includeStandardAdditions = true
  let tl
  try {
    tl = app.displayDialog('Dán mã API của Google AI Studio vào đây.\n\nMã được cất trong Keychain của máy này.', {
      withTitle: 'Làm video', defaultAnswer: '', hiddenAnswer: true, buttons: ['Huỷ', 'Lưu'], defaultButton: 'Lưu', cancelButton: 'Huỷ',
    })
  } catch (e) { return 'Đã huỷ, chưa lưu mã' }
  const ma = tl.textReturned.trim()
  if (!/^[\w.-]{20,200}$/.test(ma)) loi('Mã không đúng dạng, hãy chép lại toàn bộ mã')
  const r = chay('/usr/bin/security', ['-i'], `add-generic-password -U -a ${KHO} -s ${KHO} -w ${ma}\n`)
  return r.code === 0 && layMa() === ma ? 'OK: đã lưu mã' : loi('Không lưu được mã vào Keychain')
}

function goi(ma, args, ra) {
  const r = chay('/usr/bin/curl', ['-sS', '-L', '--max-time', '560', '-K', '-', '-o', ra, '-w', '%{http_code}', ...args],
    `header = "x-goog-api-key: ${ma}"\n`)
  if (r.code !== 0) loi('Không kết nối được tới Google: ' + r.out.trim())
  return +r.out.trim().slice(-3)
}

function json(ma, args, tam) {
  const http = goi(ma, args, tam)
  let d = null
  try { d = JSON.parse(doc(tam)) } catch (e) { }
  if (Array.isArray(d)) d = d[0] // API bọc lỗi trong mảng
  if (http < 200 || http > 299) {
    const m = (d && d.error && d.error.message) || `mã lỗi ${http}`
    if (/api key/i.test(m)) loi('Mã API không đúng hoặc đã hết hạn. Chạy lại nhap-ma.')
    if (http === 429 || /billing|quota/i.test(m)) loi('Tài khoản Google chưa bật thanh toán hoặc đã hết hạn mức. ' + m)
    loi('Google từ chối: ' + m)
  }
  return d || loi('Google trả về dữ liệu không đọc được')
}

function tao(ra, giay, fMoTa, anh) {
  const ma = layMa() || loi('Chưa có mã API. Chạy nhap-ma trước.')
  const s = Math.round(+giay)
  if (!(s >= 3 && s <= 15)) loi('Mỗi cảnh AI phải dài từ 3 đến 15 giây')
  const moTa = doc(fMoTa) || loi('Không đọc được file mô tả cảnh')
  const tam = ObjC.unwrap($.NSTemporaryDirectory()) + 'lam-video-ai-' + ObjC.unwrap($.NSUUID.UUID.UUIDString)
  const fm = $.NSFileManager.defaultManager
  fm.createDirectoryAtPathWithIntermediateDirectoriesAttributesError(tam, true, $(), null)
  try {
    let input = moTa
    if (anh) {
      const r = chay('/usr/bin/sips', ['-s', 'format', 'jpeg', '-Z', '1600', anh, '--out', `${tam}/a.jpg`])
      if (r.code !== 0 || !fm.fileExistsAtPath(`${tam}/a.jpg`)) loi('Không đọc được ảnh')
      const b64 = ObjC.unwrap($.NSData.dataWithContentsOfFile(`${tam}/a.jpg`).base64EncodedStringWithOptions(0))
      input = [{ type: 'image', data: b64, mime_type: 'image/jpeg' }, { type: 'text', text: moTa }]
    }
    ghi(`${tam}/gui.json`, JSON.stringify({
      model: MODEL, input,
      response_format: { type: 'video', aspect_ratio: '9:16', resolution: '720p', duration: `${s}s`, delivery: 'uri' },
    }))
    const d = json(ma, ['-H', 'Content-Type: application/json', '--data-binary', `@${tam}/gui.json`, `${GOC}/interactions`], `${tam}/nhan.json`)
    const v = (d.steps || []).flatMap(b => b.type === 'model_output' ? b.content || [] : []).find(c => c.type === 'video') || d.output_video
    if (!v) loi('AI không tạo được cảnh này, thường do nội dung bị bộ lọc chặn. Hãy đổi mô tả.')

    if (v.data) {
      $.NSData.alloc.initWithBase64EncodedStringOptions(v.data, 1).writeToFileAtomically(ra, true)
    } else {
      // Chỉ lấy ID file rồi tự dựng URL, để mã API không bị gửi tới địa chỉ lạ trong phản hồi.
      const id = (String(v.uri).match(/files\/([\w-]+)/) || [])[1] || loi('Không thấy đường dẫn video trong phản hồi')
      let f
      for (let i = 0; i < 60; i++) {
        f = json(ma, [`${GOC}/files/${id}`], `${tam}/f.json`)
        if (f.state !== 'PROCESSING') break
        delay(5)
      }
      if (f.state !== 'ACTIVE') loi('Google xử lý video không thành công')
      if (goi(ma, [`${GOC}/files/${id}:download?alt=media`], `${tam}/v.mp4`) !== 200) loi('Không tải được video về')
      fm.removeItemAtPathError(ra, null)
      fm.moveItemAtPathToPathError(`${tam}/v.mp4`, ra, null)
    }
    return fm.fileExistsAtPath(ra) ? `OK: ${ra}` : loi('Không ghi được file video')
  } finally {
    fm.removeItemAtPathError(tam, null)
  }
}

function run(a) {
  try {
    if (a[0] === 'kiem-tra') return layMa() ? 'CÓ: đã có mã API' : 'CHƯA: chưa có mã API'
    if (a[0] === 'nhap-ma') return nhapMa()
    if (a[0] === 'tao' && a.length >= 4) return tao(a[1], a[2], a[3], a[4])
    loi('Cách dùng: kiem-tra | nhap-ma | tao <ra.mp4> <giây> <mo-ta.txt> [ảnh]')
  } catch (e) { return 'LỖI: ' + e.message }
}
