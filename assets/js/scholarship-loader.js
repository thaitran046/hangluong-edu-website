/**
 * Scholarship & Dynamic Academic Year Engine - Du Học Hằng Lương
 * Tự động hóa năm học theo thời gian thực và quản lý dữ liệu học bổng tập trung.
 * Hỗ trợ nạp dữ liệu từ:
 *   1. File JSON cục bộ: /assets/data/scholarships.json
 *   2. Google Sheets trực tiếp (qua link CSV xuất bản của Google Sheets)
 */

(function () {
  'use strict';

  // 1. Cấu hình Năm Học Tự Động
  const now = new Date();
  const currentYear = now.getFullYear();
  const nextYear = currentYear + 1;
  const academicYearText = `${currentYear} - ${nextYear}`;

  // 2. Tự động chuyển đổi bất kỳ link Google Sheet nào thành link CSV trực tiếp
  function toGoogleSheetCsvUrl(rawUrl) {
    if (!rawUrl) return null;
    const match = rawUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (match && match[1]) {
      return `https://docs.google.com/spreadsheets/d/${match[1]}/gviz/tq?tqx=out:csv`;
    }
    return rawUrl;
  }

  // Link Google Sheet của Hằng Lương Edu
  const DEFAULT_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1KZKNCJ-Go7wMmTA8YBoYcawMZC5HXIwMksLAPg50LMo/gviz/tq?tqx=out:csv';

  const metaSheet = document.querySelector('meta[name="scholarship-sheet-url"]');
  let GOOGLE_SHEET_CSV_URL = toGoogleSheetCsvUrl(
    window.GOOGLE_SHEET_CSV_URL || 
    (metaSheet ? metaSheet.getAttribute('content') : null) || 
    localStorage.getItem('scholarship_sheet_url') || 
    DEFAULT_SHEET_URL
  );

  // Cập nhật tất cả các vị trí hiển thị năm học trên trang
  function updateAcademicYears() {
    document.querySelectorAll('.auto-academic-year').forEach(el => {
      el.textContent = academicYearText;
    });

    document.querySelectorAll('.auto-current-year').forEach(el => {
      el.textContent = currentYear;
    });

    document.querySelectorAll('.auto-next-year').forEach(el => {
      el.textContent = nextYear;
    });
  }

  // Bảng màu cho huy hiệu (Tailwind CSS)
  const BADGE_STYLES = {
    emerald: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    blue: 'bg-blue-100 text-blue-800 border-blue-200',
    purple: 'bg-purple-100 text-purple-800 border-purple-200',
    amber: 'bg-amber-100 text-amber-800 border-amber-200',
    rose: 'bg-rose-100 text-rose-800 border-rose-200',
    indigo: 'bg-indigo-100 text-indigo-800 border-indigo-200'
  };

  const VALUE_STYLES = {
    emerald: 'text-emerald-700',
    blue: 'text-blue-700',
    purple: 'text-purple-700',
    amber: 'text-amber-600',
    rose: 'text-rose-700',
    indigo: 'text-indigo-700'
  };

  function saveToCache(country, items) {
    try {
      localStorage.setItem('hl_scholarships_' + (country || 'all'), JSON.stringify(items));
    } catch(e) {}
  }

  function getFromCache(country) {
    try {
      const data = localStorage.getItem('hl_scholarships_' + (country || 'all'));
      if (!data) return null;
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.some(it => it.name === 'status' || it.school === 'status')) {
        localStorage.removeItem('hl_scholarships_' + (country || 'all'));
        return null;
      }
      return parsed;
    } catch(e) {
      return null;
    }
  }

  const DEFAULT_VISIBLE_COUNT = 3;

  // Render danh sách học bổng ra HTML (Mặc định 3 suất hot nhất để khớp chiều cao với bảng học phí)
  function renderScholarships(items, container) {
    if (!container) return;

    if (!items || items.length === 0) {
      container.innerHTML = `
        <div class="p-6 bg-white rounded-2xl border border-slate-200 text-center text-slate-500">
          Hiện tại các suất học bổng đang được cập nhật cho kỳ mới. Vui lòng liên hệ Hotline <strong>0908 558 959</strong> để nhận thông tin sớm nhất!
        </div>
      `;
      return;
    }

    // Lưu vào bộ nhớ đệm để lần sau hiển thị 0ms ngay lập tức, chống hiện tượng chớp số cũ
    saveToCache(container.getAttribute('data-country'), items);

    function createCardHTML(item) {
      const bColor = item.badge_type || 'emerald';
      const badgeClass = BADGE_STYLES[bColor] || BADGE_STYLES.emerald;
      const valueClass = VALUE_STYLES[bColor] || VALUE_STYLES.emerald;

      return `
        <div class="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-400 hover:shadow-md transition-all duration-200 group" data-scholarship-id="${item.id || ''}">
          <div class="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div class="flex-1">
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${badgeClass}">
                  ${item.badge || 'HỌC BỔNG XÉT HỌC BẠ'}
                </span>
                ${item.school ? `<span class="text-xs text-slate-500 font-medium">${item.school}</span>` : ''}
              </div>
              <h4 class="font-bold text-brand-navy text-sm sm:text-base group-hover:text-amber-600 transition-colors">
                ${item.name}
              </h4>
              <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">
                ${item.condition}
              </p>
              ${item.deadline ? `
                <div class="mt-2.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <span class="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span>Hạn hồ sơ: <strong class="text-slate-700">${item.deadline}</strong></span>
                </div>
              ` : ''}
            </div>
            <div class="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
              <span class="${valueClass} font-extrabold text-base sm:text-lg whitespace-nowrap">
                ${item.value}
              </span>
              <button onclick="if(typeof openConsultModal === 'function'){ openConsultModal('Xét học bổng ' + '${(item.school || '').replace(/'/g, "\\'")}', '${(item.name || '').replace(/'/g, "\\'")}') } else { window.location.href='#lien-he'; }" 
                      class="mt-2 px-3 py-1.5 text-xs font-bold text-brand-navy hover:text-white bg-amber-100 hover:bg-brand-navy rounded-lg transition-colors flex items-center gap-1 shadow-sm cursor-pointer">
                <span>Nộp hồ sơ</span>
                <span class="text-[10px]">→</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    const visibleItems = items.slice(0, DEFAULT_VISIBLE_COUNT);
    const hiddenItems = items.slice(DEFAULT_VISIBLE_COUNT);

    let html = `
      <div class="space-y-3.5" id="visible-scholarships-list">
        ${visibleItems.map(createCardHTML).join('')}
      </div>
    `;

    if (hiddenItems.length > 0) {
      html += `
        <div id="more-scholarships-wrapper" class="space-y-3.5 hidden pt-3.5 border-t border-slate-100 transition-all duration-300">
          ${hiddenItems.map(createCardHTML).join('')}
        </div>
        <button id="toggle-scholarships-btn" onclick="window.toggleScholarshipsList && window.toggleScholarshipsList()" 
                class="w-full mt-3 py-2.5 px-4 rounded-xl bg-amber-50 hover:bg-amber-100/80 text-amber-900 hover:text-brand-navy font-bold text-xs flex items-center justify-center gap-2 border border-amber-200/80 transition-all shadow-sm cursor-pointer">
          <span id="toggle-scholarships-text">Xem thêm ${hiddenItems.length} suất học bổng khác</span>
          <span id="toggle-scholarships-arrow" class="text-xs transition-transform">▾</span>
        </button>
      `;
    }

    container.innerHTML = html;

    // Cập nhật số lượng học bổng đang mở nếu có thẻ đếm
    const countBadge = document.getElementById('open-scholarship-count');
    if (countBadge) {
      countBadge.textContent = `(Đang mở: ${items.length} suất)`;
    }
  }

  // Hàm chuyển đổi ẩn/hiện các suất học bổng thêm
  window.toggleScholarshipsList = function() {
    const moreWrapper = document.getElementById('more-scholarships-wrapper');
    const toggleBtnText = document.getElementById('toggle-scholarships-text');
    const toggleBtnArrow = document.getElementById('toggle-scholarships-arrow');
    if (!moreWrapper || !toggleBtnText || !toggleBtnArrow) return;

    const isHidden = moreWrapper.classList.contains('hidden');
    if (isHidden) {
      moreWrapper.classList.remove('hidden');
      toggleBtnText.textContent = 'Thu gọn bớt danh sách học bổng';
      toggleBtnArrow.textContent = '▴';
    } else {
      moreWrapper.classList.add('hidden');
      const count = moreWrapper.querySelectorAll('[data-scholarship-id]').length;
      toggleBtnText.textContent = `Xem thêm ${count} suất học bổng khác`;
      toggleBtnArrow.textContent = '▾';
      const container = document.getElementById('scholarship-list-container');
      if (container) {
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Tải dữ liệu từ File JSON
  async function loadFromJson(country, container) {
    try {
      const response = await fetch('/assets/data/scholarships.json');
      if (!response.ok) throw new Error('Cannot load scholarships.json');
      const data = await response.json();
      const filtered = data.filter(item => {
        const matchCountry = !country || item.country.toLowerCase() === country.toLowerCase();
        const matchStatus = !item.status || item.status.toLowerCase() !== 'closed';
        return matchCountry && matchStatus;
      });
      renderScholarships(filtered, container);
    } catch (err) {
      console.warn('[ScholarshipLoader] Sử dụng fallback tĩnh:', err);
    }
  }

  // Hàm chuẩn hóa tên cột tiếng Việt hoặc tiếng Anh
  const HEADER_MAP = {
    country: ['country', 'quoc_gia', 'quoc gia', 'quốc gia', 'nước'],
    school: ['school', 'truong', 'tên trường', 'trường'],
    name: ['name', 'ten_hoc_bong', 'tên học bổng', 'học bổng', 'title'],
    badge: ['badge', 'huy_hieu', 'huy hiệu', 'loại'],
    badge_type: ['badge_type', 'màu', 'mau_sac', 'màu sắc', 'color'],
    value: ['value', 'muc_hoc_bong', 'mức học bổng', 'giá trị', 'gia_tri'],
    condition: ['condition', 'dieu_kien', 'điều kiện', 'yêu cầu', 'yeu_cau'],
    deadline: ['deadline', 'han_nop', 'hạn nộp', 'hạn chót', 'han_chot'],
    status: ['status', 'trang_thai', 'trạng thái']
  };

  function normalizeHeader(raw) {
    const clean = raw.trim().toLowerCase();
    for (const [standardKey, aliases] of Object.entries(HEADER_MAP)) {
      if (aliases.includes(clean)) return standardKey;
    }
    return clean;
  }

  // Bộ bóc tách dòng CSV chuẩn (xử lý dấu phẩy nằm trong dấu ngoặc kép)
  function parseCSVLine(line) {
    const result = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (c === ',' && !inQuotes) {
        result.push(cur.trim());
        cur = '';
      } else {
        cur += c;
      }
    }
    result.push(cur.trim());
    return result;
  }

  // Tải dữ liệu từ Google Sheet (CSV format)
  async function loadFromGoogleSheet(url, country, container) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Không thể tải Google Sheet CSV: ' + response.status);
      const csvText = await response.text();
      const lines = csvText.trim().split(/\r?\n/);
      if (lines.length < 2) return;

      // 1. ƯU TIÊN BẢNG NGANG CHUẨN (Horizontal Table):
      // Dòng đầu tiên (lines[0]) là Tiêu đề: country, school, name, badge, value...
      const rawHeaders = parseCSVLine(lines[0]);
      const headers = rawHeaders.map(normalizeHeader);
      const isHorizontal = headers.includes('country') && (headers.includes('school') || headers.includes('name'));

      if (isHorizontal) {
        const items = [];
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;
          const cols = parseCSVLine(line);
          if (cols.length < 2) continue;

          const row = {};
          headers.forEach((h, idx) => {
            row[h] = cols[idx] || '';
          });

          const rowCountry = (row.country || '').toLowerCase().trim();
          const filterCountry = (country || '').toLowerCase().trim();

          if (!filterCountry || rowCountry === filterCountry || rowCountry.includes(filterCountry)) {
            const status = (row.status || 'open').toLowerCase().trim();
            if (status !== 'closed' && status !== 'hết hạn' && status !== 'đã đóng') {
              items.push({
                id: row.id || `sheet-${i}`,
                country: rowCountry,
                school: row.school || '',
                name: row.name || '',
                badge: row.badge || 'HỌC BỔNG',
                badge_type: (row.badge_type || 'emerald').split(/[\s,(]/)[0].toLowerCase(),
                value: row.value || '',
                condition: row.condition || '',
                deadline: row.deadline || '',
                status: 'open'
              });
            }
          }
        }

        if (items.length > 0) {
          renderScholarships(items, container);
          return;
        }
      }

      // 2. NẾU KHÔNG PHẢI BẢNG NGANG: Hỗ trợ bảng dọc (Vertical Key-Value)
      let isVertical = false;
      const verticalItem = {};
      lines.forEach((line, lineIdx) => {
        if (lineIdx === 0) return; // Bỏ qua dòng đầu tiên
        const cols = parseCSVLine(line);
        if (cols.length >= 2) {
          cols.forEach(cell => {
            const key = normalizeHeader(cell);
            if (HEADER_MAP[key] && !verticalItem[key]) {
              isVertical = true;
              let val = cols[cols.length - 1] || '';
              if (key === 'badge_type') {
                val = val.split(/[\s,(]/)[0].toLowerCase();
              }
              if (key === 'country') {
                const cLower = val.toLowerCase();
                if (cLower.includes('malaysia')) val = 'malaysia';
                else if (cLower.includes('singapore')) val = 'singapore';
                else if (cLower.includes('uc')) val = 'uc';
                else if (cLower.includes('philippines')) val = 'philippines';
              }
              if (key === 'status') {
                val = val.toLowerCase().includes('open') ? 'open' : val;
              }
              verticalItem[key] = val;
            }
          });
        }
      });

      if (isVertical && verticalItem.name && verticalItem.name !== 'status') {
        try {
          const respJson = await fetch('/assets/data/scholarships.json');
          if (respJson.ok) {
            const baseData = await respJson.json();
            const list = baseData.filter(it => it.country.toLowerCase() === (country || 'malaysia').toLowerCase());
            const existingIdx = list.findIndex(it => it.school && verticalItem.school && it.school.toLowerCase().includes(verticalItem.school.toLowerCase()));
            if (existingIdx !== -1) {
              list[existingIdx] = { ...list[existingIdx], ...verticalItem };
            } else {
              list.unshift(verticalItem);
            }
            renderScholarships(list, container);
            return;
          }
        } catch (e) {
          renderScholarships([verticalItem], container);
          return;
        }
      }

      // 3. Fallback cuối cùng
      console.warn('[ScholarshipLoader] Sử dụng fallback JSON');
      loadFromJson(country, container);
    } catch (err) {
      console.error('[ScholarshipLoader] Lỗi đọc Google Sheet:', err);
      loadFromJson(country, container);
    }
  }

  // Khởi động khi trang web load
  function init() {
    updateAcademicYears();

    const container = document.getElementById('scholarship-list-container');
    if (!container) return;

    const country = container.getAttribute('data-country') || '';

    // BƯỚC 1: Hiển thị ngay từ Cache (nếu có) trong 0ms, không bao giờ bị chớp giật nội dung cũ
    const cachedItems = getFromCache(country);
    if (cachedItems && cachedItems.length > 0) {
      renderScholarships(cachedItems, container);
    }

    // BƯỚC 2: Tải ngầm bản mới nhất từ Google Sheet hoặc JSON
    if (GOOGLE_SHEET_CSV_URL) {
      loadFromGoogleSheet(GOOGLE_SHEET_CSV_URL, country, container);
    } else {
      loadFromJson(country, container);
    }
  }

  // Chạy khi DOM sẵn sàng
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Xuất API toàn cục để quản trị và kiểm tra
  window.ScholarshipEngine = {
    setGoogleSheetUrl: function (url, saveToStorage) {
      GOOGLE_SHEET_CSV_URL = url;
      if (saveToStorage) {
        localStorage.setItem('scholarship_sheet_url', url);
      }
      init();
    },
    clearGoogleSheetUrl: function () {
      GOOGLE_SHEET_CSV_URL = null;
      localStorage.removeItem('scholarship_sheet_url');
      init();
    },
    refresh: init,
    academicYear: academicYearText
  };

})();
