// 좌표는 원본 사진 전체의 좌상단 기준 백분율입니다.
// 소품에 pages가 있으면 누를 때 크게 열립니다. book:true면 책처럼 한 장씩 넘기며 넘김 소리가 납니다.
// sound:"leather"면 열 때 가죽 표지 여는 소리가 납니다.
// back이 있으면 사진을 누를 때마다 앞면 ↔ 뒷면으로 뒤집힙니다.
window.STORY = {
  logo: "./assets/img/logo.png",
  entry: "./assets/img/entry-poster.webp",
  entryVideo: "./assets/video/entry.mp4",
  world: "./assets/img/world.webp",          // 기본 그림(소설 버튼 그림은 content/novel.js의 card)
  worldVideo: "./assets/video/world.mp4",      // 세계관 페이지 맨 위 반복 영상
  worldPoster: "./assets/img/world-poster.webp",
  playlistCovers: {jen: "./assets/img/covers/jen-playlist.webp", yujeong: "./assets/img/covers/yujeong-playlist.webp"},
  tmiCovers: {jen: "./assets/img/tmi-jen.webp", yujeong: "./assets/img/tmi-yujeong.webp"},
  // 세계관 페이지: 소설은 content/novel.js, TMI는 content/tmi.js에 들어 있습니다.
  scenes: {
    room: {
      title: "강유정의 방", cardTitle: "유정의 방", action: "언니 몰래 들어가기",
      card: "./assets/img/room-card.webp", image: "./assets/img/room.webp",
      description: "네컷사진을 붙인 벽과 책장이 보이는 유정의 방", width:1080, height:1920,
      items: [
        {id:"room-photos", name:"네컷사진", x:23, y:36, title:"유정의 인생네컷", pages:["./assets/items/yujeong-strip.webp"]},
        {id:"room-album", sound:"leather", name:"앨범", x:75, y:21, title:"유정의 앨범", book:true, pages:["./assets/items/yujeong-album-1.webp", "./assets/items/yujeong-album-2.webp"]},
        {id:"room-diary", sound:"leather", name:"일기장", x:53, y:40, title:"유정의 일기장", book:true, pages:["./assets/items/yujeong-diary-1.webp", "./assets/items/yujeong-diary-2.webp", "./assets/items/yujeong-diary-3.webp?v=2", "./assets/items/yujeong-diary-4.webp", "./assets/items/yujeong-diary-5.webp", "./assets/items/yujeong-diary-6.webp", "./assets/items/yujeong-diary-7.webp?v=2", "./assets/items/yujeong-diary-8.webp"]},
        {id:"room-phone", name:"핸드폰", x:15.5, y:58}
      ]
    },
    case: {
      title: "정현의 캐리어", cardTitle: "정현의 캐리어", action: "짐 풀어보기",
      card: "./assets/img/case-card.webp", image: "./assets/img/case.webp",
      description: "겨울옷과 소지품이 담긴 정현의 열린 여행 가방", width:1080, height:1920,
      items: [
        {id:"case-diary", sound:"leather", name:"일기장", x:23, y:64, title:"정현의 일기장", book:true, pages:["./assets/items/jen-diary-1.webp?v=2", "./assets/items/jen-diary-2.webp?v=2", "./assets/items/jen-diary-3.webp", "./assets/items/jen-diary-4.webp", "./assets/items/jen-diary-5.webp", "./assets/items/jen-diary-6.webp?v=2", "./assets/items/jen-diary-7.webp", "./assets/items/jen-diary-8.webp", "./assets/items/jen-diary-9.webp", "./assets/items/jen-diary-10.webp", "./assets/items/jen-diary-11.webp?v=2", "./assets/items/jen-diary-12.webp", "./assets/items/jen-diary-13.webp"]},
        {id:"case-phone", name:"핸드폰", x:71, y:62},
        {id:"case-photo", name:"오래된 사진", x:49, y:76, title:"오래된 사진", pages:["./assets/items/jen-old-photo.webp"], back:"./assets/items/jen-old-photo-back.webp"},
        {id:"case-passport", sound:"leather", name:"여권", x:76, y:79, title:"정현의 여권", pages:["./assets/items/jen-passport.webp"]}
      ]
    }
  }
};
