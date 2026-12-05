// Bộ chạy hiệu ứng cho trang short. Không dùng CSS animation: máy dựng gọi __dat(t) cho từng khung,
// mọi thứ tính từ t nên khung nào cũng ra đúng hình, không phụ thuộc tốc độ máy.
(() => {
  const kep = x => Math.min(1, Math.max(0, x))
  const em = x => 1 - Math.pow(1 - x, 3)
  const nay = x => { const a = 1.70158, b = a + 1; return 1 + b * Math.pow(x - 1, 3) + a * Math.pow(x - 1, 2) }
  const so = (el, k, md) => (el.dataset[k] !== undefined && el.dataset[k] !== '' ? parseFloat(el.dataset[k]) : md)
  const khung = document.querySelector('.khung') || document.body
  const loi = []

  // Số giả ngẫu nhiên cố định: mây, tim lần nào dựng cũng nằm đúng chỗ cũ.
  let hat = 7
  const ngau = () => ((hat = (hat * 16807) % 2147483647) - 1) / 2147483646

  const trangTri = []
  function veMay() {
    const lop = document.createElement('div')
    lop.className = 'lop-trang-tri'
    const tron = (x, y, r, mo) => {
      const d = document.createElement('div')
      d.className = 'may'
      Object.assign(d.style, { left: `${x - r}px`, top: `${y - r}px`, width: `${r * 2}px`, height: `${r * 2}px`, opacity: mo })
      lop.appendChild(d)
      return d
    }
    // Dải mây dưới đáy: nhiều vòng tròn chồng nhau, lớp sau nhạt hơn để có chiều sâu.
    for (let i = 0; i < 9; i++) tron(-80 + i * 150 + ngau() * 60, 1790 + ngau() * 60, 150 + ngau() * 70, 0.75)
    for (let i = 0; i < 8; i++) tron(-40 + i * 160 + ngau() * 50, 1880 + ngau() * 40, 170 + ngau() * 60, 1)
    // Vài cụm mây nhỏ ở hai góc trên.
    for (const [x, y] of [[40, 70], [150, 30], [960, 90], [1060, 40]]) tron(x + ngau() * 30, y, 70 + ngau() * 40, 0.85)
    const tim = [[70, 330], [990, 520], [60, 980], [1010, 1150], [120, 1430], [930, 1600]]
    for (const [x, y] of tim) {
      const d = document.createElement('div')
      d.className = 'tim'
      const s = 46 + ngau() * 30
      Object.assign(d.style, { left: `${x}px`, top: `${y}px`, width: `${s}px`, height: `${s}px`, rotate: `${-20 + ngau() * 40}deg` })
      lop.appendChild(d)
      trangTri.push({ el: d, pha: ngau() * 6.28, bien: 10 + ngau() * 12 })
    }
    khung.prepend(lop)
  }
  if (khung.classList.contains('nen-may')) veMay()

  const phan = [...document.querySelectorAll('[data-tu]')].map(el => ({ el, tu: so(el, 'tu', 0), den: so(el, 'den', Infinity) }))
  const muc = [...document.querySelectorAll('[data-vao]')].map(el => {
    const p = el.closest('[data-tu]')
    const tu = p ? so(p, 'tu', 0) : 0, den = p ? so(p, 'den', Infinity) : Infinity
    const m = {
      el, vao: tu + so(el, 'vao', 0), ra: el.dataset.ra !== undefined ? tu + parseFloat(el.dataset.ra) : den,
      kieu: el.dataset.hieuUng || 'len', dai: so(el, 'dai', 0.6), nhun: el.dataset.nhun !== undefined,
    }
    if (m.kieu === 'dem') {
      m.dich = so(el, 'so', parseFloat(el.textContent.replace(/[^\d,-]/g, '').replace(',', '.')) || 0)
      m.truoc = el.dataset.truoc || ''; m.sau = el.dataset.sau || ''
      if (m.dai === 0.6) m.dai = 1.2
    }
    if (m.kieu === 'go') { m.chu = el.textContent; if (m.dai === 0.6) m.dai = Math.max(0.6, m.chu.length * 0.045) }
    if (m.kieu === 've') {
      try { m.dai_net = el.getTotalLength() } catch (e) { loi.push('hiệu ứng "ve" chỉ dùng cho path, line, circle của SVG') }
      if (m.dai === 0.6) m.dai = 1.2
    }
    if (m.kieu === 'cot') {
      // Cột mọc bằng chiều cao thật (không co giãn) để số trên đầu cột không bị bẹp.
      const h = /^([\d.]+)(%|px)$/.exec(el.style.height || '')
      if (h) { m.cao = parseFloat(h[1]); m.donVi = h[2] } else loi.push('cột "cot" cần style="height:..%" hoặc px')
      if (m.dai === 0.6) m.dai = 0.9
    }
    if (!['len', 'xuong', 'trai', 'phai', 'phong', 'mo', 'dem', 'go', 've', 'cot'].includes(m.kieu))
      loi.push(`không có hiệu ứng "${m.kieu}"`)
    return m
  })

  const thoiLuong = so(khung, 'thoiLuong',
    Math.max(3, ...phan.map(p => p.den).filter(isFinite), ...muc.map(m => m.ra).filter(isFinite)))

  window.__dat = t => {
    for (const p of phan) {
      p.el.style.visibility = t >= p.tu && t < p.den ? 'visible' : 'hidden'
      // Cả phần phóng rất chậm để màn hình không đứng im.
      if (p.el.dataset.zoom !== undefined && isFinite(p.den)) p.el.style.scale = 1 + 0.05 * kep((t - p.tu) / (p.den - p.tu))
    }
    for (const m of muc) {
      const x = kep((t - m.vao) / m.dai), e = em(x)
      const r = isFinite(m.ra) ? kep((t - (m.ra - 0.35)) / 0.35) : 0
      let mo = 1, dx = 0, dy = 0, co = 1
      switch (m.kieu) {
        case 'len': dy = 70 * (1 - e); mo = e; break
        case 'xuong': dy = -70 * (1 - e); mo = e; break
        case 'trai': dx = -160 * (1 - e); mo = e; break
        case 'phai': dx = 160 * (1 - e); mo = e; break
        case 'phong': co = 0.4 + 0.6 * nay(x); mo = kep(x * 2.5); break
        case 'mo': mo = e; break
        case 'dem': {
          mo = kep(x * 4)
          const v = m.dich * e, le = Number.isInteger(m.dich) ? 0 : 1
          m.el.textContent = m.truoc + v.toLocaleString('vi-VN', { minimumFractionDigits: le, maximumFractionDigits: le }) + m.sau
          break
        }
        case 'go': mo = t >= m.vao ? 1 : 0; m.el.textContent = m.chu.slice(0, Math.round(m.chu.length * x)); break
        case 've': mo = t >= m.vao ? 1 : 0
          if (m.dai_net) { m.el.style.strokeDasharray = m.dai_net; m.el.style.strokeDashoffset = m.dai_net * (1 - e) }
          break
        case 'cot': mo = t >= m.vao ? 1 : 0; if (m.cao) m.el.style.height = `${m.cao * e}${m.donVi}`; break
      }
      if (t < m.vao) mo = 0
      mo *= 1 - r
      co *= 1 - 0.06 * r
      if (m.nhun && t >= m.vao) dy += 12 * Math.sin(2 * Math.PI * 0.5 * (t - m.vao))
      m.el.style.opacity = mo
      m.el.style.translate = `${dx}px ${dy}px`
      m.el.style.scale = `${co}`
    }
    for (const d of trangTri) d.el.style.translate = `0px ${d.bien * Math.sin(t * 1.1 + d.pha)}px`
  }

  window.__thongTin = () => {
    const thieu = [...document.images].filter(i => !i.naturalWidth).map(i => decodeURIComponent(i.getAttribute('src') || ''))
    return JSON.stringify({ thoiLuong, ra: khung.dataset.ra || '', nhac: khung.dataset.nhac || '', loi: [...new Set(loi)], thieu })
  }
  window.__sanSang = () => document.fonts.status === 'loaded' && [...document.images].every(i => i.complete)
  window.__dat(0)
})()
