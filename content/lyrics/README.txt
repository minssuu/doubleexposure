이 폴더의 가사 텍스트 파일(한 줄 = 가사 한 줄)을 곡마다 읽어 옵니다.

  never-gonna-be-alone.txt   Never Gonna Be Alone (LIM KIM)
  seo-in-guk.txt      애기야 (서인국)

- UTF-8로 저장
- 가사 한 줄 = 파일 한 줄 (보내 주신 가사 순서 그대로)
- 빈 줄은 무시되므로 절 사이를 띄워도 괜찮습니다
- 각 줄이 시작되는 시각은 content/music.js의 lyricTimes에 이미 들어 있습니다

※ 윈도우 메모장에서 저장할 때 파일 이름이 'never-gonna-be-alone.txt.txt'처럼 되어도 이제 읽힙니다.
※ 메모장 'ANSI'로 저장한 파일도 읽힙니다.
※ 파일 안에 가사가 한 줄도 없으면 '가사 준비 중'이 보입니다.

※ 같은 이름의 .js 파일(never-gonna-be-alone.js, seo-in-guk.js)은 txt 내용을 그대로 감싼 사본입니다.
  index.html을 더블클릭해서 열면 브라우저가 txt 읽기를 막기 때문에 그때 이 사본을 씁니다.
  웹(GitHub Pages)에 올리면 txt를 먼저 읽습니다.
  txt를 고쳤다면 .js 사본도 다시 만들어야 더블클릭으로 볼 때까지 반영됩니다(필요하면 말씀해 주세요).
