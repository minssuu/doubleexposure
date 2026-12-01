/* ─────────────────────────────────────────────────────────────
   인물 핸드폰 내용

   키 이름(room-phone, case-phone)은 scenes.js의 소품 id와 같아야 합니다.
   지금 들어 있는 대화·통화·사진은 모양 확인용 예시입니다. 그대로 덮어 쓰세요.

   ▸ 대화 쓰는 법 (chats, threads의 script)
     --- 2026년 1월 3일 토요일          날짜 구분선
     > 오후 10:14 | 응 먹었어            내가 보낸 말
     < 오후 10:10 | 밥은 먹었니          상대가 보낸 말 (보낸 사람 = 대화방 이름)
     < [민지] 오후 3:12 | 야 뭐해        단톡방에서 보낸 사람 지정
     + 두 번째 줄                         바로 위 말풍선에 줄바꿈해서 이어 붙이기
     > 오후 3:20 | [사진] ./assets/img/파일.webp   사진 말풍선 (경로 없이 [사진]만 쓰면 빈 사진)
     > 11:23 AM | [story] ./assets/img/파일.webp  인스타 스토리 답장 미리보기
     = 박성민 님을 차단했습니다.         가운데 회색 안내 문구 (차단·입장 등)
     시간은 생략해도 됩니다:  > | 응

   ▸ 대화방 옵션
     name      대화방 이름(=상대 이름)
     avatar    프로필 사진 경로 (없으면 기본 프로필)
     members   단톡방 인원수 (1:1이면 생략)
     unread    목록에 뜨는 안 읽은 메시지 수
     seen      false면 상대가 아직 안 읽은 상태 (카톡 '1', 인스타 Seen 숨김, 메시지 '전송됨')
     listTime  목록에 보일 시간 (없으면 마지막 메시지 시간) 예: "어제", "1월 3일"
     pinned    true면 목록 맨 위 고정

   ▸ 기타
     passcodeHint  암호 화면 '힌트'를 누르면 4초 동안 뜨는 문구
     widget        {top, big, title, lines} 홈화면 달력 위젯 글자
     disabledApps  ["phone","messages"]처럼 눌러도 안 열리게 할 앱

   ▸ 통화기록 calls
     { name, kind:"in" | "out" | "missed", time, label, count, date, entries:[{clock, kind, duration}], audio, seconds, seen, number,
       subs:[{t:시작 초, who:"말한 사람", text:"대사", whoKo, textKo}] }  ← subs가 있으면 녹음 플레이어 아래 자막

   ▸ 사진첩 photos
     { title:"제목", src:"크게 볼 이미지", thumb:"목록용 작은 이미지", download:"저장용 원본", file:"저장될 파일 이름" }
     src 없이 tone:["#색1","#색2"]만 주면 흐린 예시 사진

   ▸ 배경
     lockWallpaper  잠금화면 이미지 / wallpaper  홈화면 이미지 (1170×2532 권장)
   ───────────────────────────────────────────────────────────── */
window.PHONES = {
  "room-phone": {
    owner: "강유정",
    locale: "ko",              // 화면 언어: "ko" 한국어 / "en" 영어
    passcode: "1109",          // 네 자리 암호. 없애려면 null
    passcodeHint: "우리 애기 가족된 날",   // 암호 화면 '힌트'를 누르면 잠깐 뜨는 문구
    time: "8:57",              // 잠금화면·상단 시각 고정 (실제 시각이면 null)
    date: "12월 24일 월요일",
    battery: 34,
    lockWallpaper: "./assets/phone/yujeong-lock.webp",   // 잠금화면 배경
    wallpaper: "./assets/phone/yujeong-home.webp",       // 홈화면 배경 (없으면 기본 그라데이션)
    wallpaperTone: ["#2b1b3f", "#a93a86", "#2aa9a5"],
    widget: {top: "2018년", big: "12월 24일", title: "내일", lines: ["성당 미사"]},
    disabledApps: ["messages"],   // 눌러도 열리지 않는 앱
    extraApps: ["radar"],      // 홈화면에 더 들어가는 앱
    // 레이더: 커뮤니티 앱. posts=커뮤니티 글, dms=1:1 대화(me:true가 유정), myPosts=내 정보 탭의 작성한 글(private:true면 '나만 보기')
    // 본문/댓글에서 **굵게** 쓰면 굵은 글씨. 댓글 op:true면 '글쓴이' 표시, nick이 null이면 글쓴이 이름으로.
    radar: {
      "name": "레이더",
      "me": {
        "nick": "깜빡이켰음",
        "age": "28",
        "region": "경기",
        "avatar": "./assets/phone/radar/me.webp",
        "intro": "말 편하게 거세요 저도 편하게 함"
      },
      "avatars": {
        "필름한통": "./assets/phone/radar/film.webp",
        "옥상달빛": "./assets/phone/radar/rooftop.webp",
        "깜빡이켰음": "./assets/phone/radar/me.webp"
      },
      "posts": [
        {
          "cat": "벙개",
          "title": "합정 지금 전 먹을 사람 한 명만 더",
          "author": "김치전뒤집개",
          "time": "12.24 오후 7:12",
          "body": [
            "지금 둘인데 둘 다 굴전도 먹고 싶고 감자전도 먹고 싶어서 사람 구함ㅋㅋㅋ 20후~30초고 술 안 마셔도 됨. 대신 굴은 먹어야 돼 그게 지금 제일 급함"
          ],
          "comments": [
            {
              "nick": "망원세입자",
              "op": false,
              "text": "저 15분 컷인데 굴 저 혼자 다 먹어도 됨?"
            },
            {
              "nick": "김치전뒤집개",
              "op": true,
              "text": "님 때문에 감자전까지 시켰어요 꼭 오셔야 됨"
            },
            {
              "nick": "망원세입자",
              "op": false,
              "text": "아 ㅁㅊ 옷 입는 중이요ㅋㅋㅋㅋ"
            }
          ]
        },
        {
          "cat": "고민",
          "title": "애인이 회사 사람 마주치자마자 내 손 놨거든",
          "author": "익명",
          "time": "12.24 오후 6:48",
          "body": [
            "나도 회사에선 벽장이라 그건 이해함. 근데 그분 가고 나서도 계속 따로 걸었어. 나중에 여친이 야 너 왜 이렇게 뒤에서 와? 하는데 거기다 대고 뭐라 그래 니가 나 놓고 갔잖아 이래? 걍 신발 불편하다 했음. 어제 일인데 오늘 말 꺼내도 되냐"
          ],
          "comments": [
            {
              "nick": "두부반모",
              "op": false,
              "text": "ㅇㅇ 꺼내. 여친은 지금 진짜 니 신발이 불편한 줄만 알잖아"
            },
            {
              "nick": "익명",
              "op": true,
              "text": "방금 발 괜찮냐고 톡 옴..... 얘기하고 올게"
            }
          ]
        },
        {
          "cat": "구인",
          "title": "성수 토요일 오전 풋살 / 두 분 구해요",
          "author": "왼발만써요",
          "time": "12.23 오후 9:05",
          "body": [
            "경험 없어도 됨 진짜임. 골 먹혔다고 인상 쓰는 분만 아니면 돼요 저번에 한 분 그러셔서 분위기 개싸해졌었음ㅠ 끝나고 밥은 먹고 싶은 사람만 먹고 감"
          ],
          "comments": [
            {
              "nick": "깜빡이켰음",
              "op": false,
              "text": "보통 뭐 먹는데요"
            },
            {
              "nick": "왼발만써요",
              "op": true,
              "text": "지난주는 국밥이요. 참여하시게요?"
            },
            {
              "nick": "깜빡이켰음",
              "op": false,
              "text": "국밥은요"
            },
            {
              "nick": "왼발만써요",
              "op": true,
              "text": "아 공을 차시라고요ㅠ"
            }
          ]
        },
        {
          "cat": "썸",
          "title": "나 좋아하는 언니한테 개쪽팔리는 짓 함",
          "author": "탈퇴각",
          "time": "12.23 오후 4:31",
          "body": [
            "어제 둘이 술 먹다가 큰맘 먹고 언니 혹시 여자 만나본 적 있어요? 물어봤거든. 언니가 응 있는데 너는? 하길래 네 저도요 감사합니다 함. 감사합니다는 시발 왜 나온 거지 나 알바 끝난 지 네 시간이 지났는데"
          ],
          "comments": [
            {
              "nick": "찐만두",
              "op": false,
              "text": "그래서 언니가 뭐랬는데"
            },
            {
              "nick": "탈퇴각",
              "op": true,
              "text": "뭐가 그렇게 고마워 하면서 웃었어"
            },
            {
              "nick": "찐만두",
              "op": false,
              "text": "아니 그 좋은 대목에서 왜 글이 끝나냐고"
            }
          ]
        },
        {
          "cat": "친목",
          "title": "경기 광주 퇴근하고 코노 갈 사람 없냐",
          "author": "광주광역시아님",
          "time": "12.22 오후 8:14",
          "body": [
            "친구 구함. 애인 있는 사람도 ㄱㅊ 노래만 하고 각자 집 가도 하나도 안 서운함. 경기도 광주야 경기도. 나 저번에 어떤 분이랑 삼 일 동안 디엠하다가 약속 장소 정할 때 서로 알았어"
          ],
          "comments": [
            {
              "nick": "오포주민",
              "op": false,
              "text": "몇 년생이세요?"
            },
            {
              "nick": "광주광역시아님",
              "op": true,
              "text": "90이요 버즈 노래 전주 나오면 일어나야 되는 나이"
            },
            {
              "nick": "오포주민",
              "op": false,
              "text": "아 저 92인데 앉아 있어도 되죠"
            }
          ]
        },
        {
          "cat": "연애",
          "title": "여친 친구 만났는데 전애인이래;",
          "author": "익명",
          "time": "12.22 오후 2:26",
          "body": [
            "전애인이랑 친구로 지내는 거 자체는 ㄱㅊ은데 나한테 미리 귀띔은 해 줘야 되는 거 아님? 그것도 모르고 내가 “두 분은 어쩌다 친해지셨어요ㅎㅎ” 했다고. 심지어 그분이 어... 앱에서... 하시는데 내가 아 두 분도 여기서 친구 구하셨어요? 함. 집 와서 이불 참 ㅅㅂ"
          ],
          "comments": [
            {
              "nick": "빵끝부분",
              "op": false,
              "text": "제발 애인분 중간에 들어와서 말 좀 끊어 주시라고요"
            },
            {
              "nick": "익명",
              "op": true,
              "text": "걔 메뉴판 보고 있었어. 거기 안주 이름 이제 다 외웠을걸"
            }
          ]
        },
        {
          "cat": "구인",
          "title": "종로 독서모임 한 분 충원해요",
          "author": "책등",
          "time": "12.21 오후 10:02",
          "body": [
            "월 1회 일요일 오후 / 현재 네 명 / 20대 후반~30대 초반. 책 다 못 읽고 오셔도 돼요. 근데 결말 스포하지 말아 달라고 하시면 저희가 할 말이 없어져요... 이거 왜 적었냐면 실제로 있었던 일이라"
          ],
          "comments": [
            {
              "nick": "도서연체중",
              "op": false,
              "text": "언니 이거 굳이 써야 됐어?"
            },
            {
              "nick": "책등",
              "op": true,
              "text": "니가 여기서 티만 안 냈어도 아무도 몰랐어"
            }
          ]
        },
        {
          "cat": "잡담",
          "title": "여친이랑 같은 미용실 다니는데 얘 진짜 짜증남ㅋㅋ",
          "author": "귀밑삼센치",
          "time": "12.21 오후 5:43",
          "body": [
            "쌤이 나보고 크리스마스에 남친이랑 어디 안 가냐길래 남친 없다고 했더니 옆자리에서 염색약 바르던 내 여친이 “아 진짜 없으세요?” ㅇㅈㄹ함. 거울로 째려봤더니 잡지 펴더라. 잡지가 거꾸로임"
          ],
          "comments": [
            {
              "nick": "버터링",
              "op": false,
              "text": "그래서 크리스마스에 어디 가는데"
            },
            {
              "nick": "귀밑삼센치",
              "op": true,
              "text": "쟤 뿌염 다시 하러 감. 색 안 나옴. 꼴좋다"
            }
          ]
        },
        {
          "cat": "첫오프",
          "title": "서로 검은 롱패딩이라고만 하고 강남역에서 만나기로 한 두 여성",
          "author": "따아주세요",
          "time": "12.20 오후 6:51",
          "body": [
            "누가 우리 좀 찾아 줘라 나 지금 모르는 분이랑 두 번 눈인사함"
          ],
          "comments": [
            {
              "nick": "겨울잠",
              "op": false,
              "text": "전화를 해 바보야ㅋㅋㅋㅋ"
            },
            {
              "nick": "따아주세요",
              "op": true,
              "text": "했는데 바로 뒤에서 여보세요 들림 아 개민망해"
            },
            {
              "nick": "겨울잠",
              "op": false,
              "text": "찾았으면 폰 넣으라고 지금 이거 답글 달 때냐"
            }
          ]
        },
        {
          "cat": "잡담",
          "title": "엄마한테 주말마다 오는 언니 내 여친이라고 했음",
          "author": "귤껍질",
          "time": "12.19 오후 11:37",
          "body": [
            "김장하다가 말함. 타이밍 좀 이상하긴 한데 또 친구 온다고 거짓말하기 싫어서. 엄마 한참 조용하더니 걔는 굴 먹냐고 물어보더라. 일단 굴 안 넣은 걸로 한 통 받아 왔어. 집 오는 내내 무슨 말 더 해야 되나 했는데 집 도착했냐고 평소처럼 전화 왔음. 오늘은 그냥 잘 자려고"
          ],
          "comments": [
            {
              "nick": "초록뚜껑",
              "op": false,
              "text": "고생했다 진짜. 잘 자"
            },
            {
              "nick": "귤껍질",
              "op": true,
              "text": "고마워. 엄마가 방금 김치 밖에 두지 말고 얼른 냉장고 넣으래서 도로 일어남ㅎㅎ"
            }
          ]
        }
      ],
      "dms": [
        {
          "nick": "필름한통",
          "date": "2018.09.08",
          "messages": [
            {
              "me": false,
              "text": "유정 씨 저 내일 만나기 전에 하나만 물어봐도 돼요?"
            },
            {
              "me": true,
              "text": "네 애인 없어요"
            },
            {
              "me": false,
              "text": "아니 차 갖고 오시냐구요ㅋㅋㅋ 거기 주차 안 돼서"
            },
            {
              "me": true,
              "text": "아"
            },
            {
              "me": true,
              "text": "애인도 없고 주차할 데도 없고"
            },
            {
              "me": false,
              "text": "ㅋㅋㅋㅋㅋㅋㅋㅋ 역 앞에 대고 제 차로 갈까요?"
            },
            {
              "me": true,
              "text": "그럼 저야 좋죠. 대신 커피 제가 살게요"
            },
            {
              "me": false,
              "text": "넹ㅎㅎ 저 앱에서 오프 첨이라 혹시 사진이랑 쫌 달라도 놀라지 마세요"
            },
            {
              "me": true,
              "text": "저도 프사랑 실물 달라요"
            },
            {
              "me": false,
              "text": "유정 씨 프사 사이드미러잖아요"
            },
            {
              "me": true,
              "text": "그니까요 내일 사람이 나가도 놀라지 말라고"
            },
            {
              "me": false,
              "text": "아 진짜 어이없어ㅋㅋ 낼 봬요"
            }
          ]
        },
        {
          "nick": "오후반차",
          "date": "2018.10.12",
          "messages": [
            {
              "me": false,
              "text": "을지로 벙 글 보고 옴 혹시 아직 구해요?"
            },
            {
              "me": true,
              "text": "넹 몇 분 걸려요?"
            },
            {
              "me": false,
              "text": "나 지금 을입 3출. 근데 진짜 딱 두 잔만 마실 건데 ㄱㅊ? 낼 출근이라"
            },
            {
              "me": true,
              "text": "완전 ㄱㅊ 저도 내일 약속 있어요. 어디로 갈까요"
            },
            {
              "me": false,
              "text": "잠만 지도 보낼게. 근데 우리 저번에도 디엠한 거 알아요?"
            },
            {
              "me": true,
              "text": "어 그래요?"
            },
            {
              "me": false,
              "text": "너 저번달에 나한테 언니 담엔 꼭 봐요 해놓고 사라졌잖아ㅋㅋㅋㅋ"
            },
            {
              "me": true,
              "text": "아 미친 떡볶이집 휴무여서 파토 난 언니?"
            },
            {
              "me": false,
              "text": "이제 기억나냐"
            },
            {
              "me": true,
              "text": "언니 기억나지. 가게 문 닫았다고 우리 약속까지 접은 게 존나 웃겼잖아"
            },
            {
              "me": false,
              "text": "나 그거 니가 나 깐 건 줄 알았는데?"
            },
            {
              "me": true,
              "text": "내가 깠으면 지금 언니 보겠다고 을지로를 뛰겠어? 창가 봐 봐"
            }
          ]
        },
        {
          "nick": "옥상달빛",
          "date": "2018.11.25",
          "messages": [
            {
              "me": false,
              "text": "잘 들어갔어? 나 물어볼 거 있는데"
            },
            {
              "me": true,
              "text": "엉 뭔데"
            },
            {
              "me": false,
              "text": "너 원래 카톡 이렇게 안 봐? 앱은 접속해 있길래 여기로 보냄"
            },
            {
              "me": true,
              "text": "아 봤어. 이따 답해야지 하고 딴짓했어 미안"
            },
            {
              "me": false,
              "text": "아냐 뭐라 하는 건 아니고ㅋㅋ 난 너 또 보고 싶은데 약속도 두 번 다 내가 잡았잖아. 나 혼자 썸 타나 싶어서"
            },
            {
              "me": true,
              "text": "솔직히 말해도 돼? 나 너랑 만나면 재밌는데 집 가서도 막 또 보고 싶고 그러진 않는 거 같아"
            },
            {
              "me": false,
              "text": "아 ㅇㅋ 무슨 말인지 알겠어"
            },
            {
              "me": true,
              "text": "내가 먼저 말했어야 했는데 괜히 너한테 묻게 했다"
            },
            {
              "me": false,
              "text": "그건 맞지 이년아 나 이거 물어보려고 씻으면서 연습함"
            },
            {
              "me": true,
              "text": "ㅋㅋㅋ 미안해 진짜"
            },
            {
              "me": false,
              "text": "그래도 담에 술집에서 보면 도망가진 마라. 친구들이랑 이번주에 또 갈 거임"
            },
            {
              "me": true,
              "text": "언니 나한테 지난번 감튀값 받아야지 어딜 도망가"
            },
            {
              "me": false,
              "text": "그건 됐고 내 라이터나 갖고 와. 니 주머니에 있어"
            },
            {
              "me": true,
              "text": "와 진짜 있네"
            }
          ]
        }
      ],
      "myPosts": [
        {
          "cat": "잡담",
          "title": "동생 너무 귀여움",
          "author": "깜빡이켰음",
          "time": "2018.12.17 오후 10:14",
          "body": [
            "우리 애기 오늘 수면양말 샀다고 굳이 내 방까지 와서 바지 걷고 한 발 들고 보여 줌ㅠ 사진 찍으라고 저러고 서 있길래 찍었더니 언니 근데 양말이 안 나왔는데? 하더라. 아 나는 니가 귀여워서 찍은 건데 양말을 왜 찍어ㅋㅋㅋㅋ 암튼 다시 찍어 줌. 지도 맘에 드는지 사진 보내 달래 하 진짜 귀여워 죽겟네"
          ],
          "comments": [
            {
              "nick": "소금빵두개",
              "op": false,
              "text": "애기 몇 살?"
            },
            {
              "nick": "깜빡이켰음",
              "op": true,
              "text": "슴여섯ㅎㅎ"
            },
            {
              "nick": "소금빵두개",
              "op": false,
              "text": "아 우리 과장님이랑 동갑이시네"
            },
            {
              "nick": "연한라떼",
              "op": false,
              "text": "그래서 양말 뭐 그려져 있었는데ㅋㅋ"
            },
            {
              "nick": "깜빡이켰음",
              "op": true,
              "text": "잠만"
            },
            {
              "nick": "깜빡이켰음",
              "op": true,
              "text": "곰이네 나도 지금 봄"
            }
          ]
        },
        {
          "cat": "고민",
          "title": "원래 여동생이 연애하는 생각하면 짜증남?",
          "author": "익명",
          "time": "2018.09.02 오전 1:08",
          "body": [
            "밥 먹다 동생이 회사에서 누구 소개받아 볼 거냐는 소리 들었다길래 나도 모르게 “싫다고 했지?”부터 나옴. 얘가 숟가락 들고 나 보더니 언니 내가 싫다고 했으면 좋겠어? 하는데 할 말이 없더라. ㅇㅇ 싫다고 했으면 좋겠거든ㅋㅋㅋㅋ 근데 그걸 면전에다 대고 어떻게 말함 나도 양심이 있지",
            "나보다 두 살 어림. 어디 가서 사람 하나 못 고를 나이도 아니고 나보다 사람 보는 눈 좋을걸 솔직히. 근데 누구 만나게 됐다고 하면 축하한다는 소리가 바로 나올진 모르겠음. 여동생 있는 사람들 원래 처음엔 좀 이래?"
          ],
          "comments": [
            {
              "nick": "장녀1",
              "op": false,
              "text": "상대방 별로면 짜증남. 근데 넌 상대방이 누군지도 모르잖아ㅋㅋㅋ"
            },
            {
              "nick": "애인있음",
              "op": false,
              "text": "우리 언니가 내 연애에 저러는데 개피곤함. 결국엔 말 안 하게 돼"
            },
            {
              "nick": "익명",
              "op": true,
              "text": "아 그건 싫은데. 나중에 얘가 친구한텐 다 말했는데 나만 몰랐다? 그게 더 빡칠 듯"
            },
            {
              "nick": "애인있음",
              "op": false,
              "text": "그럼 담엔 걍 어떤 사람인데? 하고 들어. 넌 얘가 뭐라 답했는지도 안 썼어 지금"
            },
            {
              "nick": "익명",
              "op": true,
              "text": "……그러네. 나 걔가 뭐라고 했는지 아직도 모름"
            }
          ]
        },
        {
          "cat": "익명고민",
          "title": "욕하지 말고 진지하게 들어줄 사람만...",
          "author": "익명",
          "time": "2016.12.11 오전 2:37",
          "body": [
            "이거 쓰려고 닉 가리고도 한참 있었음. 우리 집은 입양가정이고 나한테 두 살 어린 여동생이 있어. 어릴 때부터 쭉 같이 큰 내 동생이야. 밖에서 누가 물으면 걍 친동생이라 하는데 나 지금 여기다 입양 얘기부터 썼잖아. 그게 벌써 좀 내가 비겁한 것 같음.",
            "며칠 전에 집에서 둘이 맥주 마시면서 아가씨 봤거든. 보다 보면 좀 민망한 장면들 나오잖아. 보통 그럴 때 둘이 눈 마주치면 아 뭐야ㅋㅋ 하고 웃는데 걔는 영화에 엄청 집중하고 있더라. 그래서 그냥 나도 영화 보면 되는데 계속 옆얼굴만 봤어. 그러다 걔가 왜 언니? 하는데 내가 확 놀라서 화면 봄. 아무 짓도 안 했는데 들킨 것처럼.",
            "솔직히 그때 내 동생이 여자로 보였어. 이거 한 줄 쓰는데도 지웠다 썼다 네 번째임. 얘 예쁜 거야 내가 맨날 하는 소리고 길 가다 유리창 있으면 봐 봐 니 오늘 진짜 예쁘지 하고 세워서 보여 줄 때도 있는데, 그날은 예쁘단 소리를 못 하겠더라. 걔가 무슨 뜻으로 받아들일까 봐가 아니라 **내가 무슨 뜻으로 하는 말인지 내가 알아서.**",
            "걔는 암것도 몰라. 오늘도 나 귤 까니까 지 입부터 벌리고 있길래 한 쪽 넣어 줬어. 원래 이러고 살았는데 이제 와서 내가 혼자 왜 이러냐. 그냥 영화가 그래서 잠깐 헷갈린 거였으면 좋겠어. 친구한테는 차마 입이 안 떨어져서 여기다 씀. 아침에 펑할게."
          ],
          "comments": [
            {
              "nick": "익명1",
              "op": false,
              "text": "둘이 몇 살인데? 본문 읽다 그게 계속 걸려서"
            },
            {
              "nick": null,
              "op": true,
              "text": "나 26 걔 24. 둘 다 성인이야"
            },
            {
              "nick": "익명2",
              "op": false,
              "text": "솔직히 동생 입장이면 부담스럽긴 할 듯. 특히 확인해 본다고 요즘 좋아하는 사람 있냐 뭐 이런 거 자꾸 물으면... 걍 평소처럼 있어 줘"
            },
            {
              "nick": null,
              "op": true,
              "text": "ㅇㅇ 걔한테 뭘 어쩌고 싶은 건 아냐. 내일 아침에 얼굴 보고 나 혼자 어색하게 굴까 봐 그게 더 걱정임"
            },
            {
              "nick": "익명3",
              "op": false,
              "text": "나도 입양된 쪽인데 첫 문단 읽을 때 좀 걸리긴 했어. 그래도 니가 어디 가서 함부로 얘기할 사람이었으면 이 시간에 글 한 줄 갖고 네 번씩 지우진 않았겠지 싶다. 동생 개인사는 댓글에서 더 풀지 마"
            },
            {
              "nick": null,
              "op": true,
              "text": "응. 혹시 누가 알아볼 만한 거 있나 다시 읽어봤어. 그냥 지금 잠글게. 늦게까지 읽어 줘서 고마워"
            }
          ],
          "private": true
        }
      ]
    },
    notifications: [
      {app: "messenger", title: "아빵이", text: "그건 20년째 아빠가 하고 있어.", time: ""},
      {app: "phone", title: "부재중 전화", text: "어마마마", time: ""}
    ],
    messenger: {
      // 카톡 첫 탭(친구). me = 유정 프로필(누르면 크게 열림), friends = 친구 목록(눌러도 안 열림)
      // avatar 없으면 기본 프사(아빵이·어마마마·김지은·한소라는 아래 profiles 사진을 씀). background = 유정 프로필 배경
      me: {"name": "강유정", "status": "급한 건 전화ㄱ", "music": "Love On Top - Beyoncé", "avatar": "./assets/phone/profiles/yujeong.webp", "avatarFull": "./assets/phone/profiles/yujeong-full.webp", "background": "./assets/phone/profiles/yujeong-bg.webp"},
      friends: [
        {"name": "우리애기❤️", "favorite": true},
        {"name": "아빵이", "status": "건강이 최고다"},
        {"name": "어마마마", "status": "전화가 빨라요^^"},
        {"name": "김지은", "status": "서울 22~27", "music": "여행 - 볼빨간사춘기"},
        {"name": "한소라", "status": "답 없으면 자는 중"},
        {"name": "이수빈", "avatar": "./assets/phone/profiles/subin.webp", "music": "밤편지 - 아이유"},
        {"name": "최민경 대리", "avatar": "./assets/phone/profiles/minkyung.webp", "status": "12/24 연차입니다"},
        {"name": "정다희 선배", "avatar": "./assets/phone/profiles/dahee.webp", "status": "다음엔 180"},
        {"name": "은채쌤💇🏻‍♀️", "avatar": "./assets/phone/profiles/eunchae.webp", "status": "예약 문의는 문자로 부탁드려요 :)"},
        {"name": "작은고모", "avatar": "./assets/phone/profiles/gomo.webp", "status": "사진 누르면 크게 보인다 유정아"},
        {"name": "오후반차 언니", "music": "긴 꿈 - 새소년"},
        {"name": "타이어 김사장님", "status": "일요일 휴무"}
      ],
      type: "kakao",
      name: "카카오톡",
      // 프로필 사진: 대화방 이름이나 단톡방 보낸 사람 이름과 같으면 그 사진이 뜹니다.
      profiles: {
        "김지은": "./assets/phone/profiles/kim-jieun.webp",
        "한소라": "./assets/phone/profiles/han-sora.webp",
        "아빵이": "./assets/phone/profiles/appangi.webp",
        "어마마마": "./assets/phone/profiles/eomamama.webp"
      },
      chats: [
        {
          name: "강씨네 식구들", members: 4, unread: 1, listTime: "오후 8:34",
          script: `
--- 2018년 11월 21일 수요일
< [어마마마] 오후 6:12 | 오늘 저녁 갈치조림. 집에서 먹을 사람 손
< [아빵이] 오후 6:12 | 손
> 오후 6:12 | 나 오늘 약속
< [우리애기❤️] 오후 6:12 | 나 집에서 먹어 엄마
> 오후 6:12 | 몇 시에 먹는데?
< [어마마마] 오후 6:12 | 넌 약속이라며
> 오후 6:12 | 약속이 8시라 밥은 우리 애기랑 먹고 나가도 될 거 같은데
< [어마마마] 오후 6:12 | 그럼 아까는 몇 시 약속이었는데
< [우리애기❤️] 오후 6:12 | ㅋㅋㅋㅋㅋㅋㅋㅋ
< [아빵이] 오후 6:12 | 갈치 가운데 토막 하나 내 거. 미리 말했음.
> 오후 6:12 | 가운데 두 토막이지? 하나 애기 거 놔둬
< [우리애기❤️] 오후 6:12 | 언니 나 꼬리 좋아해
> 오후 6:12 | 너 가운데 거 가시 바르기 귀찮아서 꼬리 먹는 거잖아. 언니 일찍 갈게
< [아빵이] 오후 6:12 | 유정아 아빠도 가시 바르기 귀찮다
> 오후 6:12 | 아빠는 결혼 잘했잖아
< [어마마마] 오후 6:12 | 둘 다 착각하지 마라. 나도 내 것만 바른다
--- 2018년 12월 8일 토요일
< [우리애기❤️] 오후 11:17 | 혹시 아직 안 자는 사람
> 오후 11:17 | 왜
> 오후 11:17 | 어디야
> 오후 11:17 | 데리러 가?
< [우리애기❤️] 오후 11:17 | 언니 나 말 좀 하자
< [어마마마] 오후 11:17 | 말해 막내야. 쟤 지금 바지 입는다
< [우리애기❤️] 오후 11:17 | 나 집 앞 편의점인데 문 잠겼어. 나갈 때 열쇠 안 갖고 나왔나 봐
> 오후 11:17 | 아까부터 네 방 불 켜져 있길래 집에 있는 줄 알았잖아. 뭐 사러 갔는데
< [우리애기❤️] 오후 11:17 | 언니 내일 아침에 우유 없다고 할까 봐
> 오후 11:17 | 엄마 봤어? 얘가 밤 열한 시에 내 우유 사러 갔대
< [어마마마] 오후 11:17 | 봤으니까 문을 열어 줘
< [아빵이] 오후 11:17 | 내가 열었다. 둘 다 들어왔다.
--- 2018년 12월 24일 월요일
< [어마마마] 오후 8:34 | 내일 성당 가는 사람들 아홉 시 반까지 현관. 아홉 시 반에 머리 감기 시작하는 거 아님
< [아빵이] 오후 8:34 | 차에 기름 넣어 놨음. 수녀님들 드릴 과일도 실었음.
< [우리애기❤️] 오후 8:34 | 엄마 나 회색 코트 입을까 검은 거 입을까
> 오후 8:34 | 회색
< [어마마마] 오후 8:34 | 엄마 아직 있다
< [우리애기❤️] 오후 8:34 | ㅋㅋㅋㅋ 언니한텐 아까 물어봤잖아 엄마 의견도 듣자 좀
< [어마마마] 오후 8:34 | 엄마도 회색. 목도리 하고.
> 오후 8:34 | 목도리는 내가 아까 해 줬어. 코트랑 같이 걸어 놨으니까 그대로 입고 나와
< [우리애기❤️] 오후 8:34 | 응 고마워. 내일 차에서 나 언니 옆에 앉을게
> 오후 8:34 | 아빠 내일 내가 뒤에 앉아야 된대
< [아빵이] 오후 8:34 | 아빠는 20년째 운전석이야. 허락 안 받아도 돼.
> 오후 8:34 | 그게 아니고 얘가 먼저 내 옆에 앉겠다고 했다고
< [어마마마] 오후 8:34 | 그래 온 가족이 들었다. 이제 불 끄고 자라
< [우리애기❤️] 오후 8:34 | 언니 내일 깨워 줘❤️
> 오후 8:34 | 응. 너 추우니까 누워 있어. 언니가 보일러부터 올려 놓고 깨울게
< [아빵이] 오후 8:34 | 그건 20년째 아빠가 하고 있어.
`
        },
        {
          name: "우리 애기❤️", listTime: "오후 5:38",
          script: `
--- 2018년 12월 24일 월요일
> 오후 5:38 | 애기야 오늘 뭐 먹고 싶어?
< 오후 5:38 | 나 아까 빵 먹어서 아직 배 안 고파
> 오후 5:38 | 그럼 언니랑 어디 갈까? 잠깐 구경하다가 배고파지면 밥 먹자
< 오후 5:38 | 어디까지 왔는데
> 오후 5:38 | 뭐가
< 오후 5:38 | 언니 나 데리러 올 때 꼭 뭐 먹을 거냐고 먼저 묻잖아
> 오후 5:38 | 정문임
< 오후 5:38 | ㅋㅋㅋㅋㅋㅋ 추운데 왜 서 있어 안에 들어와
> 오후 5:38 | 들어가는 중. 근데 너 먹었다는 빵 혹시 그 손바닥만 한 거야?
< 오후 5:38 | 언니 손바닥보단 커
< 오후 5:38 | 근데 우리 즉석떡볶이 먹으러 갈까
> 오후 5:38 | 배 안 고프시다면서요
< 오후 5:38 | 안 고파서 볶음밥은 하나만 먹을 거야
> 오후 5:38 | 아 그럼 소식이지. 쫄면 추가하고?
< 오후 5:38 | 응ㅎㅎ 역시 언니
> 오후 5:38 | 언니밖에 없지?
< 오후 5:38 | 내 볶음밥 볶다가 하트 만드는 사람은 언니밖에 없지
> 오후 5:38 | 오늘은 그냥 동그랗게 해줄게
< 오후 5:38 | 왜 하트 해줘
> 오후 5:38 | 야 그런 건 이따 얼굴 보고 얘기해 봐
< 오후 5:38 | 뒤돌아봐 그럼
`
        },
        {
          name: "한소라", listTime: "12월 22일",
          script: `
--- 2018년 12월 22일 토요일
< 오후 3:16 | 야 크리스마스에 뭐해? 지은이도 서울 온대
< 오후 3:16 | 저녁에 셋이 한잔 ㄱ?
> 오후 3:16 | 그날은 우리 애기랑 성당 가기로 했어
> 오후 3:16 | 엄마 아빠도 같이 감. 강씨네 단체 일정이니까 찾지 마라ㅋㅋ
< 오후 3:16 | 성당을 아침에 가는데 저녁까지 널 찾지 말라고?
> 오후 3:16 | 이야 내가 아침에 가는 건 어떻게 알았지
< 오후 3:16 | 지금 알았지 이년아
> 오후 3:16 | ㅋㅋㅋㅋㅋㅋㅋㅋ
> 오후 3:16 | 저녁엔 동생이랑 둘이 놀려고 비워 둠
< 오후 3:16 | 동생도 그 사실을 아는지?
> 오후 3:16 | 아직 모르시지
< 오후 3:16 | 그럼 일단 그분한테 먼저 연락을 드려
> 오후 3:16 | ㅇㅋ 지은이 며칠까지 있대? 26일은 내가 갈게
< 오후 3:16 | 26일 됨 너 그날 동생 데려오면 동생만 앉히고 넌 보낼 거야
> 오후 3:16 | 내가 젤 잘생겼는데 나를 왜 보내
`
        },
        {
          name: "아직도 조별과제", members: 4, listTime: "12월 17일",
          script: `
--- 2018년 12월 17일 월요일
> 오후 9:38 | [사진] ./assets/phone/yujeong-home.webp
> 오후 9:38 | 우리 애기가 준 선물ㅋㅋ
< [한소라] 오후 9:38 | 아 또 지랄 시작이다
< [김지은] 오후 9:38 | 내용물이 뭔지도 안 보이는데 뭘 보라는 거야
< [이수빈] 오후 9:38 | 포스트잇 보라는 거잖아 지은아
> 오후 9:38 | 수빈이가 눈치가 있네
< [김지은] 오후 9:38 | 봤어 봤다고 언니 사랑한대 축하해 강유정
> 오후 9:38 | 하트도 쳤는데 그건 왜 빼
< [한소라] 오후 9:38 | 아 씨발 하트까지 읽어 드려야 되는 거였어?
< [이수빈] 오후 9:38 | 근데 뭐 받았는데 진짜로
> 오후 9:38 | 몰라 아직 안 깠어
< [한소라] 오후 9:38 | ?
> 오후 9:38 | 이거 열면 포스트잇 접히잖아. 떼고 열려고
< [김지은] 오후 9:38 | 야 얘 상자 받아서 저기 놓고 불 켜고 사진 찍고 우리한테 보낼 동안 선물이 뭔지도 몰랐대
> 오후 9:38 | 부러우면 부럽다고 해라 말이 길다ㅋㅋ
< [한소라] 오후 9:38 | 우리 집에도 동생 있어
> 오후 9:38 | 걔도 언니 사랑해 하고 뭐 사 와?
< [한소라] 오후 9:38 | 걔 오늘 내 카드로 치킨 시켜 먹음
> 오후 9:38 | 그럼 니가 언니 사랑해 써서 치킨무에 붙여 줘
< [한소라] 오후 9:38 | 강유정 나가
`
        },
        {
          name: "박성민", listTime: "",
          script: `
< | 야 저번에 너랑 밥 먹던 분 니 동생 맞지?
> | 어 왜
< | 동생 남친 있냐? 없으면 나 소개 좀 시켜줘 ㅋㅋ
> | 뭐래 미친놈이
< | 아 진짠데ㅋㅋ 저번부터 내 스타일이었음
> | 야 씨발 내가 지금 웃는 거 같냐?
> | 내가 밥 사준대서 인사 한번 하고 간 애를 그때부터 점찍어 놓고 있었단 소리야 지금?
< | 뭘 또 점을 찍어 그냥 맘에 들었다고
< | 나 정도면 그래도 한번 물어봐 줄 순 있잖아
> | 나 정도면?
> | 와 이 새끼 진짜 지 입으로 나 정도면 이러네
> | 니 분수를 알아 성민아 좀
> | 내가 너랑 1학년 때부터 술을 몇 번을 처먹었는데 내 동생한테 널 소개해. 내가 걔한테 뭔 죽을죄를 졌다고
< | 아 됐고 카톡 아이디나 줘 봐 내가 직접 물어보게
> | 야
> | 뭘 됐어 씨발 니가 뭘 됐대
> | 아이디를 내가 왜 줘? 걔가 너한테 지 연락처 주래?
< | 아니 동생한테 묻지도 않고 왜 니가 지랄인데
> | 어 내가 지랄하는 거야. 싫다는 사람 붙들고 아이디나 내놓으라는 새끼가 내 동생한테는 퍽이나 예의 차리겠다
> | 다른 애 통해서 물어볼 생각도 하지 마. 내 동생 얘기 꺼낼 때 친한 척 내 이름 팔지도 말고
< | 야 강유정 너 말 좀 가려서 해
> | 너는 씨발 사람 좀 가려서 찝쩍대
= 박성민 님을 차단했습니다.
`
        },
        {
          name: "서해인", seen: false, listTime: "2017. 12. 16.",
          script: `
--- 2017년 8월 12일 토요일
> 오후 2:16 | 해인아 오늘 우리 영화 내일 보면 안 돼?
< 오후 2:16 | 왜? 자리 별로야?
> 오후 2:16 | 아니 동생이 오늘 나랑 영화 보고 싶대. 얘가 먼저 보자고 하는 거 진짜 간만이라
> 오후 2:16 | 우리 건 내가 내일 좋은 자리로 다시 잡을게
< 오후 2:16 | 나 내일 할머니 생신이라고 했잖아. 그래서 오늘 보는 건데
> 오후 2:16 | 아 맞다. 미안 어떡하지
< 오후 2:16 | 동생이랑 내일 보면 되잖아?
> 오후 2:16 | 벌써 옷 입고 나왔는데 얘한테 다시 들어가라 그래?
< 오후 2:16 | ……너 나한테 물어보는 줄 알았는데 이미 나갔어?
> 오후 2:16 | 밑에만 내려왔어 아직. 화났어?
< 오후 2:16 | 됐어 보고 와. 내 표는 내가 취소할게
> 오후 2:16 | 고마워 자기야. 담주엔 내가 맛있는 거 살게 진짜루❤️
--- 2017년 9월 29일 금요일
< 오후 7:21 | 나 도착. 안쪽에 앉았어
> 오후 7:21 | 자기야 전화했는데 안 받네. 미안한데 나 오늘 집에 좀 가 봐야 될 거 같아
< 오후 7:21 | 왜 무슨 일 있어?
> 오후 7:21 | 동생이 회식에서 기분 상하는 일 있었나 봐. 언니 지금 올 수 있냐는데 목소리가 영 안 좋아서
< 오후 7:21 | 어디 아픈 건 아니고?
> 오후 7:21 | 응 걔 지금 집이야. 나랑 맥주 한잔하고 싶대
< 오후 7:21 | 유정아 나 니가 먼저 시키래서 니 거까지 시켰어
> 오후 7:21 | 아 벌써 나왔어? 내가 돈 보낼게
< 오후 7:21 | 돈 보내지 마
< 오후 7:21 | 가 봐. 대신 다음부턴 약속 있다고 말은 한번 해 봐. 그거 듣고도 와 달라면 나도 이해하지
> 오후 7:21 | 응. 미안해. 밥은 꼭 먹고 가 빈속에 술 먹지 말고
< 오후 7:21 | 둘이 먹으려고 온 데서 혼자 뭐 하러 술까지 먹어
--- 2017년 11월 3일 금요일
< 오후 8:54 | 내일 열한 시 반 기차야. 너 맨날 간당간당하게 오니까 이번엔 꼭 20분 전에 와ㅋㅋ
> 오후 8:54 | 나 그 얘기 하려고 했는데
< 오후 8:54 | 왜
> 오후 8:54 | 내일 동생이랑 패딩 보러 가기로 한 걸 까먹었어. 얘가 방금 언니 몇 시에 나갈 거냐고 물어서 기억남
< 오후 8:54 | 우리 강릉 가는 걸 까먹은 거겠지. 패딩 보러 간다는 대답을 오늘 했으면
> 오후 8:54 | 아니야 저번에 내가 월급 들어오면 사 준다고 했어. 내가 말한 건데 이제 와서 어떡해
< 오후 8:54 | 너 나한테도 바다 보러 가자고 했어. 니가 날짜 골랐고 표도 니가 끊었어
> 오후 8:54 | ……일요일에 가면 안 돼?
< 오후 8:54 | 나 일요일 근무야 유정아. 근무표 캡처해서 보낸 거 바로 위에 있어
> 오후 8:54 | 잠깐만
> 오후 9:08 | 해결했어. 걔 일요일에 가도 된대. 우리 내일 가자
< 오후 9:08 | 동생한테 뭐라고 했는데?
> 오후 9:08 | 내가 내일 너랑 기차 예매해 놨대니까 그걸 왜 지금 말하냐는데ㅋㅋ 언니 바보냐고
> 오후 9:08 | 자기야?
< 오후 9:08 | 아니 얘기가 그렇게 쉬운데 난 왜 십 분 동안 기차 취소 수수료를 찾아보고 있었나 싶어서
> 오후 9:08 | 내가 잘못했어. 내일 커피 사 들고 먼저 가 있을게. 몇 번 출구야?
--- 2017년 12월 16일 토요일
> 오후 5:47 | 해인아 오늘 저녁 우리 집 근처에서 보면 안 될까?
< 오후 5:47 | 나 벌써 니가 예약한 데 와 있는데
> 오후 5:47 | 벌써? 여섯 시 반이잖아
< 오후 5:47 | 케이크 찾아오느라. 왜 장소를 바꿔?
> 오후 5:47 | 동생이 오늘 집에 혼자 있거든. 아까 전화 와서 언니 저녁 뭐 먹냐길래 같이 먹을까 했어
> 오후 5:47 | 우리 동네 오면 내가 택시비 줄게. 셋이 맛있는 거 먹자
< 오후 5:47 | 동생이 오늘 혼자 있기 싫대?
> 오후 5:47 | 그런 얘긴 안 했는데 내가 같이 먹자니까 좋아하던데?
< 오후 5:47 | 오늘 우리 1주년인 거 알아?
> 오후 5:47 | 알지. 내가 예약했잖아 해인아
< 오후 5:47 | 그래서 일주일 전에 나한테 뭐 입을 거냐고 물어보고 창가 자리도 잡아 놓고. 동생이 저녁 뭐 먹냐고 전화 한 통 했다고 지금 나더러 거길 오란 거야?
> 오후 5:47 | 아 왜 그렇게까지 얘기해. 너 보고 싶으니까 오라는 거지
< 오후 5:47 | 보고 싶으면 니가 와. 예약 시간까지 와. 나 여기 그냥 있을게
> 오후 5:47 | 걔한테 벌써 밥하라고 했어
< 오후 5:47 | 아 씨발 그럼 니가 가서 그 밥 먹어
> 오후 5:47 | 해인아
< 오후 5:47 | 넌 진짜 끝까지 내가 갈 줄 알았구나. 내가 지금 이 케이크 다시 들고 택시 잡아서 니네 집 식탁에 앉을 줄 알았어?
> 오후 5:47 | 미안해. 내가 생각이 짧았어. 지금 전화 좀 받아 봐
< 오후 5:47 | 전화해서 뭘 하게. 니 동생 밥솥 취사 눌렀는지에 따라 내 약속이 달라지는데 내가 너랑 뭔 얘길 더 해
< 오후 5:47 | 강릉 갔을 때 아침에 니가 커피 들고 기다리고 있는 거 보고 나 진짜 좋았거든. 내가 좋아하는 거 기억해서 시럽도 반만 넣어 왔잖아. 너 원래 그런 거 잘하는 애라 내가 여태 만났어
< 오후 5:47 | 근데 씨발 내가 몇 번을 식당에 혼자 처앉아 있어야 겨우 한 번 그렇게 해 주는 거잖아. 그래 놓고 나한테 택시비를 준대. 야 내가 택시 탈 돈이 없어서 이러고 있냐?
> 오후 5:47 | 나 지금 나갈게. 이십 분이면 가. 거기 있어 줘
< 오후 5:47 | 오지 마. 나 계산하고 나왔어
< 오후 5:47 | 그리고 니 동생 핑계 좀 그만 대. 걔는 니가 약속 있다고 하면 잘 갔다 오라고 하더만. 나랑 한 약속 얘기 쏙 빼고 먼저 같이 먹자 같이 가자 해 놓고 나한텐 맨날 동생이 불렀대. 걔가 부른 것도 아니잖아 오늘은
> 오후 5:47 | 응. 오늘은 내가 먼저 그랬어. 미안해
< 오후 5:47 | 나 진짜 너 좋아했는데 이젠 니가 자기야 하고 톡 보내면 또 뭘 취소해 달라고 하나 그것부터 봐. 좆같아서 더 못 만나겠다
< 오후 5:47 | 우리 헤어져. 집 앞으로 오지 말고. 오늘만큼은 내가 오지 말라면 좀 오지 마
> 오후 6:02 | 알겠어. 안 갈게
`
        }
      ]
    },
    messages: {threads: []},
    // 통화 기록 (최신이 위). time=목록 오른쪽 표시, date=상세 화면 날짜, entries=그날 통화 내역(clock 시각, duration 통화 시간)
    // audio가 있으면 상세 화면에 '통화 녹음' 플레이어가 붙음. seen:true인 부재중은 앱 아이콘 빨간 숫자에서 빠짐.
    calls: [
      {name: "어마마마", kind: "missed", count: 2, time: "오후 7:48", label: "휴대전화", date: "2018년 12월 24일 월요일",
        entries: [{clock: "오후 7:48", kind: "missed"}, {clock: "오후 7:46", kind: "missed"}]},
      {name: "아빵이", kind: "out", time: "오후 3:20", label: "휴대전화", date: "2018년 12월 24일 월요일",
        entries: [{clock: "오후 3:20", kind: "out", duration: "1분 2초"}]},
      {name: "우리애기❤️", kind: "in", time: "오후 1:07", label: "휴대전화", date: "2018년 12월 24일 월요일",
        entries: [{clock: "오후 1:07", kind: "in", duration: "51초"}],
        audio: "./assets/audio/calls/yujeong-baby.mp3", seconds: 51},
      {name: "정다희 선배", kind: "missed", seen: true, time: "토요일", label: "휴대전화", date: "2018년 12월 22일 토요일",
        entries: [{clock: "오후 2:13", kind: "missed"}]},
      {name: "최민경 대리", kind: "in", time: "금요일", label: "휴대전화", date: "2018년 12월 21일 금요일",
        entries: [{clock: "오후 5:52", kind: "in", duration: "3분 40초"}]},
      {name: "은채쌤💇🏻‍♀️", kind: "in", time: "2018. 12. 15.", label: "휴대전화", date: "2018년 12월 15일 토요일",
        entries: [{clock: "오전 11:02", kind: "in", duration: "48초"}]},
      {name: "우리애기❤️", kind: "out", time: "2018. 12. 8.", label: "휴대전화", date: "2018년 12월 8일 토요일",
        entries: [{clock: "오후 11:18", kind: "out", duration: "41초"}]},
      {name: "작은고모", kind: "in", time: "2018. 12. 2.", label: "휴대전화", date: "2018년 12월 2일 일요일",
        entries: [{clock: "오후 7:30", kind: "in", duration: "7분 12초"}]},
      {name: "한소라", kind: "out", time: "2017. 12. 17.", label: "휴대전화", date: "2017년 12월 17일 일요일",
        entries: [{clock: "오후 11:46", kind: "out", duration: "52초"}],
        audio: "./assets/audio/calls/yujeong-sora.mp3", seconds: 52}
    ],
    photos: [
      {title:"눈물", src:"./assets/phone/gallery/yujeong-tears.webp", thumb:"./assets/phone/gallery/yujeong-tears-thumb.webp", download:"./assets/phone/gallery/yujeong-tears.jpg", file:"강유정_눈물.jpg"},
      {title:"능글맞음", src:"./assets/phone/gallery/yujeong-sly.webp", thumb:"./assets/phone/gallery/yujeong-sly-thumb.webp", download:"./assets/phone/gallery/yujeong-sly.jpg", file:"강유정_능글맞음.jpg"},
      {title:"마주칠때", src:"./assets/phone/gallery/yujeong-glance.webp", thumb:"./assets/phone/gallery/yujeong-glance-thumb.webp", download:"./assets/phone/gallery/yujeong-glance.jpg", file:"강유정_마주칠때.jpg"},
      {title:"미소", src:"./assets/phone/gallery/yujeong-smile.webp", thumb:"./assets/phone/gallery/yujeong-smile-thumb.webp", download:"./assets/phone/gallery/yujeong-smile.jpg", file:"강유정_미소.jpg"},
      {title:"부끄러움", src:"./assets/phone/gallery/yujeong-shy.webp", thumb:"./assets/phone/gallery/yujeong-shy-thumb.webp", download:"./assets/phone/gallery/yujeong-shy.jpg", file:"강유정_부끄러움.jpg"},
      {title:"분노", src:"./assets/phone/gallery/yujeong-anger.webp", thumb:"./assets/phone/gallery/yujeong-anger-thumb.webp", download:"./assets/phone/gallery/yujeong-anger.jpg", file:"강유정_분노.jpg"},
      {title:"사랑에빠짐", src:"./assets/phone/gallery/yujeong-inlove.webp", thumb:"./assets/phone/gallery/yujeong-inlove-thumb.webp", download:"./assets/phone/gallery/yujeong-inlove.jpg", file:"강유정_사랑에빠짐.jpg"},
      {title:"슬픔", src:"./assets/phone/gallery/yujeong-sad.webp", thumb:"./assets/phone/gallery/yujeong-sad-thumb.webp", download:"./assets/phone/gallery/yujeong-sad.jpg", file:"강유정_슬픔.jpg"},
      {title:"행복", src:"./assets/phone/gallery/yujeong-happy.webp", thumb:"./assets/phone/gallery/yujeong-happy-thumb.webp", download:"./assets/phone/gallery/yujeong-happy.jpg", file:"강유정_행복.jpg"},
      {title:"생각에잠김", src:"./assets/phone/gallery/yujeong-thought.webp", thumb:"./assets/phone/gallery/yujeong-thought-thumb.webp", download:"./assets/phone/gallery/yujeong-thought.jpg", file:"강유정_생각에잠김.jpg"},
      {title:"다정함", src:"./assets/phone/gallery/yujeong-tender.webp", thumb:"./assets/phone/gallery/yujeong-tender-thumb.webp", download:"./assets/phone/gallery/yujeong-tender.jpg", file:"강유정_다정함.jpg"},
      {title:"손내밀때", src:"./assets/phone/gallery/yujeong-reach.webp", thumb:"./assets/phone/gallery/yujeong-reach-thumb.webp", download:"./assets/phone/gallery/yujeong-reach.jpg", file:"강유정_손내밀때.jpg"},
      {title:"운전할때", src:"./assets/phone/gallery/yujeong-driving.webp", thumb:"./assets/phone/gallery/yujeong-driving-thumb.webp", download:"./assets/phone/gallery/yujeong-driving.jpg", file:"강유정_운전할때.jpg"},
      {title:"내려다볼때", src:"./assets/phone/gallery/yujeong-lookdown.webp", thumb:"./assets/phone/gallery/yujeong-lookdown-thumb.webp", download:"./assets/phone/gallery/yujeong-lookdown.jpg", file:"강유정_내려다볼때.jpg"},
      {title:"무표정", src:"./assets/phone/gallery/yujeong-blank.webp", thumb:"./assets/phone/gallery/yujeong-blank-thumb.webp", download:"./assets/phone/gallery/yujeong-blank.jpg", file:"강유정_무표정.jpg"},
      {title:"행복2", src:"./assets/phone/gallery/yujeong-happy2.webp", thumb:"./assets/phone/gallery/yujeong-happy2-thumb.webp", download:"./assets/phone/gallery/yujeong-happy2.jpg", file:"강유정_행복2.jpg"},
      {title:"짜증", src:"./assets/phone/gallery/yujeong-irritated.webp", thumb:"./assets/phone/gallery/yujeong-irritated-thumb.webp", download:"./assets/phone/gallery/yujeong-irritated.jpg", file:"강유정_짜증.jpg"},
      {title:"설렘", src:"./assets/phone/gallery/yujeong-flutter.webp", thumb:"./assets/phone/gallery/yujeong-flutter-thumb.webp", download:"./assets/phone/gallery/yujeong-flutter.jpg", file:"강유정_설렘.jpg"}
    ]
  },

  "case-phone": {
    owner: "이정현",
    handle: "jenny.bennett",   // 인스타그램 아이디 (DM 화면 상단)
    locale: "en",              // 처음 보이는 언어
    translatable: true,        // '번역' 버튼으로 한국어 ↔ 영어 원문 전환 (한국어 내용은 ...Ko 항목)
    passcode: null,            // 쓸어 올리면 바로 열림
    time: "8:57",              // 유정 폰과 같은 시각
    date: "Monday, December 24",
    dateKo: "12월 24일 월요일",
    battery: 71,
    lockWallpaper: "./assets/phone/jen-lock.webp",
    wallpaper: null,           // 홈화면 배경 이미지를 받으면 여기에 경로
    wallpaperTone: ["#2a2324", "#b06a47", "#4d5e7c"],
    widget: {top: "MONDAY", topKo: "월요일", big: "24", title: "Tomorrow", titleKo: "내일", lines: ["Christmas Day"], linesKo: ["크리스마스"]},
    disabledApps: [],
    extraApps: ["study"],
    // 한국어 공부 앱. ...Ko 항목은 '번역' 버튼을 눌렀을 때 보이는 한국어.
    study: {
      "name": "Hanmadi",
      "nameKo": "한마디",
      "streak": 2170,
      "goalMinutes": 15,
      "unit": {
        "no": 24,
        "ko": "편지 쓰기",
        "title": "Writing letters",
        "titleKo": "편지 쓰기",
        "lessons": 8,
        "done": 7,
        "next": "Lesson 8 · Ending a letter",
        "nextKo": "8과 · 편지 끝맺기"
      },
      "path": [
        {
          "no": 21,
          "ko": "가족",
          "title": "Family",
          "titleKo": "가족",
          "state": "done"
        },
        {
          "no": 22,
          "ko": "호칭",
          "title": "What to call people",
          "titleKo": "부르는 말",
          "sub": "언니 · 누나 · 동생",
          "state": "done"
        },
        {
          "no": 23,
          "ko": "성당에서",
          "title": "At church",
          "titleKo": "성당에서",
          "state": "done"
        },
        {
          "no": 24,
          "ko": "편지 쓰기",
          "title": "Writing letters",
          "titleKo": "편지 쓰기",
          "state": "current"
        },
        {
          "no": 25,
          "ko": "다시 만나기",
          "title": "Meeting again",
          "titleKo": "다시 만나기",
          "state": "locked"
        }
      ],
      "words": [
        {
          "ko": "언니",
          "rom": "eonni",
          "mean": "older sister (what a younger girl calls her)",
          "meanKo": "여동생이 손위 여자를 부르는 말",
          "note": "The first word she ever said.",
          "noteKo": "그 애가 제일 처음 한 말."
        },
        {
          "ko": "애기",
          "rom": "aegi",
          "mean": "baby — the way people actually say 아기",
          "meanKo": "'아기'를 말할 때 흔히 쓰는 말",
          "note": "Not 아기. I always called her 애기.",
          "noteKo": "아기 말고. 나는 늘 애기라고 불렀다."
        },
        {
          "ko": "보고 싶어",
          "rom": "bogo sipeo",
          "mean": "I miss you",
          "meanKo": "보고 싶어",
          "note": "싶어, not 십어. Again.",
          "noteKo": "십어 아니고 싶어. 또 틀림."
        },
        {
          "ko": "잘 지내지?",
          "rom": "jal jinaeji?",
          "mean": "You're doing well, right?",
          "meanKo": "잘 지내지?"
        },
        {
          "ko": "기억나?",
          "rom": "gieongna?",
          "mean": "Do you remember?",
          "meanKo": "기억나?",
          "note": "Speaking practice: 0 times.",
          "noteKo": "말하기 연습: 0회."
        },
        {
          "ko": "맨 뒷줄",
          "rom": "maen dwitjul",
          "mean": "the very back row",
          "meanKo": "가장 뒤의 줄"
        },
        {
          "ko": "동쪽",
          "rom": "dongjjok",
          "mean": "east",
          "meanKo": "동쪽",
          "note": "Morning sun.",
          "noteKo": "아침 해."
        },
        {
          "ko": "기다리다",
          "rom": "gidarida",
          "mean": "to wait",
          "meanKo": "기다리다"
        }
      ],
      "mistakes": [
        {
          "wrong": "보고 십어",
          "right": "보고 싶어",
          "mean": "I miss you",
          "meanKo": "보고 싶다는 말",
          "count": 7
        },
        {
          "wrong": "됬어",
          "right": "됐어",
          "mean": "it's done / it became",
          "meanKo": "되었어의 준말",
          "count": 5
        },
        {
          "wrong": "몇일",
          "right": "며칠",
          "mean": "how many days / what date",
          "meanKo": "날짜를 물을 때",
          "count": 4
        },
        {
          "wrong": "안되",
          "right": "안 돼",
          "mean": "no, you can't",
          "meanKo": "안 된다는 말",
          "count": 3
        },
        {
          "wrong": "설레이다",
          "right": "설레다",
          "mean": "to feel your heart flutter",
          "meanKo": "마음이 들뜨다",
          "count": 2
        }
      ]
    },
    notifications: [],
    messenger: {
      type: "instagram",
      name: "Instagram",
      // 내 프로필 탭 (앱을 열면 처음 보이는 화면). posts는 최신 글이 위. caption/captionKo, likes, date(YYYY-MM-DD)
      profile: {
        "name": "Jenny Bennett",
        "avatar": "./assets/phone/insta/avatar.webp?v=2",
        "bio": "Architect · Minneapolis",
        "bioKo": "건축가 · 미니애폴리스",
        "followers": 214,
        "following": 187,
        "posts": [
          {
            "src": "./assets/phone/insta/01-rd.webp",
            "thumb": "./assets/phone/insta/01-rd-thumb.webp",
            "date": "2018-12-07",
            "likes": 68,
            "caption": "Dad, it’s at the bottom. You’ll have to zoom in.",
            "captionKo": "아빠, 맨 아래예요. 확대해야 보일 거예요.",
            "alt": "기존 리버데일 아트센터 로비 사진. 열린 문 옆 명판 아래에 정현 이름이 작게 보임."
          },
          {
            "src": "./assets/phone/insta/02-wine.webp",
            "thumb": "./assets/phone/insta/02-wine-thumb.webp",
            "date": "2018-05-13",
            "likes": 45,
            "caption": "Found the wine Mom ordered on my 21st birthday. She still orders it. So do I.",
            "captionKo": "내 스물한 번째 생일에 엄마가 주문했던 와인을 찾았다. 엄마는 아직도 이걸 시킨다. 나도 그렇고.",
            "alt": "베넷 부부 집 식탁. 라벨이 보이도록 조금 돌려 둔 와인병과 서로 다른 와인잔 세 개."
          },
          {
            "src": "./assets/phone/insta/03-tangerine.webp",
            "thumb": "./assets/phone/insta/03-tangerine-thumb.webp",
            "date": "2017-12-25",
            "likes": 38,
            "caption": "The little one was in my coat pocket. I know who put it there.",
            "captionKo": "작은 건 코트 주머니에서 나왔다. 누가 넣어 주셨는지 안다.",
            "alt": "한국 성당에서 미사 후 점심을 먹은 자리. 스테인리스 식판 옆에 큰 귤 하나, 작은 귤 하나."
          },
          {
            "src": "./assets/phone/insta/04-drawing.webp",
            "thumb": "./assets/phone/insta/04-drawing-thumb.webp",
            "date": "2017-03-04",
            "likes": 31,
            "caption": "Second year. Apparently I thought people could live quite happily without a bathroom door.",
            "captionKo": "대학교 2학년 때. 그때의 나는 화장실 문 정도는 없어도 잘 살 수 있다고 생각했나 보다.",
            "alt": "주방 싱크대 앞에 펼쳐 둔 대학 시절 도면. 이삿짐에서 나온 종이가 자꾸 말려서 머그잔 네 개로 모서리를 눌러 놨다."
          },
          {
            "src": "./assets/phone/insta/05-river.webp?v=2",
            "thumb": "./assets/phone/insta/05-river-thumb.webp?v=2",
            "date": "2016-10-16",
            "likes": 57,
            "caption": "Nora got one before I could say “wait.” I like this one.",
            "captionKo": "내가 “잠깐만” 할 새도 없이 노라가 찍었다. 이 사진은 마음에 든다.",
            "alt": "강가 벤치에서 노라가 찍은 정현. 프사 원본에는 옆자리에 노라의 가방과 다 먹은 감자튀김 통까지 나옴."
          },
          {
            "src": "./assets/phone/insta/06-snow.webp?v=2",
            "thumb": "./assets/phone/insta/06-snow-thumb.webp?v=2",
            "date": "2015-11-28",
            "likes": 29,
            "caption": "Mom wrote “Jenny helping” on the back. That was generous of her.",
            "captionKo": "엄마가 뒷면에 ‘도와주는 제니’라고 써 두셨다. 좋게 봐주셨네.",
            "alt": "오래된 인화사진을 식탁에 놓고 폰으로 다시 찍은 사진. 열세 살 정현이 너무 큰 방한복을 입고 아빠와 눈을 치우고 있다. 어린 정현의 삽은 거꾸로 들려 있음."
          },
          {
            "src": "./assets/phone/insta/07-basil.webp",
            "thumb": "./assets/phone/insta/07-basil-thumb.webp",
            "date": "2015-06-20",
            "likes": 23,
            "caption": "Maya said to take a few leaves. Dinner was good. I owe Maya a plant.",
            "captionKo": "마야가 잎 몇 장 따도 된다고 했다. 저녁은 맛있었다. 마야한테 화분 하나 사 줘야겠다.",
            "alt": "창턱에 놓인 바질 화분. 한쪽 잎만 유독 듬성듬성하고 뒤에 토마토소스가 튄 냄비가 보임."
          },
          {
            "src": "./assets/phone/insta/08-stew.webp",
            "thumb": "./assets/phone/insta/08-stew-thumb.webp",
            "date": "2014-12-26",
            "likes": 19,
            "caption": "Came here last December, too. She remembered I like an extra bowl of rice.",
            "captionKo": "작년 12월에도 왔던 집. 내가 밥 한 공기 더 먹는 걸 기억하고 계셨다.",
            "alt": "한국의 작은 식당. 벽 쪽 한 사람 자리에 수저와 물잔, 막 나온 김치찌개. 추운 데 있다 들어와서 렌즈 귀퉁이가 조금 뿌옇다."
          },
          {
            "src": "./assets/phone/insta/09-cake.webp",
            "thumb": "./assets/phone/insta/09-cake-thumb.webp",
            "date": "2014-02-12",
            "likes": 27,
            "caption": "I put my birthday on the office calendar as “dentist.” Somebody remembered anyway.",
            "captionKo": "사무실 달력에는 생일 대신 ‘치과’라고 써 놨는데. 그래도 누가 기억해 줬다.",
            "alt": "사무실 책상 위 조그만 생일 케이크. 포크는 네 개, 초는 없고 옆 모니터에는 작업하던 도면이 열려 있음."
          },
          {
            "src": "./assets/phone/insta/10-table.webp",
            "thumb": "./assets/phone/insta/10-table-thumb.webp",
            "date": "2013-08-03",
            "likes": 16,
            "caption": "First dinner at my table. Dad brought a drill. I forgot to buy a second chair.",
            "captionKo": "내 식탁에서 먹은 첫 저녁. 아빠는 드릴까지 가져오셨는데 나는 의자 하나를 더 살 생각을 못 했다.",
            "alt": "첫 아파트에 들인 중고 식탁. 의자가 아직 하나뿐이라 맞은편에는 아빠의 빨간 공구통을 놓고 피자를 먹은 흔적."
          },
          {
            "src": "./assets/phone/insta/11-church.webp",
            "thumb": "./assets/phone/insta/11-church-thumb.webp",
            "date": "2012-12-25",
            "likes": 11,
            "caption": "I used to have to stand on this seat to see over the person in front.",
            "captionKo": "예전에는 앞사람 너머를 보려면 이 의자 위에 올라서야 했다.",
            "alt": "첫 번째 겨울의 솔재성당. 뒷문 근처에서 찍은 나무 의자. 외투 소매가 사진 귀퉁이에 걸려 있고 위치 태그는 없음."
          },
          {
            "src": "./assets/phone/insta/12-roses.webp",
            "thumb": "./assets/phone/insta/12-roses-thumb.webp",
            "date": "2011-08-27",
            "likes": 8,
            "caption": "First paycheck. Bought Mom flowers. We both thought she owned a vase.",
            "captionKo": "첫 월급으로 엄마한테 꽃을 사 드렸다. 엄마도 나도 우리 집에 꽃병 하나쯤은 있는 줄 알았다.",
            "alt": "계정의 첫 게시물. 베넷 부부 집 주방에 슈퍼마켓 꽃다발이 포장째 계량컵에 꽂혀 있다. 오래된 폰으로 찍어서 흰 장미가 조금 노랗게 나옴."
          }
        ]
      },
      chats: [
        {
          name: "보육원",
          listTime: "6d",
          listTimeKo: "6일",
          script: `
--- Dec 18, 2018
>  | 안녕하세요, 수녀님. 정현입니다. 올해도 가려고요. 성탄 미사는 작년처럼 열 시에 시작하나요?
<  | 정현아, 반갑다. 그래, 열 시야. 이번에도 그날 아침에 바로 오니?
>  | 한국엔 며칠 먼저 들어가요. 25일엔 조금 일찍 가서 인사드릴게요.
>  | 그리고 수녀님, 혹시 올해 보낸 편지도 아직 답이 없을까요?
<  | 응. 네 편지는 그 댁에 잘 부쳤는데 아직 답장은 안 왔어.
>  | 네, 알려 주셔서 감사해요. 오면 말씀해 주실 텐데 제가 또 여쭤봤네요.
<  | 궁금한 걸 어쩌니. 물어봐도 돼. 혹시 네가 한국에 있는 동안 연락이 오면 여기로 알려 줄까?
>  | 네. 여기로 주시면 제가 바로 볼 수 있어요.
<  | 그러자. 참, 이번엔 미사 끝나고 점심 먹을 시간 있니? 작년엔 네가 설거지하는 동안 나만 앉아서 먹었잖아.
>  | 그날 수녀님이 제 밥까지 떠 놓으셨는데 제가 너무 늦게 왔죠. 올해는 같이 먹어요. 옆자리 비워 두세요.
<  | 그래. 설거지는 다른 사람 시킬게. 조심해서 오너라, 정현아.
>  | 네, 수녀님. 25일에 봬요.
`,
          scriptKo: `
--- 2018년 12월 18일
>  | 안녕하세요, 수녀님. 정현입니다. 올해도 가려고요. 성탄 미사는 작년처럼 열 시에 시작하나요?
<  | 정현아, 반갑다. 그래, 열 시야. 이번에도 그날 아침에 바로 오니?
>  | 한국엔 며칠 먼저 들어가요. 25일엔 조금 일찍 가서 인사드릴게요.
>  | 그리고 수녀님, 혹시 올해 보낸 편지도 아직 답이 없을까요?
<  | 응. 네 편지는 그 댁에 잘 부쳤는데 아직 답장은 안 왔어.
>  | 네, 알려 주셔서 감사해요. 오면 말씀해 주실 텐데 제가 또 여쭤봤네요.
<  | 궁금한 걸 어쩌니. 물어봐도 돼. 혹시 네가 한국에 있는 동안 연락이 오면 여기로 알려 줄까?
>  | 네. 여기로 주시면 제가 바로 볼 수 있어요.
<  | 그러자. 참, 이번엔 미사 끝나고 점심 먹을 시간 있니? 작년엔 네가 설거지하는 동안 나만 앉아서 먹었잖아.
>  | 그날 수녀님이 제 밥까지 떠 놓으셨는데 제가 너무 늦게 왔죠. 올해는 같이 먹어요. 옆자리 비워 두세요.
<  | 그래. 설거지는 다른 사람 시킬게. 조심해서 오너라, 정현아.
>  | 네, 수녀님. 25일에 봬요.
`
        },
        {
          name: "Nora Reyes",
          handle: "@norareads",
          listTime: "1w",
          listTimeKo: "1주",
          script: `
--- Dec 16, 2018, 9:08 PM
= Replied to your story
< 9:08 PM | [story] ./assets/phone/msg/jenny-story-msp.webp
< 9:08 PM | Did he draw the little stop signs himself?
> 9:08 PM | He did. He’s also the one driving, so I’m not entirely sure who this is for.
< 9:08 PM | Are you going back to Korea this year?
> 9:08 PM | Friday morning. I’ll be back the Thursday after Christmas.
< 9:08 PM | Did you ever get to meet her? I know last year you were still hoping to.
> 9:08 PM | No, I didn’t. I’ll be at the same church on Christmas, though.
< 9:08 PM | Do you want me to ask you about it when you get back, or would you rather bring it up yourself?
> 9:08 PM | Ask me. I think sometimes I get home and wait for someone to ask, and then when they do I say the flight was fine.
< 9:08 PM | Okay. I can work with “the flight was fine.”
> 9:08 PM | Thank you. And yes, I’d still like to get breakfast that Saturday if you’re around.
< 9:08 PM | Absolutely. Same diner?
> 9:08 PM | Please. I’ve been thinking about those hash browns since October.
< 9:08 PM | Ten?
> 9:08 PM | Ten works. And Nora? You can ask even if you don’t hear anything from me while I’m there.
< 9:08 PM | I will. See you Saturday after Christmas. ❤️
`,
          scriptKo: `
--- 2018년 12월 16일 오후 9:08
= 회원님의 스토리에 답장했습니다
< 오후 9:08 | [story] ./assets/phone/msg/jenny-story-msp.webp
< 오후 9:08 | 저 작은 정지 표지판 아버님이 직접 그리신 거야?
> 오후 9:08 | 응. 근데 운전도 아빠가 하셔서 이게 누굴 위한 건지 잘 모르겠어.
< 오후 9:08 | 올해도 한국 가?
> 오후 9:08 | 금요일 아침에. 크리스마스 지나고 목요일에 돌아와.
< 오후 9:08 | 그 사람은 결국 만났어? 작년엔 아직 만나길 바라고 있었잖아.
> 오후 9:08 | 아니, 못 만났어. 그래도 크리스마스엔 같은 성당에 있을 거야.
< 오후 9:08 | 돌아오면 내가 물어봐 줄까, 아니면 네가 먼저 얘기 꺼내는 게 나아?
> 오후 9:08 | 물어봐 줘. 난 가끔 집에 와서 누가 물어봐 주길 기다리다가, 막상 물어보면 비행은 괜찮았다고만 하는 것 같아.
< 오후 9:08 | 알겠어. “비행은 괜찮았어”부터 시작해 볼게.
> 오후 9:08 | 고마워. 그리고 응, 너 시간 되면 그 토요일에 아침 먹는 건 그대로 하고 싶어.
< 오후 9:08 | 당연하지. 그 식당?
> 오후 9:08 | 응 제발. 10월부터 거기 해시브라운 생각만 했어.
< 오후 9:08 | 열 시?
> 오후 9:08 | 열 시 좋아. 그리고 노라? 내가 거기 있는 동안 아무 연락이 없어도 물어봐도 돼.
< 오후 9:08 | 그럴게. 크리스마스 지나고 토요일에 봐. ❤️
`
        },
        {
          name: "Tess Miller",
          handle: "@tessmakesstuff",
          listTime: "3w",
          listTimeKo: "3주",
          script: `
--- Nov 30, 2018, 5:41 PM
= Tess sent a post · weekend ceramics sale
< 5:41 PM | [photo] ./assets/phone/msg/tess-pottery-sale.webp
< 5:41 PM | Saturday? I need a birthday present for my sister and you’re good at talking me out of buying stuff for myself.
> 5:41 PM | I was with you when you bought the little butter dish shaped like a trout.
< 5:41 PM | And I use it every day. Come on.
> 5:41 PM | Okay. Eleven? I need to be home by two.
< 5:41 PM | Look at you with Saturday plans 👀
> 5:41 PM | Laundry room reservation. Somebody took my wet sheets out last week and put them on top of the change machine.
< 5:41 PM | eleven sharp then. this woman has been through enough
--- Dec 1, 2018, 10:57 AM
< 10:57 AM | I’m at the front. Where are you?
> 10:57 AM | Also at the front. Next to the guy selling wreaths.
< 10:57 AM | My front has a woman selling soap.
> 10:57 AM | Stay with the soap. I’ll come find you.
--- Dec 1, 2018, 2:16 PM
< 2:16 PM | [photo] ./assets/phone/msg/tess-mug.webp
< 2:16 PM | Extremely helpful shopping companion btw
> 2:16 PM | For the record, I said you have plenty of mugs.
< 2:16 PM | You also said this one fits my hand nicely
> 2:16 PM | It does. I stand by both statements.
`,
          scriptKo: `
--- 2018년 11월 30일 오후 5:41
= 주말 도자기 마켓 게시물을 보냈습니다
< 오후 5:41 | [사진] ./assets/phone/msg/tess-pottery-sale.webp
< 오후 5:41 | 토요일? 동생 생일 선물 사야 하는데 너 내가 내 거 못 사게 말리는 거 잘하잖아.
> 오후 5:41 | 너 송어 모양 버터 접시 살 때 나 옆에 있었는데.
< 오후 5:41 | 그리고 그거 매일 써. 가자 응?
> 오후 5:41 | 알았어. 열한 시? 두 시까진 집에 와야 돼.
< 오후 5:41 | 오 토요일에 약속도 있으시고 👀
> 오후 5:41 | 세탁실 예약. 지난주에 누가 내 젖은 시트를 꺼내서 동전 교환기 위에 올려놨거든.
< 오후 5:41 | 그럼 열한 시 정각. 이 여자 고생할 만큼 했다
--- 2018년 12월 1일 오전 10:57
< 오전 10:57 | 나 입구야. 어디야?
> 오전 10:57 | 나도 입구. 리스 파는 아저씨 옆.
< 오전 10:57 | 내 입구엔 비누 파는 아주머니가 있는데.
> 오전 10:57 | 비누 옆에 있어. 내가 찾으러 갈게.
--- 2018년 12월 1일 오후 2:16
< 오후 2:16 | [사진] ./assets/phone/msg/tess-mug.webp
< 오후 2:16 | 아무튼 쇼핑 메이트로 아주 큰 도움 됐음
> 오후 2:16 | 분명히 말해 두는데, 난 너 머그 많다고 했어.
< 오후 2:16 | 이건 손에 착 감긴다고도 했잖아
> 오후 2:16 | 감기지. 두 말 다 책임질게.
`
        },
        {
          name: "Maya Chen",
          handle: "@mayacooksometimes",
          listTime: "6w",
          listTimeKo: "6주",
          script: `
--- Nov 10, 2018, 11:23 AM
= You replied to their story
> 11:23 AM | [story] ./assets/phone/msg/maya-story-crisp.webp
> 11:23 AM | Is that my pie dish?
< 11:23 AM | you mean the pie dish you left at my apartment in august and have seen in at least four separate posts since
> 11:23 AM | I recognized the chip. Also, technically, it’s my mom’s.
< 11:23 AM | oh god does your mom need it back
> 11:23 AM | By Thanksgiving, probably. You can finish what’s in it first.
< 11:23 AM | that was already the plan but thank you for your blessing
> 11:23 AM | What did you make? It looks good.
< 11:23 AM | apple crisp. come get your dish and i’ll send you home with half
> 11:23 AM | I can be there in twenty minutes.
< 11:23 AM | wow. where was this sense of urgency in august
`,
          scriptKo: `
--- 2018년 11월 10일 오전 11:23
= 스토리에 답장을 보냈습니다
> 오전 11:23 | [story] ./assets/phone/msg/maya-story-crisp.webp
> 오전 11:23 | 그거 내 파이 그릇이야?
< 오전 11:23 | 8월에 니가 우리 집에 두고 간 다음에 게시물에서만 최소 네 번은 본 그 파이 그릇 말하는 거야
> 오전 11:23 | 이 빠진 데 보고 알아봤어. 그리고 엄밀히 따지면 우리 엄마 거야.
< 오전 11:23 | 헐 어머님이 돌려 달라셔
> 오전 11:23 | 아마 추수감사절까지는. 안에 든 건 먼저 다 먹어도 돼.
< 오전 11:23 | 원래 그럴 계획이었는데 윤허해 줘서 고마워
> 오전 11:23 | 뭐 만든 거야? 맛있어 보인다.
< 오전 11:23 | 애플 크리스프. 그릇 가지러 와 반 싸 줄게
> 오전 11:23 | 20분이면 가.
< 오전 11:23 | 와 8월엔 이 신속함 다 어디 갔었냐
`
        }
      ]
    },
    messages: {
      threads: [
        {
          name: "Claire Morgan",
          listTime: "Thursday",
          listTimeKo: "목요일",
          script: `
--- Tue, Dec 11, 2018 at 4:22 PM
< 4:22 PM | Jenny, do you have a minute? We got the go-ahead on the neighborhood arts center in Seoul.
> 4:22 PM | That’s wonderful news. Is it still the renovation with the old auditorium?
< 4:22 PM | That’s the one. The Seoul office is leading the project. They’ve asked if someone from our team could join them for the first round of design workshops. Would you consider going?
> 4:22 PM | Possibly. What would you want me to handle over there?
< 4:22 PM | The public spaces. They’re trying to keep the building open for evening classes while the auditorium is in use. Their director liked how you worked through the shared lobby with the staff at Riverdale. I sent her your sketches, and she asked if you were available.
> 4:22 PM | I’d be interested in the work. How long would I be in Seoul?
< 4:22 PM | About a month, probably starting mid-February. The dates are flexible. You’d work alongside their project architect and stay on the design team from Minneapolis afterward.
> 4:22 PM | Okay. A month is a little longer than I expected. Would it be all right if I thought it over?
< 4:22 PM | Absolutely. I can send you the brief and their proposed schedule. No need to give me an answer before the holidays.
> 4:22 PM | I’d appreciate that. Thank you for thinking of me, Claire. I’d like to give it some thought before I say yes.
--- Thu, Dec 20, 2018 at 2:08 PM
< 2:08 PM | Just emailed you the Seoul packet. I remembered you’re flying to Korea tomorrow, so let me say this explicitly before you open it. This trip is your vacation. Nobody’s expecting you to stop by the office over there.
> 2:08 PM | Thank you. I was actually about to ask whether they knew I’d be in town.
< 2:08 PM | I didn’t tell them. All they know is we’ll get back to them in January.
> 2:08 PM | I appreciate that. I’d like to keep this visit personal.
< 2:08 PM | Of course. Have a safe flight, Jenny.
> 2:08 PM | Thank you, Claire. Merry Christmas. I’ll give you an answer about Seoul when I’m back.
`,
          scriptKo: `
--- 2018년 12월 11일 (화) 오후 4:22
< 오후 4:22 | 제니, 잠깐 시간 돼요? 서울 동네 아트센터 건 승인 났어요.
> 오후 4:22 | 정말 좋은 소식이네요. 오래된 강당 있는 그 리노베이션 그대로죠?
< 오후 4:22 | 맞아요. 서울 사무소가 프로젝트를 이끄는데, 첫 디자인 워크숍에 우리 팀에서 한 명 합류해 줄 수 있냐고 물어 왔어요. 가 볼 생각 있어요?
> 오후 4:22 | 그럴 수도요. 거기서 제가 뭘 맡으면 될까요?
< 오후 4:22 | 공용 공간이요. 강당을 쓰는 동안에도 저녁 강좌 때문에 건물을 열어 두려고 하거든요. 거기 디렉터가 리버데일에서 제니가 직원들이랑 공용 로비를 풀어낸 방식을 마음에 들어 했어요. 스케치를 보냈더니 제니가 올 수 있는지 묻더라고요.
> 오후 4:22 | 일은 관심 있어요. 서울엔 얼마나 있어야 해요?
< 오후 4:22 | 한 달쯤이요. 아마 2월 중순부터요. 날짜는 조정할 수 있어요. 거기 프로젝트 건축가랑 함께 일하고, 그 뒤엔 미니애폴리스에서 계속 디자인팀으로 참여하면 돼요.
> 오후 4:22 | 네. 한 달은 생각보다 좀 기네요. 조금 생각해 봐도 될까요?
< 오후 4:22 | 그럼요. 개요랑 그쪽에서 제안한 일정 보내 줄게요. 연휴 전에 답 안 줘도 돼요.
> 오후 4:22 | 그래 주시면 감사하죠. 저를 생각해 줘서 고마워요, 클레어. 수락하기 전에 좀 생각해 보고 싶어요.
--- 2018년 12월 20일 (목) 오후 2:08
< 오후 2:08 | 방금 서울 자료 메일로 보냈어요. 내일 한국 가는 거 기억나서, 열어 보기 전에 분명히 말해 둘게요. 이번 여행은 휴가예요. 거기 사무소에 들르길 기대하는 사람은 아무도 없어요.
> 오후 2:08 | 고마워요. 사실 제가 그쪽에 가 있는 걸 그 사무소가 아는지 여쭤보려던 참이었어요.
< 오후 2:08 | 말 안 했어요. 그쪽은 우리가 1월에 답을 준다는 것만 알아요.
> 오후 2:08 | 감사해요. 이번 방문은 개인적인 일로 두고 싶어요.
< 오후 2:08 | 물론이죠. 조심히 다녀와요, 제니.
> 오후 2:08 | 고마워요, 클레어. 메리 크리스마스. 서울 건은 돌아와서 답 드릴게요.
`
        },
        {
          name: "Dad",
          nameKo: "아빠",
          listTime: "Wednesday",
          listTimeKo: "수요일",
          script: `
--- Sat, Nov 10, 2018 at 8:06 AM
< 8:06 AM | Morning, Jen. How’s the heat in your apartment? Furnace kicked on here last night and hasn’t taken a breath since.
> 8:06 AM | Good morning, Dad. It’s warm in here. I finally put that strip you bought me under the back door. It helped quite a bit.
< 8:06 AM | Good. You have an ice scraper in the car?
> 8:06 AM | Two. You gave me one last winter, too.
< 8:06 AM | Then you’ve got a spare.
> 8:06 AM | I do. How’s your knee?
< 8:06 AM | Fine going up the stairs. Coming down I’m about ninety.
> 8:06 AM | Would you let me carry the Christmas boxes up this year? I can stop by Saturday.
< 8:06 AM | Sure. Stay for lunch?
> 8:06 AM | I’d love to.
--- Wed, Dec 19, 2018 at 9:14 PM
< 9:14 PM | Forgot to ask at dinner. What time do you need to be at MSP on Friday?
> 9:14 PM | Around seven. I’ve booked a ride, Dad, but thank you.
< 9:14 PM | Already paid for it?
> 9:14 PM | No. Are you sure? You’d have to be at my place by six.
< 9:14 PM | Jen, I’ve been up by six since 1979. I’d like to take my daughter to the airport.
> 9:14 PM | Okay. I’d like that, too. I’ll cancel the ride.
< 9:14 PM | I’ll bring coffee. Still a little milk, no sugar?
> 9:14 PM | Still a little milk. Thank you for remembering.
< 9:14 PM | I remember yours. It’s my own I leave on the roof of the car.
> 9:14 PM | I remember that, too. So does Mom’s coat.
`,
          scriptKo: `
--- 2018년 11월 10일 (토) 오전 8:06
< 오전 8:06 | 잘 잤니, 젠. 집 난방은 괜찮냐? 여긴 어젯밤에 보일러가 돌기 시작하더니 쉬질 않는다.
> 오전 8:06 | 좋은 아침이에요, 아빠. 여긴 따뜻해요. 아빠가 사 주신 문풍지 드디어 뒷문 밑에 붙였어요. 꽤 도움이 됐어요.
< 오전 8:06 | 잘했다. 차에 성에 긁개는 있고?
> 오전 8:06 | 두 개요. 작년 겨울에도 하나 주셨잖아요.
< 오전 8:06 | 그럼 여분이 있는 거구나.
> 오전 8:06 | 네. 무릎은 좀 어떠세요?
< 오전 8:06 | 계단 올라갈 땐 멀쩡하다. 내려올 땐 아흔 살쯤 되고.
> 오전 8:06 | 올해는 크리스마스 상자 제가 올려 드려도 될까요? 토요일에 들를 수 있어요.
< 오전 8:06 | 그러렴. 점심 먹고 갈래?
> 오전 8:06 | 좋아요.
--- 2018년 12월 19일 (수) 오후 9:14
< 오후 9:14 | 저녁 먹을 때 물어본다는 걸 깜빡했다. 금요일에 MSP 공항엔 몇 시까지 가야 하니?
> 오후 9:14 | 일곱 시쯤이요. 차 예약해 놨어요, 아빠. 그래도 고마워요.
< 오후 9:14 | 벌써 돈 냈니?
> 오후 9:14 | 아뇨. 정말 괜찮으세요? 여섯 시까지 저희 집에 오셔야 하는데.
< 오후 9:14 | 젠, 아빠는 1979년부터 여섯 시면 일어나 있었다. 내 딸 공항에 데려다주고 싶구나.
> 오후 9:14 | 알겠어요. 저도 그게 좋아요. 예약 취소할게요.
< 오후 9:14 | 커피 가져가마. 아직도 우유 조금, 설탕은 없이?
> 오후 9:14 | 여전히 우유 조금이요. 기억해 주셔서 고마워요.
< 오후 9:14 | 네 건 기억하지. 내 커피를 차 지붕에 두고 오는 게 문제지.
> 오후 9:14 | 그것도 기억나요. 엄마 코트도 기억할걸요.
`
        },
        {
          name: "Mom",
          nameKo: "엄마",
          listTime: "12/9/18",
          listTimeKo: "2018. 12. 9.",
          script: `
--- Sun, Nov 18, 2018 at 4:12 PM
< 4:12 PM | Honey, are you staying for breakfast Friday or heading home Thursday night? Dad’s at the store asking how much bacon to buy.
> 4:12 PM | I’ll stay over, if that’s okay. Would you like me to bring anything for Thursday?
< 4:12 PM | Your blue pie dish. The one I sent you home with last Thanksgiving.
> 4:12 PM | Oh, Mom. I’ve been bringing that to potlucks. I honestly thought it was mine.
< 4:12 PM | I figured. My name’s on the bottom, sweetheart.
> 4:12 PM | Just checked. It certainly is. I’ll bring it back with a pie in it.
< 4:12 PM | Then you can borrow it again. ❤️
--- Sun, Dec 9, 2018 at 7:38 PM
< 7:38 PM | Are you going back to Korea for Christmas this year, honey?
> 7:38 PM | I am. I fly out the 21st. I meant to tell you when I saw you Thursday.
< 7:38 PM | Oh, I know. We got talking about your dad’s tooth and none of us got a word in after that.
> 7:38 PM | Is it still bothering him?
< 7:38 PM | Only when somebody asks. Are you staying near the church again?
> 7:38 PM | Same little hotel as last year. I called the sisters on Saturday. They know I’m coming.
< 7:38 PM | I’m glad. Give them my love, will you?
> 7:38 PM | Of course. Would you and Dad be free for dinner before I go? I’d like to see you both.
< 7:38 PM | Wednesday? Come straight from work. I’ll make chicken and wild rice soup.
> 7:38 PM | That sounds lovely. Thank you, Mom.
< 7:38 PM | And if you feel like calling on Christmas, don’t sit there doing the math about what time it is here. Just call.
> 7:38 PM | I will. I’d like that.
`,
          scriptKo: `
--- 2018년 11월 18일 (일) 오후 4:12
< 오후 4:12 | 얘, 금요일 아침까지 먹고 갈 거니, 아니면 목요일 밤에 집에 갈 거니? 아빠가 마트에서 베이컨을 얼마나 사야 하냐고 묻는구나.
> 오후 4:12 | 괜찮으면 자고 갈게요. 목요일에 뭐 가져갈 거 있어요?
< 오후 4:12 | 네 파란 파이 그릇. 작년 추수감사절에 너 들려 보낸 거.
> 오후 4:12 | 아, 엄마. 그거 포틀럭 갈 때마다 들고 다녔어요. 진짜 제 건 줄 알았어요.
< 오후 4:12 | 그럴 줄 알았다. 바닥에 엄마 이름 적혀 있단다, 우리 딸.
> 오후 4:12 | 방금 확인했어요. 진짜 적혀 있네요. 파이 담아서 돌려드릴게요.
< 오후 4:12 | 그럼 또 빌려 가도 돼. ❤️
--- 2018년 12월 9일 (일) 오후 7:38
< 오후 7:38 | 올해 크리스마스에도 한국 가니, 얘야?
> 오후 7:38 | 네, 가요. 21일에 출발해요. 목요일에 뵀을 때 말씀드리려고 했는데.
< 오후 7:38 | 알지. 아빠 이 얘기가 나오는 바람에 그다음엔 아무도 말을 못 꺼냈잖니.
> 오후 7:38 | 아빠 이는 아직도 아프대요?
< 오후 7:38 | 누가 물어볼 때만. 이번에도 성당 근처에서 지내니?
> 오후 7:38 | 작년이랑 같은 작은 호텔이요. 토요일에 수녀님들께 전화드렸어요. 제가 가는 거 알고 계세요.
< 오후 7:38 | 다행이다. 엄마 안부도 꼭 전해 줄래?
> 오후 7:38 | 물론이죠. 가기 전에 아빠랑 저녁 같이 하실 수 있어요? 두 분 뵙고 싶어요.
< 오후 7:38 | 수요일 어떠니? 퇴근하고 바로 와. 치킨 와일드라이스 수프 끓여 놓을게.
> 오후 7:38 | 너무 좋아요. 고마워요, 엄마.
< 오후 7:38 | 그리고 크리스마스에 전화하고 싶으면, 여기가 몇 시인지 계산하고 앉아 있지 말고 그냥 해.
> 오후 7:38 | 그럴게요. 저도 그러고 싶어요.
`
        },
        {
          name: "Luis Ortega",
          listTime: "12/7/18",
          listTimeKo: "2018. 12. 7.",
          script: `
--- Mon, Nov 26, 2018 at 7:46 AM
< 7:46 AM | Morning, Jenny. Can you take a look at the donor wall when you’re here? The lettering shop laid out the names full size. Looks fine until you open the gallery door.
> 7:46 AM | Morning, Luis. Does the door cover some of the names?
< 7:46 AM | Last two columns. And that door’s going to be propped open for the opening reception.
> 7:46 AM | I can be there by nine. Could you leave the paper template up? I’d like the museum staff to see it from the lobby before we move anything.
< 7:46 AM | Will do. Use the loading entrance. Front walk’s a skating rink this morning.
> 7:46 AM | Thanks for the heads-up. I’ll bring the elevation with me.
--- Fri, Dec 7, 2018 at 3:11 PM
< 3:11 PM | [photo] ./assets/phone/msg/luis-donor-wall.webp
< 3:11 PM | Figured you’d want one where you can actually read all the names.
> 3:11 PM | I did. Thank you, Luis. Would you mind if I kept this one? Most of my pictures of that lobby still have ladders in them.
< 3:11 PM | Keep it. Had to move two ladders to take it.
`,
          scriptKo: `
--- 2018년 11월 26일 (월) 오전 7:46
< 오전 7:46 | 좋은 아침이에요, 제니. 현장 오면 후원자 벽 좀 봐 줄래요? 레터링 업체가 이름을 실물 크기로 배치해 놨는데, 갤러리 문을 열기 전까진 괜찮아 보여요.
> 오전 7:46 | 좋은 아침이에요, 루이스. 문이 이름 일부를 가리나요?
< 오전 7:46 | 마지막 두 줄이요. 그런데 개관 리셉션 때 그 문은 열어 둘 거예요.
> 오전 7:46 | 아홉 시까지 갈 수 있어요. 종이 템플릿은 붙여 둬 줄래요? 뭘 옮기기 전에 미술관 직원들이 로비에서 한번 봤으면 해서요.
< 오전 7:46 | 그럴게요. 하역장 입구로 들어와요. 오늘 아침 정문 쪽 길이 스케이트장이에요.
> 오전 7:46 | 알려 줘서 고마워요. 입면도 가져갈게요.
--- 2018년 12월 7일 (금) 오후 3:11
< 오후 3:11 | [사진] ./assets/phone/msg/luis-donor-wall.webp
< 오후 3:11 | 이름이 전부 읽히는 사진 하나쯤 갖고 싶을 것 같아서요.
> 오후 3:11 | 맞아요. 고마워요, 루이스. 이 사진 제가 가져도 될까요? 그 로비 사진은 거의 다 사다리가 찍혀 있어서요.
< 오후 3:11 | 가져요. 그거 찍으려고 사다리 두 개 치웠어요.
`
        },
        {
          name: "Leah Park",
          listTime: "11/15/18",
          listTimeKo: "2018. 11. 15.",
          script: `
--- Tue, Nov 13, 2018 at 9:18 AM
< 9:18 AM | Do you have a minute before the Riverdale call? I think we just gave the ticket desk a fantastic view of the coat closet.
> 9:18 AM | I’m looking at it now. Is that the monitor drawn in green?
< 9:18 AM | Yep. Facilities brought the actual one over yesterday. It’s a lot bigger than the one in our drawings.
> 9:18 AM | Let me try it at the other end of the counter. I’d like whoever’s working the desk to be able to see somebody coming through the front doors.
< 9:18 AM | Can you take that part of the call? You spent more time with the box office staff than I did.
> 9:18 AM | Of course. I’ll send you a sketch before ten.
--- Thu, Nov 15, 2018 at 4:36 PM
< 4:36 PM | Just heard from Riverdale. They tried your layout with a folding table and the actual monitor. Denise sat down, looked straight through the front doors and said, “Oh, thank God.”
> 4:36 PM | That’s good to hear. Did she have enough room on the left for the ticket printer?
< 4:36 PM | Yes. She even found room for her coffee.
> 4:36 PM | Then I think we can call that one settled. I’ll get the revised detail to the contractor in the morning.
`,
          scriptKo: `
--- 2018년 11월 13일 (화) 오전 9:18
< 오전 9:18 | 리버데일 통화 전에 잠깐 시간 돼요? 우리가 방금 매표 데스크에 코트 보관실 뷰를 아주 멋지게 선사한 것 같아요.
> 오전 9:18 | 지금 보고 있어요. 초록색으로 그린 게 모니터예요?
< 오전 9:18 | 네. 시설팀이 어제 실물을 가져왔는데 도면에 있는 것보다 훨씬 커요.
> 오전 9:18 | 카운터 반대쪽 끝에 놓아 볼게요. 데스크에 앉은 사람이 정문으로 들어오는 사람을 볼 수 있었으면 해서요.
< 오전 9:18 | 통화 때 그 부분 맡아 줄래요? 매표소 직원들이랑은 제니가 저보다 더 오래 얘기했잖아요.
> 오전 9:18 | 물론이죠. 열 시 전에 스케치 보낼게요.
--- 2018년 11월 15일 (목) 오후 4:36
< 오후 4:36 | 방금 리버데일에서 연락 왔어요. 접이식 테이블이랑 실제 모니터로 제니 배치안을 시험해 봤대요. 데니스가 앉아서 정문 쪽을 똑바로 보더니 “아, 살았다” 했대요.
> 오후 4:36 | 다행이네요. 왼쪽에 티켓 프린터 놓을 자리는 충분했대요?
< 오후 4:36 | 네. 커피 둘 자리까지 찾았대요.
> 오후 4:36 | 그럼 그건 해결된 걸로 해도 되겠네요. 수정한 상세도는 아침에 시공사에 보낼게요.
`
        },
        {
          name: "Evan Miller",
          listTime: "9/4/18",
          listTimeKo: "2018. 9. 4.",
          script: `
--- Tue, Sep 4, 2018 at 8:42 PM
< 8:42 PM | Hey Jenny, it’s Evan Miller. Hope I’ve still got the right number. How’ve you been?
> 8:42 PM | Hi, Evan. You do. It’s good to hear from you. I’m doing well. How are you?
< 8:42 PM | Good. Big day at our house. My oldest started kindergarten this morning, if you can believe that.
> 8:42 PM | Kindergarten already? I remember your mom showing me a picture of you holding a newborn. What’s her name again?
< 8:42 PM | Nora. She made it about three steps into the classroom before she told me I could go. My wife had to come get me out of the doorway.
> 8:42 PM | She sounds ready. How did you do?
< 8:42 PM | Let’s just say my wife was smart to keep the tissues.
< 8:42 PM | We took the long way home and went past our old school. They finally tore down those concrete steps by the side door. Made me wonder how you were doing. Did you end up becoming an architect?
> 8:42 PM | I did. I’m at a firm in Minneapolis now. And I remember those steps. You used to wait out there in February without a hat.
< 8:42 PM | Yeah, I put a lot of effort into looking like I wasn’t cold.
> 8:42 PM | You were very polite about how long it took me to get my things. I don’t think I ever thanked you for that.
< 8:42 PM | You did, Jen. Pretty much every day.
< 8:42 PM | Anyway, I’m glad I had the right number. Wherever life takes you, I hope you’re happy there. I’ve always wanted that for you.
> 8:42 PM | Thank you, Evan. I’m glad you wrote. It sounds like you’ve made a good life with your family. I’m happy for you, and I hope you’re happy, too.
> 8:42 PM | I hope Nora has a wonderful first week. You might want to keep the tissues in the car for a few more days.
< 8:42 PM | Already in the glove box. Take care, Jenny.
> 8:42 PM | You too, Evan.
`,
          scriptKo: `
--- 2018년 9월 4일 (화) 오후 8:42
< 오후 8:42 | 안녕 제니, 나 에반 밀러야. 아직 이 번호가 맞으면 좋겠다. 잘 지냈어?
> 오후 8:42 | 안녕, 에반. 맞아. 연락 줘서 반갑다. 난 잘 지내. 너는?
< 오후 8:42 | 잘 지내. 오늘 우리 집 큰날이야. 첫째가 오늘 아침에 유치원에 들어갔어, 믿어져?
> 오후 8:42 | 벌써 유치원이야? 너희 어머니가 너 갓난아기 안고 있는 사진 보여 주셨던 거 기억나. 이름이 뭐였지?
< 오후 8:42 | 노라. 교실에 세 걸음쯤 들어가더니 나보고 이제 가도 된대. 아내가 와서 문 앞에 서 있는 나를 끌고 가야 했어.
> 오후 8:42 | 노라는 준비가 됐나 보네. 너는 괜찮았어?
< 오후 8:42 | 아내가 휴지를 챙겨 온 게 현명했다고만 해 둘게.
< 오후 8:42 | 집에 오는 길에 일부러 돌아서 우리 학교 앞을 지나왔어. 옆문 쪽 그 콘크리트 계단 드디어 허물었더라. 그거 보니까 너 어떻게 지내나 궁금해졌어. 결국 건축가 됐어?
> 오후 8:42 | 응, 됐어. 지금 미니애폴리스에 있는 사무소에 다녀. 그 계단 기억나. 너 2월에 모자도 안 쓰고 거기서 기다리곤 했잖아.
< 오후 8:42 | 응, 안 추운 척하느라 꽤 애썼지.
> 오후 8:42 | 내가 짐 챙기는 데 한참 걸려도 넌 늘 싫은 내색을 안 했지. 그거 고맙다고 한 적이 없었던 것 같아.
< 오후 8:42 | 했어, 젠. 거의 매일.
< 오후 8:42 | 아무튼 번호가 맞아서 다행이다. 어디서 살게 되든 네가 거기서 행복했으면 좋겠어. 늘 그러길 바랐어.
> 오후 8:42 | 고마워, 에반. 연락 줘서 기뻐. 가족이랑 좋은 삶을 꾸린 것 같네. 잘됐다. 너도 행복하길 바라.
> 오후 8:42 | 노라가 첫 주 잘 보내길 바랄게. 휴지는 며칠 더 차에 두는 게 좋겠다.
< 오후 8:42 | 벌써 글러브박스에 넣어 뒀어. 잘 지내, 제니.
> 오후 8:42 | 너도, 에반.
`
        }
      ]
    },
    // 통화 기록. ...Ko 항목은 '번역' 버튼을 눌렀을 때 보이는 한국어. 미국 번호는 영화용 가짜 번호(555-01xx).
    calls: [
      {name: "Dad", nameKo: "아빠", kind: "in", time: "Friday", timeKo: "금요일", label: "mobile", labelKo: "휴대전화",
        date: "Friday, December 21, 2018", dateKo: "2018년 12월 21일 금요일", number: "+1 (612) 555-0139",
        entries: [{clock: "5:58 AM", clockKo: "오전 5:58", kind: "in", duration: "14 sec", durationKo: "14초"}]},
      {name: "Mom", nameKo: "엄마", kind: "in", time: "Thursday", timeKo: "목요일", label: "mobile", labelKo: "휴대전화",
        date: "Thursday, December 20, 2018", dateKo: "2018년 12월 20일 목요일", number: "+1 (612) 555-0148",
        entries: [{clock: "10:12 PM", clockKo: "오후 10:12", kind: "in", duration: "1 min 21 sec", durationKo: "1분 21초"}],
        audio: "./assets/audio/calls/jen-mom.mp3", seconds: 81,
        subs: [
          {t: 0.7, who: "Jenny", whoKo: "정현", text: "Hey, Mom. What’s up?", textKo: "여보세요, 엄마. 무슨 일이에요?"},
          {t: 2.36, who: "Kathy", whoKo: "캐시", text: "Hey, honey. Are you flying out tomorrow? Your dad wants to know what time he should pick you up.", textKo: "제니야, 내일 비행기 타지? 아빠가 몇 시에 데리러 가면 되냐는데."},
          {t: 7.28, who: "Jenny", whoKo: "정현", text: "Oh, he doesn’t have to do that. I booked a cab. He’d have to leave the house at five.", textKo: "아, 안 오셔도 돼요. 택시 예약해 뒀어요. 아빠가 오시려면 집에서 다섯 시엔 나오셔야 돼요."},
          {t: 10.75, who: "Kathy", whoKo: "캐시", text: "He’s up at five anyway. Hang on, let me tell him. Tom, she’s got a cab. … Well, I did ask her.", textKo: "네 아빠 어차피 다섯 시면 일어나. 잠깐만, 얘기 좀 해 줄게. 톰, 제니 택시 예약했대. … 아니, 물어봤다니까."},
          {t: 16.15, who: "Jenny", whoKo: "정현", text: "Tell him he can pick me up when I get back. That flight gets in at noon.", textKo: "그럼 돌아오는 날 데리러 와 달라고 해 주세요. 그날은 낮 열두 시에 도착해요."},
          {t: 21.37, who: "Kathy", whoKo: "캐시", text: "Oh, he’ll like that. Are you going to Christmas Mass there again this year?", textKo: "그래, 아빠가 좋아하겠네. 올해도 성탄 미사는 거기서 드리니?"},
          {t: 27.29, who: "Jenny", whoKo: "정현", text: "Yeah. I told Sister Angela I’d see her on the twenty-fifth. … Mom, do you remember what my little sister called me?", textKo: "네. 안젤라 수녀님한테 25일에 뵙겠다고 했어요. … 엄마, 우리 애기가 날 뭐라고 불렀는지 기억나요?"},
          {t: 34.03, who: "Kathy", whoKo: "캐시", text: "Oh, gosh. I know it was supposed to be unni. She had her own way of saying it, didn’t she?", textKo: "아이고, 글쎄. ‘언니’라고 하려던 건 기억나는데. 걔가 나름대로 발음하는 게 있었지?"},
          {t: 41.51, who: "Jenny", whoKo: "정현", text: "Yeah. I used to be able to do it exactly. I tried the other day and it just sounded like me saying it wrong.", textKo: "네. 전 옛날에 그거 똑같이 따라 할 수 있었거든요. 요전에 한번 해 봤는데, 그냥 제가 ‘언니’를 잘못 발음하는 것 같더라고요."},
          {t: 47.57, who: "Kathy", whoKo: "캐시", text: "I wish I could remember. I do remember you making us all be quiet so we could hear her say it. And then, of course, she wouldn’t.", textKo: "엄마도 기억나면 좋을 텐데. 그래도 그건 기억나. 애기 하는 거 좀 들어 보라고 네가 우리더러 다들 조용히 하랬잖아. 그럼 또 걔가 입을 꾹 다물고."},
          {t: 57.81, who: "Jenny", whoKo: "정현", text: "She’d do it the second you left.", textKo: "엄마 아빠 가시잖아요? 그럼 바로 했어요."},
          {t: 60.2, who: "Kathy", whoKo: "캐시", text: "She wanted you, honey. We were the ones making her say it again.", textKo: "걔는 그냥 네가 필요해서 널 부른 거잖니. 한 번 더 해 보라고 조른 건 우리고."},
          {t: 64.97, who: "Jenny", whoKo: "정현", text: "… Yeah, we were. I’m glad you remember that, Mom.", textKo: "… 그러게요. 엄마가 그거 기억해 줘서 좋아요."},
          {t: 69.03, who: "Kathy", whoKo: "캐시", text: "I do. Call me when you get there?", textKo: "그럼, 기억하지. 도착하면 전화 줄래?"},
          {t: 71.78, who: "Jenny", whoKo: "정현", text: "It’ll be the middle of the night for you. I’ll text when I land, okay? Love you, Mom.", textKo: "그럼 엄마 있는 데는 한밤중일 텐데. 내리면 문자할게요. 사랑해요, 엄마."},
          {t: 77.06, who: "Kathy", whoKo: "캐시", text: "Love you too, Jenny. Have a good flight.", textKo: "엄마도 사랑해, 제니. 잘 다녀와."}
        ]},
      {name: "Claire Morgan", kind: "out", time: "Thursday", timeKo: "목요일", label: "work", labelKo: "직장",
        date: "Thursday, December 20, 2018", dateKo: "2018년 12월 20일 목요일", number: "+1 (612) 555-0112",
        entries: [{clock: "2:31 PM", clockKo: "오후 2:31", kind: "out", duration: "6 min 14 sec", durationKo: "6분 14초"}]},
      {name: "Tess Miller", nameKo: "테스 밀러", kind: "missed", seen: true, time: "Wednesday", timeKo: "수요일", label: "mobile", labelKo: "휴대전화",
        date: "Wednesday, December 19, 2018", dateKo: "2018년 12월 19일 수요일", number: "+1 (651) 555-0190",
        entries: [{clock: "12:05 PM", clockKo: "오후 12:05", kind: "missed"}]},
      {name: "Mom", nameKo: "엄마", kind: "out", time: "12/9/18", timeKo: "2018. 12. 9.", label: "mobile", labelKo: "휴대전화",
        date: "Sunday, December 9, 2018", dateKo: "2018년 12월 9일 일요일", number: "+1 (612) 555-0148",
        entries: [{clock: "7:52 PM", clockKo: "오후 7:52", kind: "out", duration: "12 min 40 sec", durationKo: "12분 40초"}]},
      {name: "Dad", nameKo: "아빠", kind: "in", time: "3/10/18", timeKo: "2018. 3. 10.", label: "mobile", labelKo: "휴대전화",
        date: "Saturday, March 10, 2018", dateKo: "2018년 3월 10일 토요일", number: "+1 (612) 555-0139",
        entries: [{clock: "6:47 PM", clockKo: "오후 6:47", kind: "in", duration: "36 sec", durationKo: "36초"}],
        audio: "./assets/audio/calls/jen-dad.mp3", seconds: 36,
        subs: [
          {t: 0.23, who: "Jenny", whoKo: "정현", text: "Hey, Dad. How’s it going?", textKo: "아빠, 잘 지내셨어요?"},
          {t: 1.87, who: "Tom", whoKo: "톰", text: "Hey, kiddo. Pretty good. You got a minute?", textKo: "어, 우리 딸. 잘 지냈지. 잠깐 통화 돼?"},
          {t: 6.77, who: "Jenny", whoKo: "정현", text: "Yeah. What’s up?", textKo: "네. 왜요?"},
          {t: 7.88, who: "Tom", whoKo: "톰", text: "That soup you left us. Was I supposed to add water?", textKo: "네가 두고 간 수프 있잖아. 그거 물 좀 넣고 데우는 거였니?"},
          {t: 12.92, who: "Jenny", whoKo: "정현", text: "A little. Why, is it thick?", textKo: "조금요. 왜요, 많이 걸쭉해요?"},
          {t: 16.76, who: "Tom", whoKo: "톰", text: "My spoon’s standing up.", textKo: "숟가락이 서 있어."},
          {t: 18.79, who: "Jenny", whoKo: "정현", text: "Okay, yeah. Add some water, Dad.", textKo: "아, 그럼 물 좀 넣으세요, 아빠."},
          {t: 22.62, who: "Tom", whoKo: "톰", text: "Thought I’d check. It’s good, though. I’m on my second bowl.", textKo: "혹시나 해서 물어봤지. 맛은 좋아. 벌써 두 그릇째야."},
          {t: 26.36, who: "Jenny", whoKo: "정현", text: "You waited till your second bowl to call me?", textKo: "두 그릇째 드시다가 이제야 전화하신 거예요?"},
          {t: 29.51, who: "Tom", whoKo: "톰", text: "Well, I was hungry. I’ll let you go, Jen. Love you.", textKo: "배가 고팠거든. 그래, 제니야. 이만 끊을게. 사랑한다."},
          {t: 33.9, who: "Jenny", whoKo: "정현", text: "Love you too, Dad.", textKo: "저도 사랑해요, 아빠."}
        ]},
      {name: "Nora Reyes", nameKo: "노라 레이즈", kind: "in", time: "1/6/18", timeKo: "2018. 1. 6.", label: "mobile", labelKo: "휴대전화",
        date: "Saturday, January 6, 2018", dateKo: "2018년 1월 6일 토요일", number: "+1 (612) 555-0176",
        entries: [{clock: "11:32 PM", clockKo: "오후 11:32", kind: "in", duration: "48 sec", durationKo: "48초"}],
        audio: "./assets/audio/calls/jen-nora.mp3", seconds: 48,
        subs: [
          {t: 0.34, who: "Nora", whoKo: "노라", text: "Please tell me you have a date tomorrow.", textKo: "너 내일 데이트 있다고 해 줘, 제발."},
          {t: 3.3, who: "Jenny", whoKo: "정현", text: "I do. With you. You said brunch at eleven.", textKo: "있는데. 너랑. 열한 시에 브런치 먹자며."},
          {t: 7.57, who: "Nora", whoKo: "노라", text: "Jenny. A date. You’re thirty and you’re gorgeous. You really wanna spend the best years of your life getting eggs with me?", textKo: "제니야. 데이트 말이야, 데이트. 너 이제 서른이지, 얼굴도 예쁘지. 그 좋은 시절을 나랑 계란이나 먹으면서 보내고 싶어?"},
          {t: 15.18, who: "Jenny", whoKo: "정현", text: "Well, now I’m reconsidering brunch.", textKo: "듣고 보니 내일 브런치는 좀 고민되네."},
          {t: 19.58, who: "Nora", whoKo: "노라", text: "Okay, listen. There’s a guy at work I think you’d like. Or there’s Maya. She’s cute. You want her number?", textKo: "아, 좀 들어 봐. 우리 회사에 네가 딱 좋아할 만한 남자 있거든. 아님 마야는 어때? 걔 귀엽잖아. 번호 줄까?"},
          {t: 25.41, who: "Jenny", whoKo: "정현", text: "Does Maya know you’re handing out her number to anyone who’ll get eggs with you?", textKo: "마야는 알아? 너랑 계란 먹어 주는 사람이면 아무한테나 자기 번호 준다는 거."},
          {t: 29.91, who: "Nora", whoKo: "노라", text: "Actually, she asked about you.", textKo: "실은 걔가 먼저 네 얘기 물어봤거든?"},
          {t: 32.3, who: "Jenny", whoKo: "정현", text: "… What’d she ask?", textKo: "… 뭐라고 물었는데?"},
          {t: 33.67, who: "Nora", whoKo: "노라", text: "Oh, NOW you wanna know.", textKo: "오, 이제 좀 궁금하셔?"},
          {t: 36.0, who: "Jenny", whoKo: "정현", text: "I walked right into that.", textKo: "아, 내가 딱 걸렸네."},
          {t: 37.48, who: "Nora", whoKo: "노라", text: "You did. I’ll tell you at brunch.", textKo: "제대로 걸렸지. 내일 브런치 먹을 때 얘기해 줄게."},
          {t: 39.52, who: "Jenny", whoKo: "정현", text: "Eleven. And Nora? Just you.", textKo: "열한 시. 그리고 노라, 너만 와."},
          {t: 44.04, who: "Nora", whoKo: "노라", text: "Just me.", textKo: "그래, 나만 갈게."}
        ]},
      {name: "Mom", nameKo: "엄마", kind: "out", time: "12/25/17", timeKo: "2017. 12. 25.", label: "mobile", labelKo: "휴대전화",
        date: "Monday, December 25, 2017", dateKo: "2017년 12월 25일 월요일", number: "+1 (612) 555-0148",
        entries: [{clock: "2:18 PM", clockKo: "오후 2:18", kind: "out", duration: "9 min 5 sec", durationKo: "9분 5초"}]}
    ],
    photos: [
      {title:"눈물", titleEn:"Tears", src:"./assets/phone/gallery/jen-tears.webp", thumb:"./assets/phone/gallery/jen-tears-thumb.webp", download:"./assets/phone/gallery/jen-tears.jpg", file:"이정현_눈물.jpg"},
      {title:"마주칠때", titleEn:"Eye contact", src:"./assets/phone/gallery/jen-glance.webp", thumb:"./assets/phone/gallery/jen-glance-thumb.webp", download:"./assets/phone/gallery/jen-glance.jpg", file:"이정현_마주칠때.jpg"},
      {title:"미소", titleEn:"Smile", src:"./assets/phone/gallery/jen-smile.webp", thumb:"./assets/phone/gallery/jen-smile-thumb.webp", download:"./assets/phone/gallery/jen-smile.jpg", file:"이정현_미소.jpg"},
      {title:"부끄러움", titleEn:"Embarrassed", src:"./assets/phone/gallery/jen-shy.webp", thumb:"./assets/phone/gallery/jen-shy-thumb.webp", download:"./assets/phone/gallery/jen-shy.jpg", file:"이정현_부끄러움.jpg"},
      {title:"분노", titleEn:"Anger", src:"./assets/phone/gallery/jen-anger.webp", thumb:"./assets/phone/gallery/jen-anger-thumb.webp", download:"./assets/phone/gallery/jen-anger.jpg", file:"이정현_분노.jpg"},
      {title:"사랑에빠짐", titleEn:"In love", src:"./assets/phone/gallery/jen-inlove.webp", thumb:"./assets/phone/gallery/jen-inlove-thumb.webp", download:"./assets/phone/gallery/jen-inlove.jpg", file:"이정현_사랑에빠짐.jpg"},
      {title:"수줍을때", titleEn:"Shy", src:"./assets/phone/gallery/jen-bashful.webp", thumb:"./assets/phone/gallery/jen-bashful-thumb.webp", download:"./assets/phone/gallery/jen-bashful.jpg", file:"이정현_수줍을때.jpg"},
      {title:"슬픔", titleEn:"Sadness", src:"./assets/phone/gallery/jen-sad.webp", thumb:"./assets/phone/gallery/jen-sad-thumb.webp", download:"./assets/phone/gallery/jen-sad.jpg", file:"이정현_슬픔.jpg"},
      {title:"행복", titleEn:"Happiness", src:"./assets/phone/gallery/jen-happy.webp", thumb:"./assets/phone/gallery/jen-happy-thumb.webp", download:"./assets/phone/gallery/jen-happy.jpg", file:"이정현_행복.jpg"},
      {title:"행복2", titleEn:"Happiness 2", src:"./assets/phone/gallery/jen-happy2.webp", thumb:"./assets/phone/gallery/jen-happy2-thumb.webp", download:"./assets/phone/gallery/jen-happy2.jpg", file:"이정현_행복2.jpg"},
      {title:"와인한잔", titleEn:"A glass of wine", src:"./assets/phone/gallery/jen-wine.webp", thumb:"./assets/phone/gallery/jen-wine-thumb.webp", download:"./assets/phone/gallery/jen-wine.jpg", file:"이정현_와인한잔.jpg"},
      {title:"손내밀때", titleEn:"Reaching out", src:"./assets/phone/gallery/jen-reach.webp", thumb:"./assets/phone/gallery/jen-reach-thumb.webp", download:"./assets/phone/gallery/jen-reach.jpg", file:"이정현_손내밀때.jpg"},
      {title:"무표정", titleEn:"Blank", src:"./assets/phone/gallery/jen-blank.webp", thumb:"./assets/phone/gallery/jen-blank-thumb.webp", download:"./assets/phone/gallery/jen-blank.jpg", file:"이정현_무표정.jpg"},
      {title:"지침", titleEn:"Worn out", src:"./assets/phone/gallery/jen-tired.webp", thumb:"./assets/phone/gallery/jen-tired-thumb.webp", download:"./assets/phone/gallery/jen-tired.jpg", file:"이정현_지침.jpg"},
      {title:"생각에잠김", titleEn:"Lost in thought", src:"./assets/phone/gallery/jen-thought.webp", thumb:"./assets/phone/gallery/jen-thought-thumb.webp", download:"./assets/phone/gallery/jen-thought.jpg", file:"이정현_생각에잠김.jpg"},
      {title:"안경", titleEn:"Glasses", src:"./assets/phone/gallery/jen-glasses.webp", thumb:"./assets/phone/gallery/jen-glasses-thumb.webp", download:"./assets/phone/gallery/jen-glasses.jpg", file:"이정현_안경.jpg"},
      {title:"셀카", titleEn:"Selfie", src:"./assets/phone/gallery/jen-selfie.webp", thumb:"./assets/phone/gallery/jen-selfie-thumb.webp", download:"./assets/phone/gallery/jen-selfie.jpg", file:"이정현_셀카.jpg"},
      {title:"눈오는날", titleEn:"Snowy day", src:"./assets/phone/gallery/jen-snow.webp", thumb:"./assets/phone/gallery/jen-snow-thumb.webp", download:"./assets/phone/gallery/jen-snow.jpg", file:"이정현_눈오는날.jpg"}
    ]
  }
};
