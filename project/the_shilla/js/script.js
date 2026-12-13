


const header = document.querySelector('header');
const headerWrap = document.querySelector('.header_wrap');
const h1 = document.querySelector('header h1');
const headerBtn = document.querySelector('header .reserve_scroll');

const booking = document.querySelector('.booking');
const calendarWrap = document.querySelector('.calendar_wrap');
const guestInfo = document.querySelector('.guest_info');
const guestPanelWrap = document.querySelector('.guest_panel_wrap');
const date = document.querySelector('.booking .date');
const dateLabel = date.querySelector('.date_text');
const calendar = document.querySelector('.calendar');
const cancel = document.querySelector('.calendar .cancel');
const confirm = document.querySelector('.calendar .confirm');

const prevArrow = document.querySelector('.calendar .prev_arrow');
const nextArrow = document.querySelector('.calendar .next_arrow');

const thisMonth = document.querySelector('.calendar .this_month');
const nextMonth = document.querySelector('.calendar .next_month');

const scrollTop = document.querySelector('.scroll_top');

let ignoreScroll = false;

window.addEventListener('scroll', () => {

	if (window.scrollY > 200) {
		scrollTop.style.bottom = '100px';
	} else {
		scrollTop.style.bottom = ''
	}

	if (ignoreScroll) {
		return;
	}
	if (window.scrollY > 0) {
		header.style.borderBottom = '1px solid rgba(49, 36, 37, 0.3)'
		headerBtn.classList.add('active');
		headerWrap.style.paddingTop = '20px';
		h1.style.top = '20px';
		booking.classList.add('hide');
		calendarWrap.style.height = '0';
		guestPanelWrap.style.height = '0';

	} else {
		header.style.borderBottom = 'none'
		headerBtn.classList.remove('active');
		headerWrap.style.padding = ''
		h1.style.top = '';
		booking.classList.remove('hide');
		calendarWrap.style.height = '0';
		guestPanelWrap.style.height = '0';
	}

});



headerBtn.addEventListener('click', () => {
	ignoreScroll = true;

	header.style.borderBottom = 'none'
	headerBtn.classList.remove('active');
	booking.classList.remove('hide');
	booking.style.borderBottom = '1px solid rgba(49, 36, 37, 0.3)';

	setTimeout(() => {
		ignoreScroll = false;
	}, 400);

})


// date.addEventListener('click',()=>{
// 	if (calendarWrap.style.height === '500px') {
//     calendarWrap.style.height = '0px';
//   } else {
//     calendarWrap.style.height = '500px';
//   }
// })








const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);

const year = today.getFullYear();
const month = today.getMonth() + 1;
let currentYear = today.getFullYear();
let currentMonth = today.getMonth() + 1;

let nextYear;
let nextMonthNum;

const thisDateGrid = document.querySelector('.this_month .date_grid');
const nextDateGrid = document.querySelector('.next_month .date_grid');
const thisTitle = document.querySelector('.this_title');
const nextTitle = document.querySelector('.next_title');
const week = ['일', '월', '화', '수', '목', '금', '토'];
const todayText = today.getFullYear() + '. ' + (today.getMonth() + 1) + '. ' + today.getDate() + '(' + (week[today.getDay()]) + ')';

const tomorrowText = tomorrow.getFullYear() + '. ' + (tomorrow.getMonth() + 1) + '. ' + tomorrow.getDate() + '(' + (week[tomorrow.getDay()]) + ')';
const dateText = todayText + ' - ' + tomorrowText;
dateLabel.textContent = dateText;



let btnArr = [];
let firstCheck;
let confirmedRange = null;

let firstDate;
let lastDate;

let firstWeek;
let lastWeek;

let firstDateText;
let lastDateText;
let lastCheck;


const fixedHolidays = [
	'01-01', // 신정
	'03-01', // 삼일절
	'05-01', // 노동절
	'05-05', // 어린이날
	'06-06', // 현충일
	'08-15', // 광복절
	'10-03', // 개천절
	'10-09', // 한글날
	'12-25'  // 성탄절
];

const yearlyHolidays = {
	2027: [
		'02-06', '02-07', '02-08', '02-09' // 설날 연휴, 대체공휴일
	],
};

function isHoliday(year, month, day) {
	const monthDay =
		String(month).padStart(2, '0') + '-' +
		String(day).padStart(2, '0');

	return fixedHolidays.includes(monthDay) ||
		(yearlyHolidays[year] || []).includes(monthDay);
}

nextArrow.addEventListener('click', () => {

	currentMonth++;

	if (currentMonth > 12) {
		currentMonth = 1;
		currentYear++;
	}
	thisTitle.textContent = currentYear + '. ' + String(currentMonth).padStart(2, '0');
	nextTitle.textContent = currentYear + '. ' + (currentMonth + 1);
	console.log(currentYear, currentMonth);
	createCalendar();
});
prevArrow.addEventListener('click', () => {

	// 현재 달보다 이전으로 이동하지 못하도록 제한
	if (
		currentYear === today.getFullYear() &&
		currentMonth === today.getMonth() + 1
	) {
		return;
	}

	currentMonth--;

	if (currentMonth < 1) {
		currentMonth = 12;
		currentYear--;
	}

	createCalendar();

});


date.addEventListener('click', () => {
	if (calendarWrap.style.height === '500px') {
		calendarWrap.style.height = '0px';
	} else {
		calendarWrap.style.height = '500px';
		guestPanelWrap.style.height = '0px';
	}
})


// date.addEventListener('click', () => {
// 	if (calendar.style.display === 'block') {
// 		calendar.style.display = 'none';
// 	} else {
// 		calendar.style.display = 'block';
// 		guestPanel.style.display = 'none';
// 	}
// });

function createCalendar() {
	thisDateGrid.innerHTML = '';
	nextDateGrid.innerHTML = '';

	const nextMonthDate = new Date(currentYear, currentMonth, 1);
	nextYear = nextMonthDate.getFullYear();
	nextMonthNum = nextMonthDate.getMonth() + 1;

	// 이번 달과 다음 달의 날짜 정보 다시 계산
	const thisLastDate = new Date(currentYear, currentMonth, 0).getDate();
	const nextLastDate = new Date(nextYear, nextMonthNum, 0).getDate();

	const firstDay = new Date(currentYear, currentMonth - 1, 1).getDay();
	const nextFirstDay = new Date(nextYear, nextMonthNum - 1, 1).getDay();

	thisTitle.textContent = currentYear + '. ' + String(currentMonth).padStart(2, '0');
	nextTitle.textContent = nextYear + '. ' + String(nextMonthNum).padStart(2, '0');


	/* 이번달 1일이 시작하는 요일을 찾아 일요일 까지 앞에 빈칸 만들기 */
	for (let i = 0; i < firstDay; i++) {
		const emptyDay = document.createElement('span');
		thisDateGrid.appendChild(emptyDay);
	}
	/* 다음달 1일이 시작하는 요일을 찾아 일요일 까지 앞에 빈칸 만들기*/
	for (let i = 0; i < nextFirstDay; i++) {
		const emptyDay = document.createElement('span');
		nextDateGrid.appendChild(emptyDay);
	}

	/* 이번달 마지막 날이 몇일까지인지 계산하고 1일~30일까지 버튼만들기 */
	for (let i = 1; i <= thisLastDate; i++) {
		const monthBtn = document.createElement('button');
		thisDateGrid.appendChild(monthBtn);
		monthBtn.textContent = i;

		if (isHoliday(currentYear, currentMonth, i)) {
			monthBtn.classList.add('holiday');
		}

		if (
			currentYear === today.getFullYear() &&
			currentMonth === today.getMonth() + 1 &&
			i === today.getDate()
		) {
			monthBtn.classList.add('today');
		}

		if (
			currentYear < today.getFullYear() ||
			(currentYear === today.getFullYear() && currentMonth < today.getMonth() + 1) ||
			(currentYear === today.getFullYear() &&
				currentMonth === today.getMonth() + 1 &&
				i < today.getDate())
		) {
			monthBtn.disabled = true;
		} else {

			monthBtn.addEventListener('click', (event) => {
				let btn = event.target.textContent;




				if (btnArr.length === 2) {
					btnArr[0][2].classList.remove('selected');
					btnArr[1][2].classList.remove('selected');
					btnArr.splice(0)
				}
				btnArr.push([btn, thisMonth, event.currentTarget, currentYear, currentMonth]);
				event.currentTarget.classList.add('selected');



				if (btnArr.length === 2) {
					// 1. 다음 달을 먼저 선택하고 이번 달을 나중에 선택한 경우
					if (btnArr[0][1] === nextMonth && btnArr[1][1] === thisMonth) {

						// 월 정보까지 함께 바뀌기
						btnArr.reverse()

					}

					// 2. 같은 달에서 날짜를 역순으로 선택한 경우
					if (btnArr[0][1] === btnArr[1][1] &&
						Number(btnArr[0][0]) > Number(btnArr[1][0])) {

						btnArr.reverse();

					}

					if (btnArr[0][0] === btnArr[1][0] && btnArr[0][1] === btnArr[1][1]) {
						btnArr.pop();
						console.log(btnArr);
						return
					}


					// 두번째 누름 실행 내용
					firstCheck = btnArr[0][0];
					lastCheck = btnArr[1][0]

					firstCheck = firstCheck.padStart(2, '0');
					lastCheck = lastCheck.padStart(2, '0');

					firstDateText = btnArr[0][3] + '. ' + btnArr[0][4] + '. ';
					firstDate = new Date(btnArr[0][3], btnArr[0][4] - 1, firstCheck);

					lastDateText = btnArr[1][3] + '. ' + btnArr[1][4] + '. ';
					lastDate = new Date(btnArr[1][3], btnArr[1][4] - 1, lastCheck);
					showDateRange(firstDate, lastDate);


					firstWeek = week[firstDate.getDay()];
					console.log(firstWeek);
					lastWeek = week[lastDate.getDay()];
					console.log(lastWeek);
				}

			})
		}

	}


	/* 다음달 마지막 날이 몇일까지인지 계산하고 1일~31일까지 버튼만들기 */
	for (let i = 1; i <= nextLastDate; i++) {
		const monthBtn = document.createElement('button');
		nextDateGrid.appendChild(monthBtn);
		monthBtn.textContent = i;

		if (isHoliday(currentYear, nextMonthNum, i)) {
			monthBtn.classList.add('holiday');
		}

		monthBtn.addEventListener('click', (event) => {
			let btn = event.target.textContent;


			if (btnArr.length === 2) {
				btnArr[0][2].classList.remove('selected');
				btnArr[1][2].classList.remove('selected');
				btnArr.splice(0)
			}
			btnArr.push([btn, nextMonth, event.currentTarget, nextYear, nextMonthNum]);
			event.currentTarget.classList.add('selected');


			if (btnArr.length === 2) {
				// 1. 다음 달을 먼저 선택하고 이번 달을 나중에 선택한 경우
				if (btnArr[0][1] === nextMonth && btnArr[1][1] === thisMonth) {

					// 월 정보까지 함께 바뀌기
					btnArr.reverse()

				}

				// 2. 같은 달에서 날짜를 역순으로 선택한 경우
				if (btnArr[0][1] === btnArr[1][1] &&
					Number(btnArr[0][0]) > Number(btnArr[1][0])) {

					btnArr.reverse();

				}


				if (btnArr[0][0] === btnArr[1][0] && btnArr[0][1] === btnArr[1][1]) {
					btnArr.pop();
					console.log(btnArr);
					return
				}

				firstCheck = btnArr[0][0];
				lastCheck = btnArr[1][0];

				firstCheck = firstCheck.padStart(2, '0');
				lastCheck = lastCheck.padStart(2, '0');


				firstDateText = btnArr[0][3] + '. ' + btnArr[0][4] + '. ';
				firstDate = new Date(btnArr[0][3], btnArr[0][4] - 1, firstCheck);


				lastDateText = btnArr[1][3] + '. ' + btnArr[1][4] + '. ';
				lastDate = new Date(btnArr[1][3], btnArr[1][4] - 1, lastCheck);

				showDateRange(firstDate, lastDate);

				firstWeek = week[firstDate.getDay()];
				console.log(firstWeek);
				lastWeek = week[lastDate.getDay()];
				console.log(lastWeek);

			}

		})

	}
	if (confirmedRange) {
		showDateRange(
			confirmedRange.startDate,
			confirmedRange.endDate
		);
	}

	prevArrow.disabled =
		currentYear === today.getFullYear() &&
		currentMonth === today.getMonth() + 1;
}
createCalendar();

confirm.addEventListener('click', () => {
	calendarWrap.style.height = '0px';
	if (btnArr.length === 0) {
		return
	}
	if (btnArr.length === 1) {
		const allButtons = [
			...thisDateGrid.querySelectorAll('button'),
			...nextDateGrid.querySelectorAll('button')
		];

		allButtons.forEach((btn) => {
			btn.classList.remove('selected', 'in_range', 'range_start', 'range_end');
		});

		btnArr.splice(0);

		if (confirmedRange) {
			showDateRange(confirmedRange.startDate, confirmedRange.endDate);
		}

		return;
	}
	dateLabel.textContent = firstDateText + firstCheck + '(' + firstWeek + ')' + ' - ' + lastDateText + lastCheck + '(' + lastWeek + ')';
	confirmedRange = {
		startDate: new Date(firstDate.getTime()),
		endDate: new Date(lastDate.getTime())
	};
});


cancel.addEventListener('click', () => {
	calendarWrap.style.height = '0px';

	btnArr.splice(0);

	const allButtons = [
		...thisDateGrid.querySelectorAll('button'),
		...nextDateGrid.querySelectorAll('button')
	];

	allButtons.forEach((btn) => {
		btn.classList.remove(
			'selected',
			'in_range',
			'range_start',
			'range_end'
		);
	});

	if (confirmedRange) {
		showDateRange(
			confirmedRange.startDate,
			confirmedRange.endDate
		);
	}
});

function showDateRange(startDate, endDate) {

	// 1. 이전 날짜 범위 초기화
	const allButtons = [
		...thisDateGrid.querySelectorAll('button'),
		...nextDateGrid.querySelectorAll('button')
	];

	allButtons.forEach((btn) => {
		btn.classList.remove('in_range');
		btn.classList.remove('range_start');
		btn.classList.remove('range_end');
	});


	// 2. 이번 달 날짜 버튼 확인
	const thisButtons = thisDateGrid.querySelectorAll('button');

	thisButtons.forEach((btn) => {
		const day = Number(btn.textContent);
		const checkDate = new Date(currentYear, currentMonth - 1, day);

		if (checkDate.getTime() === startDate.getTime()) {
			btn.classList.add('range_start');
		}

		if (checkDate > startDate && checkDate < endDate) {
			btn.classList.add('in_range');
		}
		if (checkDate.getTime() === endDate.getTime()) {
			btn.classList.add('range_end');
		}
	});


	// 3. 다음 달 날짜 버튼 확인
	const nextButtons = nextDateGrid.querySelectorAll('button');

	nextButtons.forEach((btn) => {
		const day = Number(btn.textContent);
		const checkDate = new Date(nextYear, nextMonthNum - 1, day);

		if (checkDate.getTime() === startDate.getTime()) {
			btn.classList.add('range_start');
		}

		if (checkDate > startDate && checkDate < endDate) {
			btn.classList.add('in_range');
		}
		if (checkDate.getTime() === endDate.getTime()) {
			btn.classList.add('range_end');
		}
	});


}


/* guest */
const guestPanel = document.querySelector('.guest_panel');

const guestItems = document.querySelectorAll('.guest_list .guest_item:not(:first-child)');

const adultCount = guestItems[0].querySelector('.count');
const childCount = guestItems[1].querySelector('.count');
const infantCount = guestItems[2].querySelector('.count');
const guestWarning = document.querySelector('.guest_warning');
let savedGuestCounts = [];
const guestCancel = guestPanel.querySelector('.cancel');
const guestConfirm = guestPanel.querySelector('.confirm');

const guestInfoCounts = guestInfo.querySelectorAll('span')


guestInfo.addEventListener('click', () => {
	if (guestPanelWrap.style.height === '200px') {
		guestPanelWrap.style.height = '0px';
	} else {
		guestPanelWrap.style.height = '200px';
		calendarWrap.style.height = '0px';

		savedGuestCounts = [];

		guestItems.forEach((item) => {
			const count = item.querySelector('.count');
			savedGuestCounts.push(Number(count.textContent))
		})

	}
});


guestItems.forEach((item) => {
	const minus = item.querySelector('.minus');
	const plus = item.querySelector('.plus');
	const title = item.querySelector('strong').textContent;
	const count = item.querySelector('.count');

	plus.addEventListener('click', () => {
		let num = Number(count.textContent);
		if (title === '성인' && num >= 4) {
			guestWarning.textContent = '성인은 최대 4명까지 선택할 수 있습니다.';
			return;
		}

		if (title === '유아' && num >= 4) {
			guestWarning.textContent = '유아는 4명까지 선택할 수 있습니다.';
			return;
		}

		if (title === '성인' || title === '어린이' || title === '유아') {
			let total = Number(adultCount.textContent) + Number(childCount.textContent) + Number(infantCount.textContent);

			if (title !== '객실' && total >= 5) {
				guestWarning.textContent = '인원은 최대 5명까지 선택할 수 있습니다.';
				return;
			}
		}

		num++;
		count.textContent = num;
	});

	minus.addEventListener('click', () => {
		let num = Number(count.textContent);
		guestWarning.textContent = '';
		let min = 0;
		if (title === '객실' || title === '성인') {
			min = 1;
		}
		if (num > min) {
			num--;
		}
		count.textContent = num;
	})

});

guestCancel.addEventListener('click', () => {
	guestItems.forEach((item, index) => {
		const count = item.querySelector('.count');
		count.textContent = savedGuestCounts[index];
	});
	guestWarning.textContent = '';
	guestPanelWrap.style.height = '0px';
});

guestConfirm.addEventListener('click', () => {
	guestWarning.textContent = '';
	guestInfoCounts[0].textContent = `성인 ${adultCount.textContent}`;
	guestInfoCounts[1].textContent = `어린이 ${childCount.textContent}`;
	guestInfoCounts[2].textContent = `유아 ${guestItems[2].querySelector('.count').textContent}`;
	guestPanelWrap.style.height = '0px';
});
















const tabBtns = document.querySelectorAll('.tab_btn li');
const tabPanels = document.querySelectorAll('.rooms_wrap');

tabBtns.forEach((btn) => {
	btn.addEventListener('click', () => {
		// 1. 클릭한 버튼의 data-tab 값 가져오기 (예: "executive")
		const target = btn.dataset.tab;

		console.log(target);
		// 2. 모든 버튼과 이미지의 active 클래스 제거 (초기화)
		tabBtns.forEach((b) => b.classList.remove('active'));
		tabPanels.forEach((panel) => panel.classList.remove('active'));

		// 3. 클릭한 버튼에 active 추가
		btn.classList.add('active');

		// 4. 버튼의 data-tab과 같은 data-content를 가진 이미지 찾아서 active 추가
		const targetPanel = document.querySelector(`.rooms_wrap[data-contents="${target}"]`);
		if (targetPanel) {
			targetPanel.classList.add('active');
		}
	});
});



const ul = document.querySelector('.experiences');
const list = document.querySelectorAll('.experiences li');

const images = [
	'img/experiences01.jpg',
	'img/experiences02.jpg',
	'img/experiences03.jpg',
	'img/experiences04.jpg'
];

list.forEach((li, index) => {
	li.addEventListener('click', () => {
		// 1. 다른 li들만 찾아서 active 제거
		list.forEach(cactive => {
			if (cactive !== li) { // 현재 클릭된 li가 아니라면
				cactive.classList.remove('active');
			}
		});

		// 2. 현재 클릭된 li에 active 추가
		li.classList.add('active');

		// 3. ul 배경 이미지 변경
		ul.style.backgroundImage = `url('${images[index]}')`;
	});
});


// @ts-nocheck
// swiper

const photoSwiper = new Swiper('.dining_photo', {
	effect: 'fade',
	speed: 600,
	fadeEffect: { crossFade: true },
	allowTouchMove: false,
});



const swiper = new Swiper('.dining_rooms', {
	watchSlidesProgress: true,
	slidesPerView: 1.6,
	loop: true,
	spaceBetween: 100,
	speed: 600,

	// autoplay: {
	// 	delay: 2500,
	// 	disableOnInteraction: false,
	// 	pauseOnMouseEnter: true,
	// },

	scrollbar: {
		el: '.swiper-scrollbar',
		hide: false,
	},

	navigation: {
		nextEl: '.swiper-button-next',
		prevEl: '.swiper-button-prev',
	},
	on: {
		slideChange: function () {
			photoSwiper.slideTo(this.realIndex);
		}
	},
});



