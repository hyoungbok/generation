
// 달력

const calendars = document.querySelector('.calendars');
const calendarTarget = calendars.querySelector('.calendar_target');
const monthMap = {
  January: '01', February: '02', March: '03', April: '04',
  May: '05', June: '06', July: '07', August: '08',
  September: '09', October: '10', November: '11', December: '12'
};

// [추가] 달력 상단 헤더를 'YYYY. MM' 형태로 변경하는 함수
function formatCalendarHeader(ui) {
  const headers = ui.querySelectorAll('.month-item-header div');
  headers.forEach((header) => {
    const monthEl = header.querySelector('.month-item-name');
    const yearEl = header.querySelector('.month-item-year');

    if (monthEl && yearEl) {
      const monthName = monthEl.textContent.trim();
      const year = yearEl.textContent.trim();

      if (monthMap[monthName]) {
        header.innerHTML = `<span class="month-item-year">${year}. </span><span class="month-item-name">${monthMap[monthName]}</span>`;
      }
    }
  });
}

const picker = new Litepicker({
  element: calendarTarget,
  inlineMode: true,      // 입력창 클릭 없이 달력만 화면에 바로 표시
  numberOfMonths: 2,     // 2개월 표시
  numberOfColumns: 2,    // 2열(가로 나란히) 배치
  singleMode: true,      // 단일 날짜 클릭 모드
  firstDay: 0,           // 월요일(Mon)부터 시작 (일요일 시작은 0)
  lang: 'en-US',         // 영어 표기 (한국어는 'ko-KR')
  setup: (picker) => {
     picker.on('render', (ui) => {
      formatCalendarHeader(ui);
    });
    picker.on('selected', (date1) => {
      console.log('선택한 날짜:', date1.format('YYYY-MM-DD'));
    });
  },
});
