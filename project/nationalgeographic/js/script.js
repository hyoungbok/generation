/* =========================================================
	 공통 요소
	 ========================================================= */
const header = document.querySelector('.header');
const mainVisual = document.querySelector('.main_visual');


/* =========================================================
	 01. HEADER
	 - 스크롤 50px 초과 시 배경색 변경
	 - 200px 초과 시 아래로 스크롤하면 숨김
	 - 위로 스크롤하면 다시 표시
	 ========================================================= */
let lastScrollY = window.scrollY;

function updateHeader() {
	if (!header) return;

	const currentScrollY = window.scrollY;

	// 헤더 배경색 변경
	header.classList.toggle('scrolled', currentScrollY > 50);

	// 200px 이하에서는 항상 헤더 표시
	if (currentScrollY <= 200) {
		header.classList.remove('hide');
	} else if (currentScrollY > lastScrollY) {
		// 아래로 스크롤하면 헤더 숨김
		header.classList.add('hide');
	} else if (currentScrollY < lastScrollY) {
		// 위로 스크롤하면 헤더 표시
		header.classList.remove('hide');
	}

	lastScrollY = currentScrollY;
}

window.addEventListener('scroll', updateHeader);
updateHeader();

/* =========================================================
	 02. MAIN VISUAL
	 - 이전 / 다음, 하단 바, 자동 전환
	 ========================================================= */
if (mainVisual) {
	const visualSlides = mainVisual.querySelectorAll('.visual_slide');
	const visualBarList = mainVisual.querySelector('.visual_bar_list');
	const visualCurrent = mainVisual.querySelector('.count_current');
	const visualPrevBtn = mainVisual.querySelector('.visual_prev');
	const visualNextBtn = mainVisual.querySelector('.visual_next');
	const visualScroll = mainVisual.querySelector('.visual_scroll');
	const visualTotal = mainVisual.querySelector('.count_total');
	const AUTO_DELAY = 5000;
	let visualIndex = 0;
	let visualTimer = null;
	let visualBars = [];

	if (visualTotal) {
		visualTotal.textContent = String(visualSlides.length).padStart(2, '0');
	}

	if (visualBarList) {
		visualSlides.forEach(function (slide, i) {
			const barItem = document.createElement('li');
			barItem.className = 'visual_bar_item';

			const barButton = document.createElement('button');
			barButton.type = 'button';
			barButton.className = 'visual_bar';
			barButton.setAttribute('aria-label', '슬라이드 ' + (i + 1));
			barButton.setAttribute('aria-pressed', 'false');

			barItem.appendChild(barButton);
			visualBarList.appendChild(barItem);
		});

		visualBars = visualBarList.querySelectorAll('.visual_bar_item');
	}

	function showVisual(index) {
		if (!visualSlides.length) return;
		if (index >= visualSlides.length) index = 0;
		if (index < 0) index = visualSlides.length - 1;
		visualIndex = index;

		visualSlides.forEach(function (slide, i) {
			slide.classList.toggle('active', i === index);
		});
		visualBars.forEach(function (bar, i) {
			const isActive = i === index;

			bar.classList.toggle('active', isActive);

			const button = bar.querySelector('button');
			if (button) {
				button.setAttribute('aria-pressed', String(isActive));
			}
		});
		if (visualCurrent) {
			visualCurrent.textContent = String(index + 1).padStart(2, '0');
		}
		const isLightSlide = visualSlides[index].classList.contains('is_light');
		mainVisual.classList.toggle('is_light', isLightSlide);
	}

	function startVisualTimer() {
		window.clearInterval(visualTimer);
		visualTimer = window.setInterval(function () {
			showVisual(visualIndex + 1);
		}, AUTO_DELAY);
	}

	if (visualPrevBtn) {
		visualPrevBtn.addEventListener('click', function () {
			showVisual(visualIndex - 1);
			startVisualTimer();
		});
	}
	if (visualNextBtn) {
		visualNextBtn.addEventListener('click', function () {
			showVisual(visualIndex + 1);
			startVisualTimer();
		});
	}
	visualBars.forEach(function (bar, i) {
		const button = bar.querySelector('button');
		if (button) {
			button.addEventListener('click', function () {
				showVisual(i);
				startVisualTimer();
			});
		}
	});
	if (visualScroll) {
		visualScroll.addEventListener('click', function (e) {
			e.preventDefault();
			const nextSection = mainVisual.nextElementSibling;
			if (nextSection) {
				window.scrollTo({ top: nextSection.offsetTop, behavior: 'smooth' });
			}
		});
	}

	window.setTimeout(function () {
		showVisual(0);
		startVisualTimer();
	}, 100);
}


/* =========================================================
	 스크롤 등장 효과
	 ========================================================= */
const revealItems = document.querySelectorAll('.js_reveal, .js_mask, .best_fade');
if ('IntersectionObserver' in window) {
	const revealObserver = new IntersectionObserver(function (entries) {
		entries.forEach(function (entry) {
			if (entry.isIntersecting) {
				entry.target.classList.add('is_show');
				revealObserver.unobserve(entry.target);
			}
		});
	}, { rootMargin: '0px 0px -10% 0px' });
	revealItems.forEach(function (item) {
		revealObserver.observe(item);
	});
} else {
	revealItems.forEach(function (item) {
		item.classList.add('is_show');
	});
}


/* =========================================================
	 이미지 Parallax
	 ========================================================= */
const parallaxImgs = document.querySelectorAll('.js_parallax');

function updateParallax() {
	const viewCenter = window.innerHeight / 2;

	parallaxImgs.forEach(function (img) {
		const frame = img.parentElement;
		const rect = frame.getBoundingClientRect();
		const speed = parseFloat(img.dataset.speed) || 0;
		const distance = rect.top + rect.height / 2 - viewCenter;
		const maxMove = rect.height * 0.05;
		const move = Math.max(-maxMove, Math.min(maxMove, distance * speed));

		img.style.transform = 'translateY(' + move + 'px)';
	});
}

window.addEventListener('scroll', updateParallax);
window.addEventListener('resize', updateParallax);
updateParallax();


/* =========================================================
	 06. NRN FIELD REPORT
	 - 제목이 먼저 위로 사라짐
	 - 이후 화면 중앙에서 이미지 슬라이드 진행
	 ========================================================= */

const reportSection = document.querySelector('.field_report');
const reportTop = document.querySelector('.report_top');
const reportTrack = document.querySelector('.report_track');
const reportTrackView = document.querySelector('.report_track_view');

const reportCards = reportTrack
	? Array.from(reportTrack.querySelectorAll('.report_card'))
	: [];


function updateReportTrack() {
	if (!reportSection || !reportTrack || !reportTrackView || !reportCards.length) return;

	const scrollRange = Math.max(1, reportSection.offsetHeight - window.innerHeight);
	const sectionTop = reportSection.getBoundingClientRect().top;

	const progress = Math.max(0, Math.min(1, -sectionTop / scrollRange));
	// 1. 제목이 위로 사라지는 구간
	const titleExitProgress = Math.min(1, progress / 0.18);

	if (reportTop) {
		const titleHeight = reportTop.offsetHeight;

		reportTop.style.transform = `translateY(${-titleHeight * titleExitProgress}px)`;
		reportTop.style.opacity = String(1 - titleExitProgress);
	}

	// 슬라이드 영역도 제목이 사라지는 만큼 위로 이동
	if (reportTrackView) {
		const startOffset = 200;
		const currentOffset = startOffset * (1 - titleExitProgress);

		reportTrackView.style.top = `calc(50% + ${currentOffset}px)`;
	}




	// 2. 제목이 사라진 이후 이미지 슬라이드 진행

	const slideStartProgress = 0.18;
	const slideRange = 1 - slideStartProgress;

	const slideTimelineProgress = Math.max(
		0,
		Math.min(1, (progress - slideStartProgress) / slideRange)
	);

	// 이미지 대기 및 이동 시간
	const holdDuration = 0.6;
	const transitionDuration = 1;

	const totalDuration =
		reportCards.length * holdDuration +
		(reportCards.length - 1) * transitionDuration;

	let timelineProgress = slideTimelineProgress * totalDuration;
	let slideProgress = 0;

	for (let index = 0; index < reportCards.length - 1; index++) {

		if (timelineProgress <= holdDuration) {
			slideProgress = index;
			break;
		}

		timelineProgress -= holdDuration;

		if (timelineProgress <= transitionDuration) {
			slideProgress = index + timelineProgress / transitionDuration;
			break;
		}

		timelineProgress -= transitionDuration;
		slideProgress = index + 1;
	}

	const viewWidth = reportTrackView.clientWidth;
	const centerX = viewWidth / 2;

	const activeWidth = Math.min(1400, viewWidth - 80);
	const sideWidth = Math.min(240, Math.max(180, viewWidth * 0.15));
	const travel = Math.max(700, viewWidth * 0.48);

	reportCards.forEach(function (card, index) {
		const distance = index - slideProgress;
		const absDistance = Math.abs(distance);
		const blend = Math.max(0, 1 - absDistance);

		const width = sideWidth + (activeWidth - sideWidth) * blend;
		const x = centerX + distance * travel - width / 2;
		const opacity = 0.2 + 0.8 * blend;

		card.style.width = width + 'px';
		card.style.left = x + 'px';
		card.style.opacity = String(opacity);

		card.classList.toggle('is_active', blend > 0.5);
		card.style.zIndex = String(Math.round(100 - absDistance * 10));

		const image = card.querySelector('.report_image');
		const imageHeight = 400 + 400 * blend;

		if (image) {
			image.style.height = imageHeight + 'px';
			card.style.top = (28 + (800 - imageHeight) / 2) + 'px';
		}
	});


	// 3. 슬라이드 번호 및 진행 바
	const activeIndex = Math.min(
		reportCards.length - 1,
		Math.floor(slideProgress + 0.5)
	);


}

window.addEventListener('scroll', updateReportTrack, { passive: true });
window.addEventListener('resize', updateReportTrack);

updateReportTrack();


/* =========================================================
	 08. BEST PRODUCT
	 - 8개 상품 / 한 칸씩 이동 / 드래그 및 터치 지원
	 - 자동 슬라이드 없음
	 ========================================================= */
const bestViewport = document.querySelector('.best_viewport');
const bestTrack = document.querySelector('.best_track');
const bestItems = document.querySelectorAll('.best_item');
const bestPrev = document.querySelector('.best_prev');
const bestNext = document.querySelector('.best_next');
const bestCurrent = document.querySelector('.best_current');

if (bestViewport && bestTrack && bestItems.length) {
	let bestIndex = 0;
	let dragStartX = 0;
	let dragStartTranslate = 0;
	let currentTranslate = 0;
	let isDragging = false;
	let didDrag = false;

	function getBestStep() {
		if (bestItems.length < 2) return bestItems[0].getBoundingClientRect().width;
		const first = bestItems[0].getBoundingClientRect();
		const second = bestItems[1].getBoundingClientRect();
		return second.left - first.left;
	}
	function getBestMaxIndex() {
		const maxTranslate = Math.max(0, bestTrack.scrollWidth - bestViewport.clientWidth);
		return Math.max(0, Math.floor(maxTranslate / getBestStep()));
	}
	function updateBestSlider() {
		const maxTranslate = Math.max(0, bestTrack.scrollWidth - bestViewport.clientWidth);
		currentTranslate = Math.max(-maxTranslate, Math.min(0, -bestIndex * getBestStep()));
		bestTrack.style.transform = 'translateX(' + currentTranslate + 'px)';
		if (bestCurrent) bestCurrent.textContent = String(bestIndex + 1).padStart(2, '0');
		if (bestPrev) bestPrev.disabled = bestIndex === 0;
		if (bestNext) bestNext.disabled = bestIndex >= getBestMaxIndex();
	}
	function moveBest(direction) {
		bestIndex = Math.max(0, Math.min(getBestMaxIndex(), bestIndex + direction));
		updateBestSlider();
	}
	if (bestPrev) bestPrev.addEventListener('click', function () { moveBest(-1); });
	if (bestNext) bestNext.addEventListener('click', function () { moveBest(1); });

	bestViewport.addEventListener('pointerdown', function (e) {
		if (e.pointerType === 'mouse' && e.button !== 0) return;
		isDragging = true;
		didDrag = false;
		dragStartX = e.clientX;
		dragStartTranslate = currentTranslate;
		bestTrack.classList.add('is_dragging');
		bestViewport.classList.add('is_dragging');
		bestViewport.setPointerCapture(e.pointerId);
	});
	bestViewport.addEventListener('pointermove', function (e) {
		if (!isDragging) return;
		const moveX = e.clientX - dragStartX;
		if (Math.abs(moveX) > 5) didDrag = true;
		const maxTranslate = Math.max(0, bestTrack.scrollWidth - bestViewport.clientWidth);
		currentTranslate = Math.max(-maxTranslate, Math.min(0, dragStartTranslate + moveX));
		bestTrack.style.transform = 'translateX(' + currentTranslate + 'px)';
	});
	function finishBestDrag() {
		if (!isDragging) return;
		isDragging = false;
		bestTrack.classList.remove('is_dragging');
		bestViewport.classList.remove('is_dragging');
		if (didDrag) {
			const step = getBestStep();
			bestIndex = Math.max(0, Math.min(getBestMaxIndex(), Math.round(Math.abs(currentTranslate) / step)));
			updateBestSlider();
		}
	}
	bestViewport.addEventListener('pointerup', finishBestDrag);
	bestViewport.addEventListener('pointercancel', finishBestDrag);
	bestViewport.addEventListener('lostpointercapture', finishBestDrag);
	bestViewport.addEventListener('click', function (e) {
		if (didDrag) {
			e.preventDefault();
			e.stopPropagation();
			didDrag = false;
		}
	}, true);
	window.addEventListener('resize', updateBestSlider);
	updateBestSlider();
}

/* =========================================================
	 09. CAMPAIGN BANNER
	 - 섹션 진입 시 배경 이미지 축소
	 ========================================================= */
const campaignBanner = document.querySelector('.campaign_banner');

if (campaignBanner) {
	const campaignObserver = new IntersectionObserver(function (entries) {
		entries.forEach(function (entry) {
			if (entry.isIntersecting) {
				campaignBanner.classList.add('is_zoomed');
				campaignObserver.unobserve(campaignBanner);
			}
		});
	}, {
		threshold: 0.1
	});

	campaignObserver.observe(campaignBanner);
}





/* =========================================================
	 HEADER - 서브메뉴 열기 / 닫기
	 ========================================================= */
const gnbItems = document.querySelectorAll('.gnb_item');

gnbItems.forEach(function (item) {
	const menuLink = item.querySelector('.gnb_link');
	const subMenu = item.querySelector('.sub_menu');

	if (!menuLink || !subMenu) return;

	menuLink.addEventListener('click', function (e) {
		e.preventDefault();

		const isOpen = item.classList.contains('active');

		// 모든 메뉴 닫기
		gnbItems.forEach(function (otherItem) {
			otherItem.classList.remove('active');
		});

		// 클릭한 메뉴가 닫혀 있던 경우에만 열기
		if (!isOpen) {
			item.classList.add('active');
		}
	});
});

// 메뉴 바깥을 클릭하면 서브메뉴 닫기
document.addEventListener('click', function (e) {
	if (!e.target.closest('.gnb')) {
		gnbItems.forEach(function (item) {
			item.classList.remove('active');
		});
	}
});

// ESC 키를 누르면 서브메뉴 닫기
document.addEventListener('keydown', function (e) {
	if (e.key === 'Escape') {
		gnbItems.forEach(function (item) {
			item.classList.remove('active');
		});
	}
});

// 스크롤하면 모든 서브메뉴 닫기
window.addEventListener('scroll', function () {
	gnbItems.forEach(function (item) {
		item.classList.remove('active');
	});
});


/* =========================================================
    FOOTER - 맨 위로 이동
    ========================================================= */
const topButton = document.querySelector('.top_button');

if (topButton && mainVisual) {

    function updateTopButton() {
    const visualRect = mainVisual.getBoundingClientRect();

    // MAIN VISUAL의 40% 지점 계산
    const showPoint =
        visualRect.top + window.scrollY +
        mainVisual.offsetHeight * 0.4;

    if (window.scrollY >= showPoint) {
        topButton.classList.add('is_visible');
    } else {
        topButton.classList.remove('is_visible');
    }
}

    window.addEventListener('scroll', updateTopButton, { passive: true });

    updateTopButton();

    topButton.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}