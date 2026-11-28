/**
 * Scholarship & Dynamic Academic Year Engine - Du Học Hằng Lương
 * Tự động hóa năm học theo thời gian thực và quản lý dữ liệu học bổng tập trung.
 * Hỗ trợ nạp dữ liệu từ:
 *   1. File JSON cục bộ: /assets/data/scholarships.json
 *   2. Google Sheets trực tiếp (nếu cấu hình GOOGLE_SHEET_CSV_URL)
 */

(function () {
  'use strict';

  // 1. Cấu hình Năm Học Tự Động
  const now = new Date();
  const currentYear = now.getFullYear();
  const nextYear = currentYear + 1;
  const academicYearText = `${currentYear} - ${nextYear}`;

  // 2. Cấu hình Google Sheet (Nếu muốn chuyển sang dùng Google Sheets thì dán link CSV vào đây)
  // Ví dụ: https://docs.google.com/spreadsheets/d/e/2PACX-1v.../pub?output=csv
  let GOOGLE_SHEET_CSV_URL = null;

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

  // Render danh sách học bổng ra HTML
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

    const html = items.map(item => {
      const bColor = item.badge_type || 'emerald';
      const badgeClass = BADGE_STYLES[bColor] || BADGE_STYLES.emerald;
      const valueClass = VALUE_STYLES[bColor] || VALUE_STYLES.emerald;

      return `
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-400 hover:shadow-md transition-all duration-200 group" data-scholarship-id="${item.id || ''}">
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
                      class="mt-2 px-3 py-1.5 text-xs font-bold text-brand-navy hover:text-white bg-amber-100 hover:bg-brand-navy rounded-lg transition-colors flex items-center gap-1 shadow-sm">
                <span>Nộp hồ sơ</span>
                <span class="text-[10px]">→</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;

    // Cập nhật số lượng học bổng đang mở nếu có thẻ đếm
    const countBadge = document.getElementById('open-scholarship-count');
    if (countBadge) {
      countBadge.textContent = `(Đang mở: ${items.length} suất)`;
    }
  }

  // Tải dữ liệu từ File JSON
  async function loadFromJson(country, container) {
    try {
      const response = await fetch('/assets/data/scholarships.json');
      if (!response.ok) throw new Error('Cannot load scholarships.json');
      const data = await response.json();
      const filtered = data.filter(item => {
        const matchCountry = !country || item.country.toLowerCase() === country.toLowerCase();
        const matchStatus = item.status !== 'closed';
        return matchCountry && matchStatus;
      });
      renderScholarships(filtered, container);
    } catch (err) {
      console.warn('[ScholarshipLoader] Sử dụng fallback tĩnh:', err);
      // Giữ nguyên fallback tĩnh đã có trong HTML
    }
  }

  // Tải dữ liệu từ Google Sheet (CSV format)
  async function loadFromGoogleSheet(url, country, container) {
    try {
      const response = await fetch(url);
      const csvText = await response.text();
      const lines = csvText.trim().split('\n');
      if (lines.length < 2) return;

      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      const items = [];

      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, ''));
        if (cols.length < headers.length) continue;

        const row = {};
        headers.forEach((h, idx) => { row[h] = cols[idx]; });

        if (row.country && (!country || row.country.toLowerCase() === country.toLowerCase())) {
          items.push({
            id: row.id || `sheet-${i}`,
            country: row.country,
            school: row.school || '',
            name: row.name || row.title || '',
            badge: row.badge || 'HỌC BỔNG',
            badge_type: row.badge_type || 'emerald',
            value: row.value || '',
            condition: row.condition || '',
            deadline: row.deadline || '',
            status: row.status || 'open'
          });
        }
      }
      renderScholarships(items, container);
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

  // Xuất API toàn cục để có thể đổi nguồn dữ liệu bất cứ lúc nào
  window.ScholarshipEngine = {
    setGoogleSheetUrl: function (url) {
      GOOGLE_SHEET_CSV_URL = url;
      init();
    },
    refresh: init,
    academicYear: academicYearText
  };

})();
