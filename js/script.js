$(function () {
  // ✅ 메뉴 열기
  $('.btn_toggle').on('click', function () {
    $('.gnb').addClass('active');
    $('body').css('overflow', 'hidden');

    // 메뉴 열릴 때도 첫 번째 main_menu 기준으로 초기화
    $('.main_menu').removeClass('active');
    $('.sub').removeClass('active');
    $('.sub_list').removeClass('open').find('ul').hide();
    $('.sub_list .updown').text('keyboard_arrow_right');

    const $firstMain = $('.main_menu').first();
    const $firstSub = $firstMain.next('.sub');

    $firstMain.addClass('active');
    $firstSub.addClass('active');

    const $firstSubList = $firstSub.find('.sub_list').first();
    $firstSubList.addClass('open');
    $firstSubList.find('ul').show();
    $firstSubList.find('.updown').text('keyboard_arrow_down');
  });

  // ✅ 메뉴 닫기
  $('.btn_close').on('click', function () {
    $('.gnb').removeClass('active');
    $('body').css('overflow', 'auto');
  });

  // ✅ 메인 메뉴 클릭 시
  $('.main_menu').on('click', function (e) {
    e.preventDefault();

    $('.main_menu').removeClass('active');
    $('.sub').removeClass('active');
    $('.sub_list').removeClass('open').find('ul').hide();
    $('.sub_list .updown').text('keyboard_arrow_right');

    $(this).addClass('active');
    const $currentSub = $(this).next('.sub');
    $currentSub.addClass('active');

    // 여기 핵심!! ▶︎ 해당 메뉴의 첫 번째 sub_list만 자동으로 열어줌
    const $firstList = $currentSub.find('.sub_list').first();
    $firstList.addClass('open');
    $firstList.find('ul').show();
    $firstList.find('.updown').text('keyboard_arrow_down');
  });

  // ✅ 서브 리스트 클릭 시 토글
  $('.sub_list > a').on('click', function (e) {
    e.preventDefault();

    const $parent = $(this).parent();
    const $icon = $(this).find('.updown');

    $('.sub_list').removeClass('open')
      .find('ul').slideUp()
      .end().find('.updown').text('keyboard_arrow_right');

    // 현재 클릭한 서브리스트만 열기
    $parent.addClass('open');
    $parent.find('ul').slideDown();
    $icon.text('keyboard_arrow_down');
  });

  
  function checkAndRedirect() {
    const fromCode = document.querySelector('.label_from_en').innerText.trim();
    const toCode = document.querySelector('.label_to_en').innerText.trim();

    if (fromCode !== 'From' && toCode !== 'To') {
      const url = `/search?from=${encodeURIComponent(fromCode)}&to=${encodeURIComponent(toCode)}`;
      window.location.href = url;
    }
  }



  // 팝업 열기 이벤트
  document.querySelector('.open_departure_popup').addEventListener('click', () => {
    document.querySelector('.popup_search_departure').classList.add('active');
  });

  document.querySelector('.open_arrival_popup').addEventListener('click', () => {
    document.querySelector('.popup_search_arrival').classList.add('active');
  });

  // 팝업 닫기 버튼들 처리
  document.querySelectorAll('.btn_popup_close').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.popup').classList.remove('active');
    });
  });


  // 출발지 선택
  document.querySelector('.popup_search_departure .submit').addEventListener('click', e => {
    e.preventDefault();

    const selectedOption = document.querySelector('#choice_view_all_departure').selectedOptions[0];
    const fullText = selectedOption.text; // 예: "인천(ICN)"

    const match = fullText.match(/(.+)\((.+)\)/);
    if (!match) return;

    const [city, code] = match.slice(1);

    const labelKo = document.querySelector('.label_from_ko');
    const labelEn = document.querySelector('.label_from_en');

    labelKo.innerText = city;
    labelEn.innerText = code;

    // 글씨 색상 변경
    labelKo.style.color = '#333';
    labelEn.style.color = '#333';

    // ⛔ 도착지 select에서 같은 optgroup 내 옵션 모두 비활성화
    const selectedOptGroup = selectedOption.closest('optgroup').label;
    const arrivalSelect = document.querySelector('#choice_view_all_arrival');

    [...arrivalSelect.options].forEach(option => {
      option.disabled = false; // 초기화
      if (option.closest('optgroup')?.label === selectedOptGroup) {
        option.disabled = true;
      }
    });

    document.querySelector('.popup_search_departure').classList.remove('active');
    checkAndRedirect(); // 출발지 선택 후 이동 체크
  });

  // 도착지 선택
  document.querySelector('.popup_search_arrival .submit').addEventListener('click', e => {
    e.preventDefault();

    const selectedOption = document.querySelector('#choice_view_all_arrival').selectedOptions[0];
    const fullText = selectedOption.text;

    const match = fullText.match(/(.+)\((.+)\)/);
    if (!match) return;

    const [city, code] = match.slice(1);

    const labelKo = document.querySelector('.label_to_ko');
    const labelEn = document.querySelector('.label_to_en');

    labelKo.innerText = city;
    labelEn.innerText = code;

    labelKo.style.color = '#333';
    labelEn.style.color = '#333';

    // ⛔ 출발지 select에서 같은 optgroup 내 옵션 모두 비활성화
    const selectedOptGroup = selectedOption.closest('optgroup').label;
    const departureSelect = document.querySelector('#choice_view_all_departure');

    [...departureSelect.options].forEach(option => {
      option.disabled = false;
      if (option.closest('optgroup')?.label === selectedOptGroup) {
        option.disabled = true;
      }
    });

    document.querySelector('.popup_search_arrival').classList.remove('active');
    checkAndRedirect(); // 출발지 선택 후 이동 체크
  });

  function checkAndRedirect() {
    const fromCode = document.querySelector('.label_from_en').innerText.trim();
    const toCode = document.querySelector('.label_to_en').innerText.trim();

    if (fromCode !== 'From' && toCode !== 'To') {
      const url = `/search?from=${encodeURIComponent(fromCode)}&to=${encodeURIComponent(toCode)}`;
      window.location.href = url;
    }
  }

  // 바꾸기 버튼 기능
 const swapBtn = document.querySelector('.btn_placeChange');
  if (swapBtn) {
    swapBtn.addEventListener('click', () => {
      const fromKoEl = document.querySelector('.label_from_ko');
      const fromEnEl = document.querySelector('.label_from_en');
      const toKoEl = document.querySelector('.label_to_ko');
      const toEnEl = document.querySelector('.label_to_en');

      const fromKo = fromKoEl.innerText;
      const fromEn = fromEnEl.innerText;
      const toKo = toKoEl.innerText;
      const toEn = toEnEl.innerText;

      const isFromSelected = fromEn !== 'From';
      const isToSelected = toEn !== 'To';

      if (!isFromSelected && !isToSelected) return; // 둘 다 선택 안됐으면 무시

      // --- 바꾸기 로직 ---
      if (isFromSelected && isToSelected) {
        // 둘 다 선택: 서로 교환
        fromKoEl.innerText = toKo;
        fromEnEl.innerText = toEn;
        toKoEl.innerText = fromKo;
        toEnEl.innerText = fromEn;

        // 색상 유지
        fromKoEl.style.color = '#333';
        fromEnEl.style.color = '#333';
        toKoEl.style.color = '#333';
        toEnEl.style.color = '#333';

        checkAndRedirect();
      } else if (isFromSelected && !isToSelected) {
        // 출발지만 선택 → 출발 → 도착 으로 이동
        toKoEl.innerText = fromKo;
        toEnEl.innerText = fromEn;
        fromKoEl.innerText = '출발지';
        fromEnEl.innerText = 'From';

        // 색상 조정
        fromKoEl.style.color = ''; // 초기화
        fromEnEl.style.color = '';
        toKoEl.style.color = '#333';
        toEnEl.style.color = '#333';
      } else if (!isFromSelected && isToSelected) {
        // 도착지만 선택 → 도착 → 출발 으로 이동
        fromKoEl.innerText = toKo;
        fromEnEl.innerText = toEn;
        toKoEl.innerText = '도착지';
        toEnEl.innerText = 'To';

        // 색상 조정
        toKoEl.style.color = ''; // 초기화
        toEnEl.style.color = '';
        fromKoEl.style.color = '#333';
        fromEnEl.style.color = '#333';
      }
    });
  }

});