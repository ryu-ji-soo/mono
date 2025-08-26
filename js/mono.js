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

document.addEventListener('DOMContentLoaded', function () {
    const lpImage = document.getElementById('lpImage');
    const centerCircle = document.getElementById('centerCircle');
    let clickCount = 0;
    let currentRotation = 0;

    centerCircle.addEventListener('click', function () {
        clickCount++;

        // 애니메이션 초기화
        lpImage.classList.remove('rotate-animation');
        void lpImage.offsetWidth; // 리플로우 강제 실행

        // 회전 각도 설정
        if (clickCount <= 2) {
            // 첫번째, 두번째 클릭: 50도씩 회전
            currentRotation += 90;
            lpImage.style.setProperty('--start-angle', (currentRotation - 90) + 'deg');
            lpImage.style.setProperty('--end-angle', currentRotation + 'deg');
        } else {
            // 세번째 클릭: 원위치(0도)로 복귀
            currentRotation = 0;
            lpImage.style.setProperty('--start-angle', '180deg');
            lpImage.style.setProperty('--end-angle', '0deg');
            clickCount = 0; // 카운트 리셋
        }

        // 애니메이션 적용
        lpImage.classList.add('rotate-animation');
    });
});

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

$(document).ready(function () {
    $('body').css({
        'overflow': 'hidden',
        'overflow-x': 'hidden' // 가로 스크롤 방지
    });

    setTimeout(function () {
        $('.loading').fadeOut(500, function () {
            // 로딩 완료 후 overflow-x도 auto로 변경 (필요한 경우)
            $('body').css({
                'overflow': 'auto',
                'overflow-x': 'hidden' // 또는 필요에 따라 'auto'
            });
        });
    }, 2000);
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