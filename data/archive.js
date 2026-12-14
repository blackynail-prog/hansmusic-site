/* =========================================================
   한승주 공연 활동 아카이브 데이터
   ---------------------------------------------------------
   새 활동을 올릴 때는 아래 ARCHIVE 목록 맨 위에 항목 하나를
   복사해서 붙여 넣고 내용만 바꾸면 됩니다.
   (admin.html 을 열면 입력 폼으로 이 코드를 만들어 줍니다)

   항목 형식
   {
     date:  "2025-05-17",        // 날짜 (모르면 "2025" 또는 "2025-05")
     type:  "공연",               // 공연 · 페스티벌 · 세션 · 영상 · 레슨 중 하나
     title: "공연 제목",
     place: "공연장 / 지역",      // 없으면 ""
     text:  "한두 줄 설명",
     photos: ["images/사진파일.jpg"],   // 여러 장 가능, 없으면 []
     youtube: "영상ID",           // 유튜브 주소의 ID 부분, 없으면 ""
     shorts: true,                // 쇼츠(세로 영상)이면 true
     link:  "https://..."         // 관련 링크(인스타 게시물 등), 없으면 ""
   },
   ========================================================= */

window.SITE = {
  // 사진 기본 위치 (images 폴더)
  imgBase: "images/",
  // 메인 '최신 영상'에 고정할 유튜브 쇼츠
  featuredShorts: "ZyCbU-0whbw",
  // 더크로스 공식 M/V
  featuredMV: "I1zMUVwS_NI"
};

window.ARCHIVE = [
  {
    date: "2026",
    type: "영상",
    title: "Force Your Hands · 더크로스 밴드",
    place: "",
    text: "더크로스 밴드와 함께한 무대의 기타 연주. (날짜·장소 확인 필요)",
    photos: [],
    youtube: "ZyCbU-0whbw",
    shorts: true,
    link: "https://youtube.com/shorts/ZyCbU-0whbw"
  },
  {
    date: "2024",
    type: "세션",
    title: "더크로스 「난장이가 쏘아 올린 작은 공」 공식 M/V 세션",
    place: "",
    text: "더크로스 공식 뮤직비디오에 세션 기타리스트로 참여.",
    photos: [],
    youtube: "I1zMUVwS_NI",
    shorts: false,
    link: ""
  },
  {
    date: "2024",
    type: "레슨",
    title: "한스상계악기 오픈",
    place: "서울 노원구 상계동",
    text: "레슨, 수리, 공연이 하나로 모인 공간. 수강생을 무대 위로 올리는 것이 목표.",
    photos: [],
    youtube: "",
    shorts: false,
    link: ""
  },
  {
    date: "2023",
    type: "페스티벌",
    title: "대전인디음악축제(InDMF) 메인 무대",
    place: "대전",
    text: "Marshall 앰프 위 헤드뱅잉 솔로, Pearl 드럼과 함께한 풀밴드 퍼포먼스.",
    photos: ["img_nM6L4hGc.jpg", "img_j8kTzAVY.jpg", "img_kLjVJ3JS.jpg"],
    youtube: "",
    shorts: false,
    link: ""
  },
  {
    date: "2020",
    type: "영상",
    title: "유튜브 채널 '한승주-불타는기타' 개설",
    place: "",
    text: "커버곡과 레슨 영상 공유 시작. 레슨도 함께 시작.",
    photos: [],
    youtube: "",
    shorts: false,
    link: "https://www.youtube.com/@flaming-guitar"
  },
  {
    date: "2019",
    type: "공연",
    title: "클럽 정기 공연 레귤러",
    place: "",
    text: "JBL 스피커가 가득한 클럽 무대의 레귤러. 헤드뱅잉과 다이브.",
    photos: ["img_LsG5mrgO.jpg", "img_8R8aTr9W.jpg", "img_L7q6w024.jpg"],
    youtube: "",
    shorts: false,
    link: ""
  },
  {
    date: "2017",
    type: "공연",
    title: "밴드 첫 클럽 무대",
    place: "",
    text: "그린 라이트 아래, 처음으로 밴드로서 오른 클럽 무대.",
    photos: ["img_QtpCzxPm.jpg", "img_8nx9iGlD.jpg"],
    youtube: "",
    shorts: false,
    link: ""
  },
  {
    date: "2014",
    type: "공연",
    title: "첫 기타, 첫 무대",
    place: "",
    text: "노란 기타 하나를 들고 처음 무대에 오른 날.",
    photos: ["img_W7oNaV1w.jpg"],
    youtube: "",
    shorts: false,
    link: ""
  }
];
