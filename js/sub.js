$(function () {
    $('.main-menu').mouseenter(function () {
        $('header').addClass('on')
        $('.main-menu ul').stop().fadeIn(300)
    })
    $('.main-menu').mouseleave(function () {
        $('header').removeClass('on')
        $('.main-menu ul').stop().fadeOut(200)
    })
})

$(function () {
    $(window).scroll(function () {
        console.log($(window).scrollTop())

        if ($(window).scrollTop() >= 200) {
            $('.gotop').fadeIn(200)
        } else {
            $('.gotop').fadeOut(200)
        }
    })

    $('.gotop').click(function (e) {
        e.preventDefault()
        $('html,body').stop().animate({
            scrollTop: 0
        }, 500)
    })
})

document.addEventListener('DOMContentLoaded', function () {
    const sliderContainer = document.querySelector('.slider-container');
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 2; // 중앙 슬라이드(3번)에서 시작
    const slideCount = slides.length;

    // 슬라이드 초기 위치 설정
    function arrangeSlides() {
        slides.forEach((slide, index) => {
            // 무한 슬라이드를 위해 가상 인덱스 계산
            let virtualIndex = index;
            let distanceFromCenter = virtualIndex - currentIndex;

            // 양 끝에서 무한 반복을 위한 인덱스 보정
            if (distanceFromCenter > 2) {
                virtualIndex -= slideCount;
                distanceFromCenter = virtualIndex - currentIndex;
            } else if (distanceFromCenter < -2) {
                virtualIndex += slideCount;
                distanceFromCenter = virtualIndex - currentIndex;
            }

            let scale, width, height, zIndex, opacity, xPos;

            // 중앙 슬라이드 (distanceFromCenter = 0)
            if (distanceFromCenter === 0) {
                width = 451;
                height = 824;
                scale = 1;
                zIndex = 5;
                xPos = '50%';
            }
            // 바로 옆 슬라이드 (distanceFromCenter = ±1)
            else if (Math.abs(distanceFromCenter) === 1) {
                width = 359;
                height = 653;
                scale = 359 / 451;
                zIndex = 4;
                xPos = distanceFromCenter > 0 ? '72.2%' : '27.8%';
            }
            // 가장 바깥쪽 슬라이드 (distanceFromCenter = ±2)
            else {
                width = 286;
                height = 522;
                scale = 286 / 451;
                zIndex = 3;
                xPos = distanceFromCenter > 0 ? '90%' : '10%';
            }

            slide.style.width = `${width}px`;
            slide.style.height = `${height}px`;
            slide.style.transform = `translateX(-50%) scale(${scale})`;
            slide.style.zIndex = zIndex;
            slide.style.opacity = opacity;
            slide.style.left = xPos;
        });
    }

    // 다음 슬라이드로 이동
    function goToNext() {
        currentIndex++;
        if (currentIndex >= slideCount) {
            currentIndex = 0;
        }
        arrangeSlides();
    }

    // 이전 슬라이드로 이동
    function goToPrev() {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = slideCount - 1;
        }
        arrangeSlides();
    }

    // 슬라이드 클릭 이벤트 처리
    slides.forEach(slide => {
        slide.addEventListener('click', function () {
            const index = parseInt(this.getAttribute('data-index')) - 1;

            // 클릭한 슬라이드가 현재 중앙 슬라이드의 오른쪽에 있으면 다음으로 이동
            if (index > currentIndex || (currentIndex === slideCount - 1 && index === 0)) {
                goToNext();
            }
            // 클릭한 슬라이드가 현재 중앙 슬라이드의 왼쪽에 있으면 이전으로 이동
            else if (index < currentIndex || (currentIndex === 0 && index === slideCount - 1)) {
                goToPrev();
            }
        });
    });

    // 이전 버튼 클릭 이벤트
    prevBtn.addEventListener('click', function (e) {
        e.stopPropagation(); // 버블링 방지
        goToPrev();
    });

    // 다음 버튼 클릭 이벤트
    nextBtn.addEventListener('click', function (e) {
        e.stopPropagation(); // 버블링 방지
        goToNext();
    });

    // 초기 슬라이드 배치
    arrangeSlides();
});

$(window).scroll(function () {
    console.log($(window).scrollTop());

    // GoTop 버튼 표시/숨김
    if ($(window).scrollTop() >= 200) {
        $('.gotop').fadeIn(200);
    } else {
        $('.gotop').fadeOut(200);
    }

    // 헤더 스타일 변경 (500px 이상 스크롤 시)
    if ($(window).scrollTop() >= 500) {
        $('.header').addClass('down');
    } else {
        $('.header').removeClass('down');
    }
});