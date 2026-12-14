# 한승주 홈페이지 (hansmusic.store) v2

기타리스트 한승주 큐레이션 홈페이지. 별도 빌드 없이 HTML 파일 그대로 GitHub Pages로 배포됩니다.

## 새 활동(아카이브) 올리는 법
1. 사이트 주소 뒤에 `/admin.html` 을 열어 칸을 채우고 **코드 만들기 → 복사하기**
2. 이 저장소에서 `data/archive.js` 파일을 열고 연필(✏️) 버튼으로 편집
3. `window.ARCHIVE = [` 바로 아랫줄에 붙여 넣고 **Commit changes**
4. 사진이 있으면 `images` 폴더에서 **Add file → Upload files** 로 올리기 (파일명은 영문·숫자 권장)
5. 1~2분 뒤 사이트에 반영됩니다.

## 파일 구성
| 파일 | 역할 |
|---|---|
| `index.html` | 홈페이지 본문·디자인 |
| `data/archive.js` | 공연 활동 아카이브 목록, 대표 쇼츠/M/V 지정 |
| `admin.html` | 아카이브 항목 코드 만들기 도우미 |
| `images/` | 사진 |
