// time, end 및 tokens[].time은 모두 해당 MP3 시작 기준 초입니다.
// lyricsFile이 있는 곡은 가사를 그 텍스트 파일에서 읽어 옵니다(한 줄 = 가사 한 줄, 빈 줄은 무시).
// lyricTimes[n]은 n번째 가사 줄이 시작되는 시각(초)입니다.
window.MUSIC_TRACKS = [
  {
    "id": "lim-kim",
    "title": "잘 알지도 못 하면서",
    "artist": "김예림",
    "group": "jen",
    "src": "./assets/audio/lim-kim.mp3",
    "duration": 317.727,
    "lyrics": [
      {
        "text": "잘 알지도 못 하면서",
        "time": 26.64,
        "tokens": [
          {
            "text": "잘 ",
            "time": 26.64
          },
          {
            "text": "알",
            "time": 27
          },
          {
            "text": "지",
            "time": 27.34
          },
          {
            "text": "도 ",
            "time": 27.84
          },
          {
            "text": "못 ",
            "time": 28.54
          },
          {
            "text": "하",
            "time": 29.08
          },
          {
            "text": "면",
            "time": 29.5
          },
          {
            "text": "서",
            "time": 29.95
          }
        ]
      },
      {
        "text": "다 알지도 못 하면서",
        "time": 30.07,
        "tokens": [
          {
            "text": "다 ",
            "time": 30.07
          },
          {
            "text": "알",
            "time": 30.33
          },
          {
            "text": "지",
            "time": 30.71
          },
          {
            "text": "도 ",
            "time": 31.17
          },
          {
            "text": "못 ",
            "time": 31.57
          },
          {
            "text": "하",
            "time": 31.9
          },
          {
            "text": "면",
            "time": 32.41
          },
          {
            "text": "서",
            "time": 32.75
          }
        ]
      },
      {
        "text": "왜 매번 날 다그치기만 해",
        "time": 33.31,
        "tokens": [
          {
            "text": "왜 ",
            "time": 33.31
          },
          {
            "text": "매",
            "time": 33.66
          },
          {
            "text": "번 ",
            "time": 34.5
          },
          {
            "text": "날 ",
            "time": 34.77
          },
          {
            "text": "다",
            "time": 35.75
          },
          {
            "text": "그",
            "time": 36.17
          },
          {
            "text": "치",
            "time": 36.84
          },
          {
            "text": "기",
            "time": 37.83
          },
          {
            "text": "만 ",
            "time": 39.08
          },
          {
            "text": "해",
            "time": 39.49
          }
        ]
      },
      {
        "text": "내가 아닌 날 말하고",
        "time": 39.99,
        "tokens": [
          {
            "text": "내",
            "time": 39.99
          },
          {
            "text": "가 ",
            "time": 40.33
          },
          {
            "text": "아",
            "time": 41.17
          },
          {
            "text": "닌 ",
            "time": 41.45
          },
          {
            "text": "날 ",
            "time": 41.87
          },
          {
            "text": "말",
            "time": 42.41
          },
          {
            "text": "하",
            "time": 42.83
          },
          {
            "text": "고",
            "time": 43.27
          }
        ]
      },
      {
        "text": "내가 없는 진실들로",
        "time": 43.61,
        "tokens": [
          {
            "text": "내",
            "time": 43.61
          },
          {
            "text": "가 ",
            "time": 43.95
          },
          {
            "text": "없",
            "time": 44.51
          },
          {
            "text": "는 ",
            "time": 44.8
          },
          {
            "text": "진",
            "time": 45.24
          },
          {
            "text": "실",
            "time": 45.59
          },
          {
            "text": "들",
            "time": 45.75
          },
          {
            "text": "로",
            "time": 46.16
          }
        ]
      },
      {
        "text": "그렇게 날 다그치기만 해",
        "time": 46.54,
        "tokens": [
          {
            "text": "그",
            "time": 46.54
          },
          {
            "text": "렇",
            "time": 47
          },
          {
            "text": "게 ",
            "time": 47.84
          },
          {
            "text": "날 ",
            "time": 48.47
          },
          {
            "text": "다",
            "time": 49.08
          },
          {
            "text": "그",
            "time": 49.5
          },
          {
            "text": "치",
            "time": 50.33
          },
          {
            "text": "기",
            "time": 51.16
          },
          {
            "text": "만 ",
            "time": 52.21
          },
          {
            "text": "해",
            "time": 52.82
          }
        ]
      },
      {
        "text": "어디에도 내 쉴 곳은 없네",
        "time": 53.34,
        "tokens": [
          {
            "text": "어",
            "time": 53.34
          },
          {
            "text": "디",
            "time": 53.65
          },
          {
            "text": "에",
            "time": 54.5
          },
          {
            "text": "도 ",
            "time": 55.61
          },
          {
            "text": "내 ",
            "time": 56.16
          },
          {
            "text": "쉴 ",
            "time": 57
          },
          {
            "text": "곳",
            "time": 57.83
          },
          {
            "text": "은 ",
            "time": 58.24
          },
          {
            "text": "없",
            "time": 59.08
          },
          {
            "text": "네",
            "time": 59.49
          }
        ]
      },
      {
        "text": "길 잃은 어린 소녀의 노래",
        "time": 59.84,
        "tokens": [
          {
            "text": "길 ",
            "time": 59.84
          },
          {
            "text": "잃",
            "time": 60.33
          },
          {
            "text": "은 ",
            "time": 61.17
          },
          {
            "text": "어",
            "time": 62.41
          },
          {
            "text": "린 ",
            "time": 62.83
          },
          {
            "text": "소",
            "time": 63.25
          },
          {
            "text": "녀",
            "time": 63.66
          },
          {
            "text": "의 ",
            "time": 64.5
          },
          {
            "text": "노",
            "time": 65.54
          },
          {
            "text": "래",
            "time": 66.15
          }
        ]
      },
      {
        "text": "익숙해진 두려움과",
        "time": 66.57,
        "tokens": [
          {
            "text": "익",
            "time": 66.57
          },
          {
            "text": "숙",
            "time": 66.91
          },
          {
            "text": "해",
            "time": 67.24
          },
          {
            "text": "진 ",
            "time": 67.84
          },
          {
            "text": "두",
            "time": 68.17
          },
          {
            "text": "려",
            "time": 68.54
          },
          {
            "text": "움",
            "time": 69.08
          },
          {
            "text": "과",
            "time": 69.5
          }
        ]
      },
      {
        "text": "몸에 배인 침묵 속에",
        "time": 69.89,
        "tokens": [
          {
            "text": "몸",
            "time": 69.89
          },
          {
            "text": "에 ",
            "time": 70.33
          },
          {
            "text": "배",
            "time": 70.6
          },
          {
            "text": "인 ",
            "time": 71.16
          },
          {
            "text": "침",
            "time": 71.48
          },
          {
            "text": "묵 ",
            "time": 72.1
          },
          {
            "text": "속",
            "time": 72.41
          },
          {
            "text": "에",
            "time": 72.83
          }
        ]
      },
      {
        "text": "외로움도 무뎌져만 가네",
        "time": 73.19,
        "tokens": [
          {
            "text": "외",
            "time": 73.19
          },
          {
            "text": "로",
            "time": 73.66
          },
          {
            "text": "움",
            "time": 74.5
          },
          {
            "text": "도 ",
            "time": 75.14
          },
          {
            "text": "무",
            "time": 75.75
          },
          {
            "text": "뎌",
            "time": 76.16
          },
          {
            "text": "져",
            "time": 77
          },
          {
            "text": "만 ",
            "time": 77.42
          },
          {
            "text": "가",
            "time": 77.83
          },
          {
            "text": "네",
            "time": 78.5
          }
        ]
      },
      {
        "text": "날 미워하지 마",
        "time": 78.8,
        "tokens": [
          {
            "text": "날 ",
            "time": 78.8
          },
          {
            "text": "미",
            "time": 79.51
          },
          {
            "text": "워",
            "time": 80.33
          },
          {
            "text": "하",
            "time": 81.16
          },
          {
            "text": "지 ",
            "time": 82.41
          },
          {
            "text": "마",
            "time": 82.83
          }
        ]
      },
      {
        "text": "내가 아닌 나를 나인 것처럼",
        "parallel": true
      },
      {
        "text": "날 미워하지 마",
        "time": 85.28,
        "tokens": [
          {
            "text": "날 ",
            "time": 85.28
          },
          {
            "text": "미",
            "time": 86.17
          },
          {
            "text": "워",
            "time": 87
          },
          {
            "text": "하",
            "time": 87.83
          },
          {
            "text": "지 ",
            "time": 89.08
          },
          {
            "text": "마",
            "time": 89.5
          }
        ]
      },
      {
        "text": "왜 내가 아닌 나를 나라고 믿어",
        "parallel": true
      },
      {
        "text": "날 미워하지 마",
        "time": 91.9,
        "tokens": [
          {
            "text": "날 ",
            "time": 91.9
          },
          {
            "text": "미",
            "time": 92.41
          },
          {
            "text": "워",
            "time": 92.84
          },
          {
            "text": "하",
            "time": 93.17
          },
          {
            "text": "지 ",
            "time": 93.66
          },
          {
            "text": "마",
            "time": 94.5
          }
        ]
      },
      {
        "text": "날 미워하지 마",
        "parallel": true
      },
      {
        "text": "알 수 없는 사람들과",
        "time": 100.11,
        "tokens": [
          {
            "text": "알 ",
            "time": 100.11
          },
          {
            "text": "수 ",
            "time": 100.33
          },
          {
            "text": "없",
            "time": 100.63
          },
          {
            "text": "는 ",
            "time": 101.16
          },
          {
            "text": "사",
            "time": 101.48
          },
          {
            "text": "람",
            "time": 101.88
          },
          {
            "text": "들",
            "time": 102.41
          },
          {
            "text": "과",
            "time": 102.83
          }
        ]
      },
      {
        "text": "다른 색의 표정과 말",
        "time": 103.36,
        "tokens": [
          {
            "text": "다",
            "time": 103.36
          },
          {
            "text": "른 ",
            "time": 103.5
          },
          {
            "text": "색",
            "time": 103.98
          },
          {
            "text": "의 ",
            "time": 104.33
          },
          {
            "text": "표",
            "time": 104.77
          },
          {
            "text": "정",
            "time": 105.23
          },
          {
            "text": "과 ",
            "time": 105.74
          },
          {
            "text": "말",
            "time": 106.04
          }
        ]
      },
      {
        "text": "넌 대체 내게 뭘 원하는데",
        "time": 106.73,
        "tokens": [
          {
            "text": "넌 ",
            "time": 106.73
          },
          {
            "text": "대",
            "time": 107.01
          },
          {
            "text": "체 ",
            "time": 107.69
          },
          {
            "text": "내",
            "time": 108.08
          },
          {
            "text": "게 ",
            "time": 109.09
          },
          {
            "text": "뭘 ",
            "time": 109.5
          },
          {
            "text": "원",
            "time": 110.33
          },
          {
            "text": "하",
            "time": 111.16
          },
          {
            "text": "는",
            "time": 112.01
          },
          {
            "text": "데",
            "time": 112.83
          }
        ]
      },
      {
        "text": "조심스런 맘 졸이며",
        "time": 113.33,
        "tokens": [
          {
            "text": "조",
            "time": 113.33
          },
          {
            "text": "심",
            "time": 113.53
          },
          {
            "text": "스",
            "time": 113.98
          },
          {
            "text": "런 ",
            "time": 114.51
          },
          {
            "text": "맘 ",
            "time": 114.8
          },
          {
            "text": "졸",
            "time": 115.21
          },
          {
            "text": "이",
            "time": 115.75
          },
          {
            "text": "며",
            "time": 116.17
          }
        ]
      },
      {
        "text": "겨우 한 걸음 내딛어",
        "time": 116.58,
        "tokens": [
          {
            "text": "겨",
            "time": 116.58
          },
          {
            "text": "우 ",
            "time": 116.95
          },
          {
            "text": "한 ",
            "time": 117.21
          },
          {
            "text": "걸",
            "time": 117.65
          },
          {
            "text": "음 ",
            "time": 117.84
          },
          {
            "text": "내",
            "time": 118.51
          },
          {
            "text": "딛",
            "time": 118.92
          },
          {
            "text": "어",
            "time": 119.35
          }
        ]
      },
      {
        "text": "이 세상이 난 너무 무서워",
        "time": 119.89,
        "tokens": [
          {
            "text": "이 ",
            "time": 119.89
          },
          {
            "text": "세",
            "time": 120.34
          },
          {
            "text": "상",
            "time": 120.63
          },
          {
            "text": "이 ",
            "time": 121.17
          },
          {
            "text": "난 ",
            "time": 121.83
          },
          {
            "text": "너",
            "time": 122.84
          },
          {
            "text": "무 ",
            "time": 123.66
          },
          {
            "text": "무",
            "time": 124.5
          },
          {
            "text": "서",
            "time": 125.34
          },
          {
            "text": "워",
            "time": 126.16
          }
        ]
      },
      {
        "text": "어디에도 내 쉴 곳은 없네",
        "time": 126.82,
        "tokens": [
          {
            "text": "어",
            "time": 126.82
          },
          {
            "text": "디",
            "time": 127.41
          },
          {
            "text": "에",
            "time": 127.83
          },
          {
            "text": "도 ",
            "time": 128.25
          },
          {
            "text": "내 ",
            "time": 128.54
          },
          {
            "text": "쉴 ",
            "time": 129.08
          },
          {
            "text": "곳",
            "time": 129.5
          },
          {
            "text": "은 ",
            "time": 129.83
          },
          {
            "text": "없",
            "time": 130.21
          },
          {
            "text": "네",
            "time": 130.75
          }
        ]
      },
      {
        "text": "I was off in some empty daydream",
        "time": 130.94,
        "tokens": [
          {
            "text": "I ",
            "time": 130.94
          },
          {
            "text": "was ",
            "time": 131.16
          },
          {
            "text": "off ",
            "time": 131.58
          },
          {
            "text": "in ",
            "time": 132
          },
          {
            "text": "some ",
            "time": 132.41
          },
          {
            "text": "empty ",
            "time": 132.84
          },
          {
            "text": "daydream",
            "time": 133.25
          }
        ]
      },
      {
        "text": "길 잃은 어린 소녀의 노래",
        "time": 133.56,
        "tokens": [
          {
            "text": "길 ",
            "time": 133.56
          },
          {
            "text": "잃",
            "time": 133.79
          },
          {
            "text": "은 ",
            "time": 134.08
          },
          {
            "text": "어",
            "time": 134.5
          },
          {
            "text": "린 ",
            "time": 134.9
          },
          {
            "text": "소",
            "time": 135.23
          },
          {
            "text": "녀",
            "time": 135.74
          },
          {
            "text": "의 ",
            "time": 136.17
          },
          {
            "text": "노",
            "time": 136.59
          },
          {
            "text": "래",
            "time": 136.82
          }
        ]
      },
      {
        "text": "She waved hello silent like a mime",
        "time": 137.11,
        "tokens": [
          {
            "text": "She ",
            "time": 137.11
          },
          {
            "text": "waved ",
            "time": 137.53
          },
          {
            "text": "hello ",
            "time": 137.83
          },
          {
            "text": "silent ",
            "time": 138.25
          },
          {
            "text": "like ",
            "time": 138.88
          },
          {
            "text": "a ",
            "time": 139.08
          },
          {
            "text": "mime",
            "time": 139.5
          }
        ]
      },
      {
        "text": "익숙해진 두려움과",
        "time": 140.24,
        "tokens": [
          {
            "text": "익",
            "time": 140.24
          },
          {
            "text": "숙",
            "time": 140.36
          },
          {
            "text": "해",
            "time": 140.56
          },
          {
            "text": "진 ",
            "time": 141.16
          },
          {
            "text": "두",
            "time": 141.45
          },
          {
            "text": "려",
            "time": 141.84
          },
          {
            "text": "움",
            "time": 142.41
          },
          {
            "text": "과",
            "time": 142.83
          }
        ]
      },
      {
        "text": "몸에 배인 침묵 속에",
        "time": 143.29,
        "tokens": [
          {
            "text": "몸",
            "time": 143.29
          },
          {
            "text": "에 ",
            "time": 143.66
          },
          {
            "text": "배",
            "time": 143.97
          },
          {
            "text": "인 ",
            "time": 144.5
          },
          {
            "text": "침",
            "time": 144.82
          },
          {
            "text": "묵 ",
            "time": 145.39
          },
          {
            "text": "속",
            "time": 145.97
          },
          {
            "text": "에",
            "time": 146.16
          }
        ]
      },
      {
        "text": "외로움도 무뎌져만 가네",
        "time": 146.72,
        "tokens": [
          {
            "text": "외",
            "time": 146.72
          },
          {
            "text": "로",
            "time": 146.91
          },
          {
            "text": "움",
            "time": 147.3
          },
          {
            "text": "도 ",
            "time": 147.83
          },
          {
            "text": "무",
            "time": 148.51
          },
          {
            "text": "뎌",
            "time": 149.09
          },
          {
            "text": "져",
            "time": 149.5
          },
          {
            "text": "만 ",
            "time": 149.77
          },
          {
            "text": "가",
            "time": 150.22
          },
          {
            "text": "네",
            "time": 151.17
          }
        ]
      },
      {
        "text": "날 미워하지 마",
        "time": 151.96,
        "tokens": [
          {
            "text": "날 ",
            "time": 151.96
          },
          {
            "text": "미",
            "time": 152.83
          },
          {
            "text": "워",
            "time": 153.24
          },
          {
            "text": "하",
            "time": 153.46
          },
          {
            "text": "지 ",
            "time": 154.5
          },
          {
            "text": "마",
            "time": 155.75
          }
        ]
      },
      {
        "text": "내가 아닌 나를 나인 것처럼",
        "parallel": true
      },
      {
        "text": "날 미워하지 마",
        "time": 158.84,
        "tokens": [
          {
            "text": "날 ",
            "time": 158.84
          },
          {
            "text": "미",
            "time": 159.28
          },
          {
            "text": "워",
            "time": 159.5
          },
          {
            "text": "하",
            "time": 160.33
          },
          {
            "text": "지 ",
            "time": 161.16
          },
          {
            "text": "마",
            "time": 162.41
          }
        ]
      },
      {
        "text": "왜 내가 아닌 나를 나라고 믿어",
        "parallel": true
      },
      {
        "text": "언제부턴가 넌",
        "time": 165.26,
        "tokens": [
          {
            "text": "언",
            "time": 165.26
          },
          {
            "text": "제",
            "time": 165.74
          },
          {
            "text": "부",
            "time": 166.16
          },
          {
            "text": "턴",
            "time": 166.85
          },
          {
            "text": "가 ",
            "time": 167.83
          },
          {
            "text": "넌",
            "time": 169.49
          }
        ],
        "end": 170.33
      },
      {
        "text": "날 조르고 밀어",
        "tokens": [
          {
            "text": "날 ",
            "time": 170.33
          },
          {
            "text": "조",
            "time": 171.14
          },
          {
            "text": "르",
            "time": 171.59
          },
          {
            "text": "고 ",
            "time": 172.01
          },
          {
            "text": "밀",
            "time": 172.4
          },
          {
            "text": "어",
            "time": 172.83
          }
        ],
        "time": 170.33,
        "estimatedStart": true
      },
      {
        "text": "No alarms and no surprises please",
        "time": 174.27,
        "tokens": [
          {
            "text": "No ",
            "time": 174.27
          },
          {
            "text": "alarms ",
            "time": 174.5
          },
          {
            "text": "and ",
            "time": 175.34
          },
          {
            "text": "no ",
            "time": 175.74
          },
          {
            "text": "surprises ",
            "time": 176.17
          },
          {
            "text": "please",
            "time": 178.24
          }
        ]
      },
      {
        "text": "날 미워하지 마",
        "time": 178.7,
        "tokens": [
          {
            "text": "날 ",
            "time": 178.7
          },
          {
            "text": "미",
            "time": 179.5
          },
          {
            "text": "워",
            "time": 180.13
          },
          {
            "text": "하",
            "time": 181.16
          },
          {
            "text": "지 ",
            "time": 182.42
          },
          {
            "text": "마",
            "time": 182.83
          }
        ]
      },
      {
        "text": "내가 아닌 나를 나인 것처럼",
        "parallel": true
      },
      {
        "text": "날 미워하지 마",
        "time": 185.32,
        "tokens": [
          {
            "text": "날 ",
            "time": 185.32
          },
          {
            "text": "미",
            "time": 185.75
          },
          {
            "text": "워",
            "time": 186.16
          },
          {
            "text": "하",
            "time": 186.84
          },
          {
            "text": "지 ",
            "time": 187.83
          },
          {
            "text": "마",
            "time": 189.08
          }
        ]
      },
      {
        "text": "왜 내가 아닌 나를 나라고 믿어",
        "parallel": true
      },
      {
        "text": "날 미워하지 마",
        "time": 191.93,
        "tokens": [
          {
            "text": "날 ",
            "time": 191.93
          },
          {
            "text": "미",
            "time": 192.83
          },
          {
            "text": "워",
            "time": 193.66
          },
          {
            "text": "하",
            "time": 194.5
          },
          {
            "text": "지 ",
            "time": 195.23
          },
          {
            "text": "마",
            "time": 195.74
          }
        ]
      },
      {
        "text": "날 미워하지 마",
        "parallel": true
      },
      {
        "text": "날 사랑하지 마",
        "time": 201.93,
        "end": 205,
        "tokens": [
          {
            "text": "날 ",
            "time": 201.93
          },
          {
            "text": "사",
            "time": 202.4
          },
          {
            "text": "랑",
            "time": 202.64
          },
          {
            "text": "하",
            "time": 202.84
          },
          {
            "text": "지 ",
            "time": 203.54
          },
          {
            "text": "마",
            "time": 204.5
          }
        ]
      },
      {
        "text": "Oh-woah-woah"
      },
      {
        "text": "Oh-woah-woah"
      },
      {
        "text": "차가운 새벽 겨울",
        "time": 230.63,
        "tokens": [
          {
            "text": "차",
            "time": 230.63
          },
          {
            "text": "가",
            "time": 230.76
          },
          {
            "text": "운 ",
            "time": 231.17
          },
          {
            "text": "새",
            "time": 231.47
          },
          {
            "text": "벽 ",
            "time": 231.63
          },
          {
            "text": "겨",
            "time": 231.89
          },
          {
            "text": "울",
            "time": 232.42
          }
        ],
        "end": 232.83
      },
      {
        "text": "누군가의 손에 이끌려",
        "tokens": [
          {
            "text": "누",
            "time": 232.83
          },
          {
            "text": "군",
            "time": 233.26
          },
          {
            "text": "가",
            "time": 233.7
          },
          {
            "text": "의 ",
            "time": 234.07
          },
          {
            "text": "손",
            "time": 234.5
          },
          {
            "text": "에 ",
            "time": 234.82
          },
          {
            "text": "이",
            "time": 235.34
          },
          {
            "text": "끌",
            "time": 235.74
          },
          {
            "text": "려",
            "time": 236.16
          }
        ],
        "time": 232.83,
        "estimatedStart": true
      },
      {
        "text": "이별을 말하지 못하고",
        "time": 236.62,
        "tokens": [
          {
            "text": "이",
            "time": 236.62
          },
          {
            "text": "별",
            "time": 236.82
          },
          {
            "text": "을 ",
            "time": 237.01
          },
          {
            "text": "말",
            "time": 237.45
          },
          {
            "text": "하",
            "time": 237.83
          },
          {
            "text": "지 ",
            "time": 238.29
          },
          {
            "text": "못",
            "time": 238.53
          },
          {
            "text": "하",
            "time": 239.07
          },
          {
            "text": "고",
            "time": 239.5
          }
        ]
      },
      {
        "text": "멀리 낯선 하늘 아래 놓여진",
        "time": 239.99,
        "tokens": [
          {
            "text": "멀",
            "time": 239.99
          },
          {
            "text": "리 ",
            "time": 240.4
          },
          {
            "text": "낯",
            "time": 240.78
          },
          {
            "text": "선 ",
            "time": 241.04
          },
          {
            "text": "하",
            "time": 241.17
          },
          {
            "text": "늘 ",
            "time": 241.89
          },
          {
            "text": "아",
            "time": 242.21
          },
          {
            "text": "래 ",
            "time": 242.47
          },
          {
            "text": "놓",
            "time": 242.84
          },
          {
            "text": "여",
            "time": 243.26
          },
          {
            "text": "진",
            "time": 243.66
          }
        ]
      },
      {
        "text": "익숙하지 않은 사람들",
        "time": 243.92,
        "tokens": [
          {
            "text": "익",
            "time": 243.92
          },
          {
            "text": "숙",
            "time": 244.08
          },
          {
            "text": "하",
            "time": 244.5
          },
          {
            "text": "지 ",
            "time": 244.88
          },
          {
            "text": "않",
            "time": 245.21
          },
          {
            "text": "은 ",
            "time": 245.51
          },
          {
            "text": "사",
            "time": 245.75
          },
          {
            "text": "람",
            "time": 246.03
          },
          {
            "text": "들",
            "time": 246.17
          }
        ],
        "end": 246.58
      },
      {
        "text": "거대한 세상의 분노에",
        "tokens": [
          {
            "text": "거",
            "time": 246.58
          },
          {
            "text": "대",
            "time": 246.83
          },
          {
            "text": "한 ",
            "time": 246.97
          },
          {
            "text": "세",
            "time": 247.45
          },
          {
            "text": "상",
            "time": 247.83
          },
          {
            "text": "의 ",
            "time": 248.22
          },
          {
            "text": "분",
            "time": 248.56
          },
          {
            "text": "노",
            "time": 249.08
          },
          {
            "text": "에",
            "time": 249.5
          }
        ],
        "time": 246.58,
        "estimatedStart": true
      },
      {
        "text": "나는 나를 지켜야 했어",
        "time": 249.98,
        "tokens": [
          {
            "text": "나",
            "time": 249.98
          },
          {
            "text": "는 ",
            "time": 250.4
          },
          {
            "text": "나",
            "time": 250.73
          },
          {
            "text": "를 ",
            "time": 251.05
          },
          {
            "text": "지",
            "time": 251.16
          },
          {
            "text": "켜",
            "time": 251.58
          },
          {
            "text": "야 ",
            "time": 251.94
          },
          {
            "text": "했",
            "time": 252.41
          },
          {
            "text": "어",
            "time": 252.73
          }
        ]
      },
      {
        "text": "그렇게 나를 지켜내야 했어",
        "time": 253.16,
        "tokens": [
          {
            "text": "그",
            "time": 253.16
          },
          {
            "text": "렇",
            "time": 253.45
          },
          {
            "text": "게 ",
            "time": 253.67
          },
          {
            "text": "나",
            "time": 254.08
          },
          {
            "text": "를 ",
            "time": 254.5
          },
          {
            "text": "지",
            "time": 255.19
          },
          {
            "text": "켜",
            "time": 255.77
          },
          {
            "text": "내",
            "time": 256.16
          },
          {
            "text": "야 ",
            "time": 256.58
          },
          {
            "text": "했",
            "time": 256.79
          },
          {
            "text": "어",
            "time": 257
          }
        ]
      },
      {
        "text": "차가운 새벽 겨울",
        "time": 257.41,
        "tokens": [
          {
            "text": "차",
            "time": 257.41
          },
          {
            "text": "가",
            "time": 257.52
          },
          {
            "text": "운 ",
            "time": 257.84
          },
          {
            "text": "새",
            "time": 258.26
          },
          {
            "text": "벽 ",
            "time": 258.53
          },
          {
            "text": "겨",
            "time": 259.08
          },
          {
            "text": "울",
            "time": 259.49
          }
        ],
        "end": 259.94
      },
      {
        "text": "누군가의 손에 이끌려",
        "tokens": [
          {
            "text": "누",
            "time": 259.94
          },
          {
            "text": "군",
            "time": 260.14
          },
          {
            "text": "가",
            "time": 260.33
          },
          {
            "text": "의 ",
            "time": 260.74
          },
          {
            "text": "손",
            "time": 261.17
          },
          {
            "text": "에 ",
            "time": 261.65
          },
          {
            "text": "이",
            "time": 262
          },
          {
            "text": "끌",
            "time": 262.41
          },
          {
            "text": "려",
            "time": 262.84
          }
        ],
        "time": 259.94,
        "estimatedStart": true
      },
      {
        "text": "이별을 말하지 못하고",
        "time": 263.2,
        "tokens": [
          {
            "text": "이",
            "time": 263.2
          },
          {
            "text": "별",
            "time": 263.47
          },
          {
            "text": "을 ",
            "time": 263.66
          },
          {
            "text": "말",
            "time": 264.11
          },
          {
            "text": "하",
            "time": 264.5
          },
          {
            "text": "지 ",
            "time": 264.92
          },
          {
            "text": "못",
            "time": 265.19
          },
          {
            "text": "하",
            "time": 265.75
          },
          {
            "text": "고",
            "time": 266.17
          }
        ]
      },
      {
        "text": "멀리 낯선 하늘 아래 놓여진",
        "time": 266.51,
        "tokens": [
          {
            "text": "멀",
            "time": 266.51
          },
          {
            "text": "리 ",
            "time": 266.68
          },
          {
            "text": "낯",
            "time": 267.01
          },
          {
            "text": "선 ",
            "time": 267.44
          },
          {
            "text": "하",
            "time": 267.83
          },
          {
            "text": "늘 ",
            "time": 268.29
          },
          {
            "text": "아",
            "time": 268.67
          },
          {
            "text": "래 ",
            "time": 269.08
          },
          {
            "text": "놓",
            "time": 269.5
          },
          {
            "text": "여",
            "time": 269.94
          },
          {
            "text": "진",
            "time": 270.17
          }
        ]
      },
      {
        "text": "익숙하지 않은 사람들",
        "time": 270.32,
        "tokens": [
          {
            "text": "익",
            "time": 270.32
          },
          {
            "text": "숙",
            "time": 270.75
          },
          {
            "text": "하",
            "time": 271.03
          },
          {
            "text": "지 ",
            "time": 271.16
          },
          {
            "text": "않",
            "time": 271.87
          },
          {
            "text": "은 ",
            "time": 272.17
          },
          {
            "text": "사",
            "time": 272.42
          },
          {
            "text": "람",
            "time": 272.69
          },
          {
            "text": "들",
            "time": 272.84
          }
        ],
        "end": 273.25
      },
      {
        "text": "거대한 세상의 분노에",
        "tokens": [
          {
            "text": "거",
            "time": 273.25
          },
          {
            "text": "대",
            "time": 273.5
          },
          {
            "text": "한 ",
            "time": 273.74
          },
          {
            "text": "세",
            "time": 274.11
          },
          {
            "text": "상",
            "time": 274.5
          },
          {
            "text": "의 ",
            "time": 274.87
          },
          {
            "text": "분",
            "time": 275.21
          },
          {
            "text": "노",
            "time": 275.81
          },
          {
            "text": "에",
            "time": 276.16
          }
        ],
        "time": 273.25,
        "estimatedStart": true
      },
      {
        "text": "나는 나를 지켜야 했어",
        "time": 276.5,
        "tokens": [
          {
            "text": "나",
            "time": 276.5
          },
          {
            "text": "는 ",
            "time": 276.84
          },
          {
            "text": "나",
            "time": 277
          },
          {
            "text": "를 ",
            "time": 277.41
          },
          {
            "text": "지",
            "time": 277.71
          },
          {
            "text": "켜",
            "time": 278.34
          },
          {
            "text": "야 ",
            "time": 278.69
          },
          {
            "text": "했",
            "time": 279.08
          },
          {
            "text": "어",
            "time": 279.5
          }
        ]
      },
      {
        "text": "그렇게 나를 지켜내야 했어",
        "time": 279.87,
        "tokens": [
          {
            "text": "그",
            "time": 279.87
          },
          {
            "text": "렇",
            "time": 281.17
          },
          {
            "text": "게 ",
            "time": 281.79
          },
          {
            "text": "나",
            "time": 282.83
          },
          {
            "text": "를 ",
            "time": 283.46
          },
          {
            "text": "지",
            "time": 284.5
          },
          {
            "text": "켜",
            "time": 285.75
          },
          {
            "text": "내",
            "time": 286.16
          },
          {
            "text": "야 ",
            "time": 286.99
          },
          {
            "text": "했",
            "time": 287.83
          },
          {
            "text": "어",
            "time": 288.24
          }
        ]
      },
      {
        "text": "나를 지켜야 했어",
        "time": 288.61,
        "tokens": [
          {
            "text": "나",
            "time": 288.61
          },
          {
            "text": "를 ",
            "time": 289.5
          },
          {
            "text": "지",
            "time": 290.32
          },
          {
            "text": "켜",
            "time": 291.16
          },
          {
            "text": "야 ",
            "time": 292.83
          },
          {
            "text": "했",
            "time": 293.66
          },
          {
            "text": "어",
            "time": 294.5
          }
        ]
      },
      {
        "text": "나를 지켜야 했어",
        "time": 294.97,
        "end": 298.1,
        "tokens": [
          {
            "text": "나",
            "time": 294.97
          },
          {
            "text": "를 ",
            "time": 295.4
          },
          {
            "text": "지",
            "time": 295.73
          },
          {
            "text": "켜",
            "time": 296.16
          },
          {
            "text": "야 ",
            "time": 296.49
          },
          {
            "text": "했",
            "time": 297
          },
          {
            "text": "어",
            "time": 297.84
          }
        ]
      },
      {
        "text": "Oh-woah-woah"
      }
    ]
  },
  {
    "id": "never-gonna-be-alone",
    "title": "Never Gonna Be Alone",
    "artist": "LIM KIM",
    "group": "jen",
    "src": "./assets/audio/never-gonna-be-alone.mp3",
    "duration": 207.647,
    "lyricsFile": "./content/lyrics/never-gonna-be-alone.txt",
    "lyricTimes": [
      19.18,
      23.71,
      28.36,
      32.78,
      38.54,
      41.98,
      46.53,
      50.04,
      55.15,
      58.01,
      60.3,
      62.55,
      64.82,
      67.17,
      69.42,
      93.41,
      99.17,
      102.14,
      104.68,
      111.68,
      115.4,
      120.86,
      125.1,
      131.07,
      133.41,
      135.71,
      138.03,
      140.26,
      142.54,
      149.43,
      151.73,
      153.99,
      156.24,
      158.54,
      160.84,
      167.74,
      169.97,
      172.29,
      174.6,
      176.88,
      179.18
    ],
    "lyrics": []
  },
  {
    "id": "park-ji-yoon",
    "title": "봄눈 (Spring Snow)",
    "artist": "박지윤",
    "group": "jen",
    "src": "./assets/audio/park-ji-yoon.mp3",
    "duration": 214.204,
    "lyrics": [
      {
        "text": "자 내얘기를 들어보렴",
        "time": 0.78,
        "tokens": [
          {
            "text": "자 ",
            "time": 0.78
          },
          {
            "text": "내",
            "time": 1.54
          },
          {
            "text": "얘",
            "time": 2.29
          },
          {
            "text": "기",
            "time": 3.06
          },
          {
            "text": "를 ",
            "time": 3.53
          },
          {
            "text": "들",
            "time": 4.31
          },
          {
            "text": "어",
            "time": 5.51
          },
          {
            "text": "보",
            "time": 6.26
          },
          {
            "text": "렴",
            "time": 7.49
          }
        ]
      },
      {
        "text": "따뜻한 차 한잔 두고서",
        "time": 9.75,
        "tokens": [
          {
            "text": "따",
            "time": 9.75
          },
          {
            "text": "뜻",
            "time": 10.23
          },
          {
            "text": "한 ",
            "time": 11.03
          },
          {
            "text": "차 ",
            "time": 11.97
          },
          {
            "text": "한",
            "time": 12.47
          },
          {
            "text": "잔 ",
            "time": 13.44
          },
          {
            "text": "두",
            "time": 14.16
          },
          {
            "text": "고",
            "time": 15.42
          },
          {
            "text": "서",
            "time": 16.92
          }
        ]
      },
      {
        "text": "오늘은 참 맑은 하루지",
        "time": 17.4,
        "tokens": [
          {
            "text": "오",
            "time": 17.4
          },
          {
            "text": "늘",
            "time": 17.67
          },
          {
            "text": "은 ",
            "time": 18.16
          },
          {
            "text": "참 ",
            "time": 18.94
          },
          {
            "text": "맑",
            "time": 19.43
          },
          {
            "text": "은 ",
            "time": 19.9
          },
          {
            "text": "하",
            "time": 20.4
          },
          {
            "text": "루",
            "time": 21.36
          },
          {
            "text": "지",
            "time": 22.1
          }
        ]
      },
      {
        "text": "몇 년 전에 그날도 그랬듯이",
        "time": 24.06,
        "tokens": [
          {
            "text": "몇 ",
            "time": 24.06
          },
          {
            "text": "년 ",
            "time": 25.34
          },
          {
            "text": "전",
            "time": 26.32
          },
          {
            "text": "에 ",
            "time": 27.54
          },
          {
            "text": "그",
            "time": 28.34
          },
          {
            "text": "날",
            "time": 28.83
          },
          {
            "text": "도 ",
            "time": 29.33
          },
          {
            "text": "그",
            "time": 30.31
          },
          {
            "text": "랬",
            "time": 31.28
          },
          {
            "text": "듯",
            "time": 32.53
          },
          {
            "text": "이",
            "time": 33.31
          }
        ]
      },
      {
        "text": "유난히 덥던 그 여름날",
        "time": 34.04,
        "tokens": [
          {
            "text": "유",
            "time": 34.04
          },
          {
            "text": "난",
            "time": 34.83
          },
          {
            "text": "히 ",
            "time": 35.51
          },
          {
            "text": "덥",
            "time": 36.03
          },
          {
            "text": "던 ",
            "time": 37.23
          },
          {
            "text": "그 ",
            "time": 38.02
          },
          {
            "text": "여",
            "time": 38.36
          },
          {
            "text": "름",
            "time": 39.47
          },
          {
            "text": "날",
            "time": 40.46
          }
        ]
      },
      {
        "text": "유난히 춥던 그해 가을 겨울",
        "time": 41.45,
        "tokens": [
          {
            "text": "유",
            "time": 41.45
          },
          {
            "text": "난",
            "time": 41.98
          },
          {
            "text": "히 ",
            "time": 42.41
          },
          {
            "text": "춥",
            "time": 43.24
          },
          {
            "text": "던 ",
            "time": 43.89
          },
          {
            "text": "그",
            "time": 45.15
          },
          {
            "text": "해 ",
            "time": 45.42
          },
          {
            "text": "가",
            "time": 45.97
          },
          {
            "text": "을 ",
            "time": 46.41
          },
          {
            "text": "겨",
            "time": 47.16
          },
          {
            "text": "울",
            "time": 47.4
          }
        ]
      },
      {
        "text": "계절을 견디고",
        "time": 48.01,
        "tokens": [
          {
            "text": "계",
            "time": 48.01
          },
          {
            "text": "절",
            "time": 48.4
          },
          {
            "text": "을 ",
            "time": 49.16
          },
          {
            "text": "견",
            "time": 49.4
          },
          {
            "text": "디",
            "time": 50.15
          },
          {
            "text": "고",
            "time": 51.14
          }
        ]
      },
      {
        "text": "이렇게 마주 앉은 그대여",
        "time": 51.38,
        "tokens": [
          {
            "text": "이",
            "time": 51.38
          },
          {
            "text": "렇",
            "time": 51.85
          },
          {
            "text": "게 ",
            "time": 52.15
          },
          {
            "text": "마",
            "time": 52.47
          },
          {
            "text": "주 ",
            "time": 52.88
          },
          {
            "text": "앉",
            "time": 53.34
          },
          {
            "text": "은 ",
            "time": 54.08
          },
          {
            "text": "그",
            "time": 54.34
          },
          {
            "text": "대",
            "time": 55.07
          },
          {
            "text": "여",
            "time": 55.35
          }
        ]
      },
      {
        "text": "벚꽃은 봄눈 되어 하얗게 덮인거리",
        "time": 56.09,
        "tokens": [
          {
            "text": "벚",
            "time": 56.09
          },
          {
            "text": "꽃",
            "time": 56.81
          },
          {
            "text": "은 ",
            "time": 57.32
          },
          {
            "text": "봄",
            "time": 57.66
          },
          {
            "text": "눈 ",
            "time": 59.28
          },
          {
            "text": "되",
            "time": 59.79
          },
          {
            "text": "어 ",
            "time": 61.29
          },
          {
            "text": "하",
            "time": 61.78
          },
          {
            "text": "얗",
            "time": 62.29
          },
          {
            "text": "게 ",
            "time": 62.76
          },
          {
            "text": "덮",
            "time": 63.26
          },
          {
            "text": "인",
            "time": 64.24
          },
          {
            "text": "거",
            "time": 65.23
          },
          {
            "text": "리",
            "time": 66.72
          }
        ]
      },
      {
        "text": "겨울의 문을 띄우듯 돋아난 사랑",
        "time": 67.22,
        "tokens": [
          {
            "text": "겨",
            "time": 67.22
          },
          {
            "text": "울",
            "time": 67.75
          },
          {
            "text": "의 ",
            "time": 68.22
          },
          {
            "text": "문",
            "time": 69.21
          },
          {
            "text": "을 ",
            "time": 70.7
          },
          {
            "text": "띄",
            "time": 71.2
          },
          {
            "text": "우",
            "time": 72.7
          },
          {
            "text": "듯 ",
            "time": 73.18
          },
          {
            "text": "돋",
            "time": 73.95
          },
          {
            "text": "아",
            "time": 74.44
          },
          {
            "text": "난 ",
            "time": 75.15
          },
          {
            "text": "사",
            "time": 75.69
          },
          {
            "text": "랑",
            "time": 77.13
          }
        ]
      },
      {
        "text": "처음으로 말을 놓았던",
        "time": 78.13,
        "tokens": [
          {
            "text": "처",
            "time": 78.13
          },
          {
            "text": "음",
            "time": 78.62
          },
          {
            "text": "으",
            "time": 79.13
          },
          {
            "text": "로 ",
            "time": 79.62
          },
          {
            "text": "말",
            "time": 79.96
          },
          {
            "text": "을 ",
            "time": 80.61
          },
          {
            "text": "놓",
            "time": 81.08
          },
          {
            "text": "았",
            "time": 81.88
          },
          {
            "text": "던",
            "time": 82.57
          }
        ]
      },
      {
        "text": "어색했던 그 날의 우리 모습",
        "time": 83.09,
        "tokens": [
          {
            "text": "어",
            "time": 83.09
          },
          {
            "text": "색",
            "time": 83.59
          },
          {
            "text": "했",
            "time": 84.1
          },
          {
            "text": "던 ",
            "time": 84.59
          },
          {
            "text": "그 ",
            "time": 85.08
          },
          {
            "text": "날",
            "time": 85.6
          },
          {
            "text": "의 ",
            "time": 86.86
          },
          {
            "text": "우",
            "time": 87.59
          },
          {
            "text": "리 ",
            "time": 88.59
          },
          {
            "text": "모",
            "time": 89.05
          },
          {
            "text": "습",
            "time": 89.82
          }
        ]
      },
      {
        "text": "돌아보면 쑥스럽지만",
        "time": 91.04,
        "tokens": [
          {
            "text": "돌",
            "time": 91.04
          },
          {
            "text": "아",
            "time": 91.58
          },
          {
            "text": "보",
            "time": 91.82
          },
          {
            "text": "면 ",
            "time": 92.03
          },
          {
            "text": "쑥",
            "time": 92.56
          },
          {
            "text": "스",
            "time": 93.03
          },
          {
            "text": "럽",
            "time": 93.28
          },
          {
            "text": "지",
            "time": 93.78
          },
          {
            "text": "만",
            "time": 94.02
          }
        ]
      },
      {
        "text": "손끝에 닿을 듯이 닿지 않던 그대는",
        "time": 94.76,
        "tokens": [
          {
            "text": "손",
            "time": 94.76
          },
          {
            "text": "끝",
            "time": 95
          },
          {
            "text": "에 ",
            "time": 95.52
          },
          {
            "text": "닿",
            "time": 95.79
          },
          {
            "text": "을 ",
            "time": 96.51
          },
          {
            "text": "듯",
            "time": 97.01
          },
          {
            "text": "이 ",
            "time": 98.47
          },
          {
            "text": "닿",
            "time": 98.97
          },
          {
            "text": "지 ",
            "time": 99.48
          },
          {
            "text": "않",
            "time": 99.75
          },
          {
            "text": "던 ",
            "time": 100.51
          },
          {
            "text": "그",
            "time": 100.96
          },
          {
            "text": "대",
            "time": 101.94
          },
          {
            "text": "는",
            "time": 102.46
          }
        ]
      },
      {
        "text": "몇 년이 지난 지금도 그대로인데",
        "time": 102.95,
        "tokens": [
          {
            "text": "몇 ",
            "time": 102.95
          },
          {
            "text": "년",
            "time": 103.23
          },
          {
            "text": "이 ",
            "time": 103.95
          },
          {
            "text": "지",
            "time": 104.4
          },
          {
            "text": "난 ",
            "time": 104.93
          },
          {
            "text": "지",
            "time": 105.21
          },
          {
            "text": "금",
            "time": 105.69
          },
          {
            "text": "도 ",
            "time": 106.22
          },
          {
            "text": "그",
            "time": 106.92
          },
          {
            "text": "대",
            "time": 107.41
          },
          {
            "text": "로",
            "time": 107.75
          },
          {
            "text": "인",
            "time": 108.41
          },
          {
            "text": "데",
            "time": 108.9
          }
        ]
      },
      {
        "text": "하루에도 몇 번을 내게",
        "time": 109.84,
        "tokens": [
          {
            "text": "하",
            "time": 109.84
          },
          {
            "text": "루",
            "time": 110.41
          },
          {
            "text": "에",
            "time": 110.86
          },
          {
            "text": "도 ",
            "time": 111.36
          },
          {
            "text": "몇 ",
            "time": 111.69
          },
          {
            "text": "번",
            "time": 111.85
          },
          {
            "text": "을 ",
            "time": 112.38
          },
          {
            "text": "내",
            "time": 112.86
          },
          {
            "text": "게",
            "time": 113.11
          }
        ]
      },
      {
        "text": "물어봐도 나는 믿고 있어",
        "time": 113.36,
        "tokens": [
          {
            "text": "물",
            "time": 113.36
          },
          {
            "text": "어",
            "time": 113.84
          },
          {
            "text": "봐",
            "time": 114.35
          },
          {
            "text": "도 ",
            "time": 114.85
          },
          {
            "text": "나",
            "time": 115.4
          },
          {
            "text": "는 ",
            "time": 115.84
          },
          {
            "text": "믿",
            "time": 116.36
          },
          {
            "text": "고 ",
            "time": 116.82
          },
          {
            "text": "있",
            "time": 117.33
          },
          {
            "text": "어",
            "time": 117.83
          }
        ]
      },
      {
        "text": "떨어지지 않는 시들지 않은",
        "time": 118.12,
        "tokens": [
          {
            "text": "떨",
            "time": 118.12
          },
          {
            "text": "어",
            "time": 118.82
          },
          {
            "text": "지",
            "time": 119.57
          },
          {
            "text": "지 ",
            "time": 119.81
          },
          {
            "text": "않",
            "time": 120.27
          },
          {
            "text": "는 ",
            "time": 120.55
          },
          {
            "text": "시",
            "time": 120.79
          },
          {
            "text": "들",
            "time": 121.3
          },
          {
            "text": "지 ",
            "time": 121.56
          },
          {
            "text": "않",
            "time": 121.79
          },
          {
            "text": "은",
            "time": 122.54
          }
        ]
      },
      {
        "text": "그대라는 꽃잎",
        "time": 122.78,
        "end": 127.15,
        "tokens": [
          {
            "text": "그",
            "time": 122.78
          },
          {
            "text": "대",
            "time": 123.6
          },
          {
            "text": "라",
            "time": 124.23
          },
          {
            "text": "는 ",
            "time": 124.74
          },
          {
            "text": "꽃",
            "time": 125.52
          },
          {
            "text": "잎",
            "time": 126.74
          }
        ]
      },
      {
        "text": "처음으로 말을 놓았던",
        "time": 145.57,
        "tokens": [
          {
            "text": "처",
            "time": 145.57
          },
          {
            "text": "음",
            "time": 146.07
          },
          {
            "text": "으",
            "time": 146.57
          },
          {
            "text": "로 ",
            "time": 147.07
          },
          {
            "text": "말",
            "time": 147.56
          },
          {
            "text": "을 ",
            "time": 148.08
          },
          {
            "text": "놓",
            "time": 148.57
          },
          {
            "text": "았",
            "time": 149.33
          },
          {
            "text": "던",
            "time": 150.04
          }
        ]
      },
      {
        "text": "어색했던 그 날의 우리 모습",
        "time": 150.51,
        "tokens": [
          {
            "text": "어",
            "time": 150.51
          },
          {
            "text": "색",
            "time": 151.01
          },
          {
            "text": "했",
            "time": 151.54
          },
          {
            "text": "던 ",
            "time": 152.51
          },
          {
            "text": "그 ",
            "time": 153.01
          },
          {
            "text": "날",
            "time": 153.82
          },
          {
            "text": "의 ",
            "time": 154.5
          },
          {
            "text": "우",
            "time": 154.98
          },
          {
            "text": "리 ",
            "time": 156.02
          },
          {
            "text": "모",
            "time": 156.48
          },
          {
            "text": "습",
            "time": 157.25
          }
        ]
      },
      {
        "text": "돌아보면 쑥스럽지만",
        "time": 158.46,
        "tokens": [
          {
            "text": "돌",
            "time": 158.46
          },
          {
            "text": "아",
            "time": 159.01
          },
          {
            "text": "보",
            "time": 159.24
          },
          {
            "text": "면 ",
            "time": 159.45
          },
          {
            "text": "쑥",
            "time": 160.01
          },
          {
            "text": "스",
            "time": 160.46
          },
          {
            "text": "럽",
            "time": 160.72
          },
          {
            "text": "지",
            "time": 161.22
          },
          {
            "text": "만",
            "time": 161.44
          }
        ]
      },
      {
        "text": "손끝에 닿을 듯이 닿지 않던 그대는",
        "time": 161.96,
        "tokens": [
          {
            "text": "손",
            "time": 161.96
          },
          {
            "text": "끝",
            "time": 162.47
          },
          {
            "text": "에 ",
            "time": 162.98
          },
          {
            "text": "닿",
            "time": 163.25
          },
          {
            "text": "을 ",
            "time": 163.97
          },
          {
            "text": "듯",
            "time": 164.46
          },
          {
            "text": "이 ",
            "time": 164.95
          },
          {
            "text": "닿",
            "time": 165.93
          },
          {
            "text": "지 ",
            "time": 166.4
          },
          {
            "text": "않",
            "time": 167.19
          },
          {
            "text": "던 ",
            "time": 167.93
          },
          {
            "text": "그",
            "time": 168.38
          },
          {
            "text": "대",
            "time": 169.38
          },
          {
            "text": "는",
            "time": 169.89
          }
        ]
      },
      {
        "text": "몇 년이 지난 지금도 그대로인데",
        "time": 170.36,
        "tokens": [
          {
            "text": "몇 ",
            "time": 170.36
          },
          {
            "text": "년",
            "time": 171.13
          },
          {
            "text": "이 ",
            "time": 171.41
          },
          {
            "text": "지",
            "time": 171.9
          },
          {
            "text": "난 ",
            "time": 172.34
          },
          {
            "text": "지",
            "time": 172.64
          },
          {
            "text": "금",
            "time": 173.33
          },
          {
            "text": "도 ",
            "time": 173.64
          },
          {
            "text": "그",
            "time": 174.09
          },
          {
            "text": "대",
            "time": 174.33
          },
          {
            "text": "로",
            "time": 174.88
          },
          {
            "text": "인",
            "time": 175.23
          },
          {
            "text": "데",
            "time": 176.31
          }
        ]
      },
      {
        "text": "하루에도 몇 번을 내게",
        "time": 177.25,
        "tokens": [
          {
            "text": "하",
            "time": 177.25
          },
          {
            "text": "루",
            "time": 177.54
          },
          {
            "text": "에",
            "time": 177.75
          },
          {
            "text": "도 ",
            "time": 178.04
          },
          {
            "text": "몇 ",
            "time": 178.3
          },
          {
            "text": "번",
            "time": 178.79
          },
          {
            "text": "을 ",
            "time": 179.11
          },
          {
            "text": "내",
            "time": 179.83
          },
          {
            "text": "게",
            "time": 180.3
          }
        ]
      },
      {
        "text": "물어봐도 나는 믿고 있어",
        "time": 180.83,
        "tokens": [
          {
            "text": "물",
            "time": 180.83
          },
          {
            "text": "어",
            "time": 181.29
          },
          {
            "text": "봐",
            "time": 181.8
          },
          {
            "text": "도 ",
            "time": 182.28
          },
          {
            "text": "나",
            "time": 182.83
          },
          {
            "text": "는 ",
            "time": 183.27
          },
          {
            "text": "믿",
            "time": 183.81
          },
          {
            "text": "고 ",
            "time": 184.28
          },
          {
            "text": "있",
            "time": 184.75
          },
          {
            "text": "어",
            "time": 185.26
          }
        ]
      },
      {
        "text": "떨어지지 않는 시들지 않은",
        "time": 185.55,
        "tokens": [
          {
            "text": "떨",
            "time": 185.55
          },
          {
            "text": "어",
            "time": 186.25
          },
          {
            "text": "지",
            "time": 187.01
          },
          {
            "text": "지 ",
            "time": 187.33
          },
          {
            "text": "않",
            "time": 187.74
          },
          {
            "text": "는 ",
            "time": 187.98
          },
          {
            "text": "시",
            "time": 188.23
          },
          {
            "text": "들",
            "time": 188.75
          },
          {
            "text": "지 ",
            "time": 188.98
          },
          {
            "text": "않",
            "time": 189.21
          },
          {
            "text": "은",
            "time": 189.95
          }
        ]
      },
      {
        "text": "그대라는 꽃잎",
        "time": 190.19,
        "tokens": [
          {
            "text": "그",
            "time": 190.19
          },
          {
            "text": "대",
            "time": 190.98
          },
          {
            "text": "라",
            "time": 192.16
          },
          {
            "text": "는 ",
            "time": 192.73
          },
          {
            "text": "꽃",
            "time": 193.77
          },
          {
            "text": "잎",
            "time": 194.17
          }
        ]
      },
      {
        "text": "그대라는 꽃잎",
        "time": 197.89,
        "end": 204.5,
        "tokens": [
          {
            "text": "그",
            "time": 197.89
          },
          {
            "text": "대",
            "time": 199.15
          },
          {
            "text": "라",
            "time": 200.03
          },
          {
            "text": "는 ",
            "time": 200.94
          },
          {
            "text": "꽃",
            "time": 201.33
          },
          {
            "text": "잎",
            "time": 203.33
          }
        ]
      }
    ]
  },
  {
    "id": "kim-yuna",
    "title": "봄이 오면 (Piano ver.)",
    "artist": "김윤아",
    "group": "jen",
    "src": "./assets/audio/kim-yuna.mp3",
    "duration": 223.425,
    "lyrics": [
      {
        "text": "봄이 오면",
        "time": 2.58,
        "tokens": [
          {
            "text": "봄",
            "time": 2.58
          },
          {
            "text": "이 ",
            "time": 3.21
          },
          {
            "text": "오",
            "time": 3.83
          },
          {
            "text": "면",
            "time": 4.46
          }
        ]
      },
      {
        "text": "하얗게 핀 꽃 들녘으로",
        "time": 5.09,
        "tokens": [
          {
            "text": "하",
            "time": 5.09
          },
          {
            "text": "얗",
            "time": 5.71
          },
          {
            "text": "게 ",
            "time": 6.34
          },
          {
            "text": "핀 ",
            "time": 6.64
          },
          {
            "text": "꽃 ",
            "time": 7.51
          },
          {
            "text": "들",
            "time": 7.87
          },
          {
            "text": "녘",
            "time": 8.54
          },
          {
            "text": "으",
            "time": 8.84
          },
          {
            "text": "로",
            "time": 9.46
          }
        ]
      },
      {
        "text": "당신과 나 단둘이",
        "time": 10.08,
        "tokens": [
          {
            "text": "당",
            "time": 10.08
          },
          {
            "text": "신",
            "time": 10.66
          },
          {
            "text": "과 ",
            "time": 11.34
          },
          {
            "text": "나 ",
            "time": 11.67
          },
          {
            "text": "단",
            "time": 11.97
          },
          {
            "text": "둘",
            "time": 12.58
          },
          {
            "text": "이",
            "time": 13.22
          }
        ]
      },
      {
        "text": "봄 맞으러 가야지",
        "time": 13.84,
        "tokens": [
          {
            "text": "봄 ",
            "time": 13.84
          },
          {
            "text": "맞",
            "time": 15.09
          },
          {
            "text": "으",
            "time": 16.34
          },
          {
            "text": "러 ",
            "time": 17.24
          },
          {
            "text": "가",
            "time": 18.22
          },
          {
            "text": "야",
            "time": 18.83
          },
          {
            "text": "지",
            "time": 19.46
          }
        ]
      },
      {
        "text": "바구니엔 앵두와 풀꽃 가득 담아",
        "time": 20.09,
        "tokens": [
          {
            "text": "바",
            "time": 20.09
          },
          {
            "text": "구",
            "time": 20.71
          },
          {
            "text": "니",
            "time": 21.34
          },
          {
            "text": "엔 ",
            "time": 21.96
          },
          {
            "text": "앵",
            "time": 22.58
          },
          {
            "text": "두",
            "time": 23.21
          },
          {
            "text": "와 ",
            "time": 23.84
          },
          {
            "text": "풀",
            "time": 24.46
          },
          {
            "text": "꽃 ",
            "time": 25.07
          },
          {
            "text": "가",
            "time": 25.72
          },
          {
            "text": "득 ",
            "time": 26.04
          },
          {
            "text": "담",
            "time": 26.34
          },
          {
            "text": "아",
            "time": 26.96
          }
        ]
      },
      {
        "text": "하얗고 붉은 향기 가득",
        "time": 27.58,
        "tokens": [
          {
            "text": "하",
            "time": 27.58
          },
          {
            "text": "얗",
            "time": 28.22
          },
          {
            "text": "고 ",
            "time": 28.56
          },
          {
            "text": "붉",
            "time": 28.83
          },
          {
            "text": "은 ",
            "time": 29.46
          },
          {
            "text": "향",
            "time": 30.08
          },
          {
            "text": "기 ",
            "time": 30.41
          },
          {
            "text": "가",
            "time": 30.71
          },
          {
            "text": "득",
            "time": 31.34
          }
        ]
      },
      {
        "text": "봄 맞으러 가야지",
        "time": 31.96,
        "end": 35.98,
        "tokens": [
          {
            "text": "봄 ",
            "time": 31.96
          },
          {
            "text": "맞",
            "time": 32.59
          },
          {
            "text": "으",
            "time": 33.22
          },
          {
            "text": "러 ",
            "time": 33.84
          },
          {
            "text": "가",
            "time": 34.46
          },
          {
            "text": "야",
            "time": 35.1
          },
          {
            "text": "지",
            "time": 35.72
          }
        ]
      },
      {
        "text": "봄이 오면",
        "time": 60.08,
        "tokens": [
          {
            "text": "봄",
            "time": 60.08
          },
          {
            "text": "이 ",
            "time": 60.72
          },
          {
            "text": "오",
            "time": 61.35
          },
          {
            "text": "면",
            "time": 61.95
          }
        ]
      },
      {
        "text": "연둣빛 고운 숲속으로",
        "time": 63.17,
        "tokens": [
          {
            "text": "연",
            "time": 63.17
          },
          {
            "text": "둣",
            "time": 63.8
          },
          {
            "text": "빛 ",
            "time": 64.13
          },
          {
            "text": "고",
            "time": 64.44
          },
          {
            "text": "운 ",
            "time": 65.09
          },
          {
            "text": "숲",
            "time": 65.71
          },
          {
            "text": "속",
            "time": 66.07
          },
          {
            "text": "으",
            "time": 66.34
          },
          {
            "text": "로",
            "time": 66.96
          }
        ]
      },
      {
        "text": "어리고 단비 마시러",
        "time": 67.6,
        "tokens": [
          {
            "text": "어",
            "time": 67.6
          },
          {
            "text": "리",
            "time": 68.17
          },
          {
            "text": "고 ",
            "time": 68.83
          },
          {
            "text": "단",
            "time": 69.47
          },
          {
            "text": "비 ",
            "time": 70.05
          },
          {
            "text": "마",
            "time": 70.39
          },
          {
            "text": "시",
            "time": 70.72
          },
          {
            "text": "러",
            "time": 71.33
          }
        ]
      },
      {
        "text": "봄 맞으러 가야지",
        "time": 71.63,
        "tokens": [
          {
            "text": "봄 ",
            "time": 71.63
          },
          {
            "text": "맞",
            "time": 72.58
          },
          {
            "text": "으",
            "time": 73.21
          },
          {
            "text": "러 ",
            "time": 74.46
          },
          {
            "text": "가",
            "time": 75.09
          },
          {
            "text": "야",
            "time": 75.71
          },
          {
            "text": "지",
            "time": 76.33
          }
        ]
      },
      {
        "text": "풀 무덤에 새까만 앙금 모두 묻고",
        "time": 77.58,
        "tokens": [
          {
            "text": "풀 ",
            "time": 77.58
          },
          {
            "text": "무",
            "time": 78.22
          },
          {
            "text": "덤",
            "time": 78.84
          },
          {
            "text": "에 ",
            "time": 79.46
          },
          {
            "text": "새",
            "time": 80.08
          },
          {
            "text": "까",
            "time": 80.71
          },
          {
            "text": "만 ",
            "time": 81.02
          },
          {
            "text": "앙",
            "time": 81.34
          },
          {
            "text": "금 ",
            "time": 81.66
          },
          {
            "text": "모",
            "time": 82.58
          },
          {
            "text": "두 ",
            "time": 83.21
          },
          {
            "text": "묻",
            "time": 83.83
          },
          {
            "text": "고",
            "time": 84.15
          }
        ]
      },
      {
        "text": "마음엔 한껏 꽃피워",
        "time": 85.08,
        "tokens": [
          {
            "text": "마",
            "time": 85.08
          },
          {
            "text": "음",
            "time": 85.69
          },
          {
            "text": "엔 ",
            "time": 86.33
          },
          {
            "text": "한",
            "time": 86.97
          },
          {
            "text": "껏 ",
            "time": 87.54
          },
          {
            "text": "꽃",
            "time": 87.9
          },
          {
            "text": "피",
            "time": 88.21
          },
          {
            "text": "워",
            "time": 88.84
          }
        ]
      },
      {
        "text": "봄 맞으러 가야지",
        "time": 89.46,
        "end": 93.4,
        "tokens": [
          {
            "text": "봄 ",
            "time": 89.46
          },
          {
            "text": "맞",
            "time": 90.08
          },
          {
            "text": "으",
            "time": 90.71
          },
          {
            "text": "러 ",
            "time": 91.33
          },
          {
            "text": "가",
            "time": 91.96
          },
          {
            "text": "야",
            "time": 92.34
          },
          {
            "text": "지",
            "time": 92.59
          }
        ]
      },
      {
        "text": "봄바람 부는 흰 꽃",
        "time": 98.21,
        "tokens": [
          {
            "text": "봄",
            "time": 98.21
          },
          {
            "text": "바",
            "time": 98.52
          },
          {
            "text": "람 ",
            "time": 98.84
          },
          {
            "text": "부",
            "time": 99.16
          },
          {
            "text": "는 ",
            "time": 99.45
          },
          {
            "text": "흰 ",
            "time": 100.08
          },
          {
            "text": "꽃",
            "time": 100.71
          }
        ]
      },
      {
        "text": "들녘에 시름을 벗고",
        "time": 101.33,
        "tokens": [
          {
            "text": "들",
            "time": 101.33
          },
          {
            "text": "녘",
            "time": 101.96
          },
          {
            "text": "에 ",
            "time": 102.59
          },
          {
            "text": "시",
            "time": 103.21
          },
          {
            "text": "름",
            "time": 103.83
          },
          {
            "text": "을 ",
            "time": 104.47
          },
          {
            "text": "벗",
            "time": 105.4
          },
          {
            "text": "고",
            "time": 106.34
          }
        ]
      },
      {
        "text": "다정한 당신을 가만히 안으면",
        "time": 107.59,
        "tokens": [
          {
            "text": "다",
            "time": 107.59
          },
          {
            "text": "정",
            "time": 108.2
          },
          {
            "text": "한 ",
            "time": 109.16
          },
          {
            "text": "당",
            "time": 110.71
          },
          {
            "text": "신",
            "time": 111.66
          },
          {
            "text": "을 ",
            "time": 112.58
          },
          {
            "text": "가",
            "time": 113.21
          },
          {
            "text": "만",
            "time": 114.15
          },
          {
            "text": "히 ",
            "time": 114.83
          },
          {
            "text": "안",
            "time": 115.42
          },
          {
            "text": "으",
            "time": 116.34
          },
          {
            "text": "면",
            "time": 117.58
          }
        ]
      },
      {
        "text": "마음엔 온통 봄이",
        "time": 118.16,
        "tokens": [
          {
            "text": "마",
            "time": 118.16
          },
          {
            "text": "음",
            "time": 118.84
          },
          {
            "text": "엔 ",
            "time": 119.46
          },
          {
            "text": "온",
            "time": 120.08
          },
          {
            "text": "통 ",
            "time": 120.71
          },
          {
            "text": "봄",
            "time": 121.33
          },
          {
            "text": "이",
            "time": 121.96
          }
        ]
      },
      {
        "text": "봄이 흐드러지고",
        "time": 122.59,
        "tokens": [
          {
            "text": "봄",
            "time": 122.59
          },
          {
            "text": "이 ",
            "time": 123.22
          },
          {
            "text": "흐",
            "time": 123.83
          },
          {
            "text": "드",
            "time": 124.46
          },
          {
            "text": "러",
            "time": 125.08
          },
          {
            "text": "지",
            "time": 125.71
          },
          {
            "text": "고",
            "time": 126.34
          }
        ]
      },
      {
        "text": "들녘은 활짝 피어나네",
        "time": 127.58,
        "end": 134.6,
        "tokens": [
          {
            "text": "들",
            "time": 127.58
          },
          {
            "text": "녘",
            "time": 128.21
          },
          {
            "text": "은 ",
            "time": 128.86
          },
          {
            "text": "활",
            "time": 129.8
          },
          {
            "text": "짝 ",
            "time": 130.72
          },
          {
            "text": "피",
            "time": 131.34
          },
          {
            "text": "어",
            "time": 131.97
          },
          {
            "text": "나",
            "time": 132.59
          },
          {
            "text": "네",
            "time": 133.84
          }
        ]
      },
      {
        "text": "봄이 오면",
        "time": 137.9,
        "tokens": [
          {
            "text": "봄",
            "time": 137.9
          },
          {
            "text": "이 ",
            "time": 138.22
          },
          {
            "text": "오",
            "time": 138.83
          },
          {
            "text": "면",
            "time": 139.46
          }
        ]
      },
      {
        "text": "봄바람 부는 연못으로",
        "time": 140.09,
        "tokens": [
          {
            "text": "봄",
            "time": 140.09
          },
          {
            "text": "바",
            "time": 140.7
          },
          {
            "text": "람 ",
            "time": 141.03
          },
          {
            "text": "부",
            "time": 141.65
          },
          {
            "text": "는 ",
            "time": 141.96
          },
          {
            "text": "연",
            "time": 142.6
          },
          {
            "text": "못",
            "time": 143.21
          },
          {
            "text": "으",
            "time": 143.83
          },
          {
            "text": "로",
            "time": 144.46
          }
        ]
      },
      {
        "text": "당신과 나 단둘이",
        "time": 145.08,
        "tokens": [
          {
            "text": "당",
            "time": 145.08
          },
          {
            "text": "신",
            "time": 145.71
          },
          {
            "text": "과 ",
            "time": 146.33
          },
          {
            "text": "나 ",
            "time": 146.65
          },
          {
            "text": "단",
            "time": 146.96
          },
          {
            "text": "둘",
            "time": 147.51
          },
          {
            "text": "이",
            "time": 148.21
          }
        ]
      },
      {
        "text": "노 저으러 가야지",
        "time": 148.83,
        "tokens": [
          {
            "text": "노 ",
            "time": 148.83
          },
          {
            "text": "저",
            "time": 149.46
          },
          {
            "text": "으",
            "time": 150.07
          },
          {
            "text": "러 ",
            "time": 151.34
          },
          {
            "text": "가",
            "time": 152.59
          },
          {
            "text": "야",
            "time": 153.21
          },
          {
            "text": "지",
            "time": 153.83
          }
        ]
      },
      {
        "text": "나룻배에 가는 겨울 오는 봄 싣고",
        "time": 155.08,
        "tokens": [
          {
            "text": "나",
            "time": 155.08
          },
          {
            "text": "룻",
            "time": 155.71
          },
          {
            "text": "배",
            "time": 156.33
          },
          {
            "text": "에 ",
            "time": 156.65
          },
          {
            "text": "가",
            "time": 157.58
          },
          {
            "text": "는 ",
            "time": 158.21
          },
          {
            "text": "겨",
            "time": 158.84
          },
          {
            "text": "울 ",
            "time": 159.15
          },
          {
            "text": "오",
            "time": 159.46
          },
          {
            "text": "는 ",
            "time": 160.08
          },
          {
            "text": "봄 ",
            "time": 160.72
          },
          {
            "text": "싣",
            "time": 161.34
          },
          {
            "text": "고",
            "time": 161.96
          }
        ]
      },
      {
        "text": "노래하는 당신과 나",
        "time": 162.58,
        "tokens": [
          {
            "text": "노",
            "time": 162.58
          },
          {
            "text": "래",
            "time": 163.21
          },
          {
            "text": "하",
            "time": 163.83
          },
          {
            "text": "는 ",
            "time": 164.15
          },
          {
            "text": "당",
            "time": 164.46
          },
          {
            "text": "신",
            "time": 165.07
          },
          {
            "text": "과 ",
            "time": 165.71
          },
          {
            "text": "나",
            "time": 166.34
          }
        ]
      },
      {
        "text": "봄 맞으러 가야지",
        "time": 166.96,
        "end": 170.7,
        "tokens": [
          {
            "text": "봄 ",
            "time": 166.96
          },
          {
            "text": "맞",
            "time": 167.59
          },
          {
            "text": "으",
            "time": 168.22
          },
          {
            "text": "러 ",
            "time": 168.83
          },
          {
            "text": "가",
            "time": 169.46
          },
          {
            "text": "야",
            "time": 169.74
          },
          {
            "text": "지",
            "time": 170.09
          }
        ]
      },
      {
        "text": "봄이 오면",
        "time": 173.84,
        "tokens": [
          {
            "text": "봄",
            "time": 173.84
          },
          {
            "text": "이 ",
            "time": 174.46
          },
          {
            "text": "오",
            "time": 175.09
          },
          {
            "text": "면",
            "time": 176.96
          }
        ]
      },
      {
        "text": "봄이 오면",
        "time": 178.22,
        "tokens": [
          {
            "text": "봄",
            "time": 178.22
          },
          {
            "text": "이 ",
            "time": 179.16
          },
          {
            "text": "오",
            "time": 180.08
          },
          {
            "text": "면",
            "time": 181.34
          }
        ]
      },
      {
        "text": "봄이 오면",
        "time": 183.83,
        "tokens": [
          {
            "text": "봄",
            "time": 183.83
          },
          {
            "text": "이 ",
            "time": 185.09
          },
          {
            "text": "오",
            "time": 186.34
          },
          {
            "text": "면",
            "time": 186.96
          }
        ]
      },
      {
        "text": "봄이 오면",
        "time": 188.21,
        "tokens": [
          {
            "text": "봄",
            "time": 188.21
          },
          {
            "text": "이 ",
            "time": 189.16
          },
          {
            "text": "오",
            "time": 190.09
          },
          {
            "text": "면",
            "time": 191.34
          }
        ]
      },
      {
        "text": "봄이 오면",
        "time": 193.84,
        "end": 197.2,
        "tokens": [
          {
            "text": "봄",
            "time": 193.84
          },
          {
            "text": "이 ",
            "time": 195.09
          },
          {
            "text": "오",
            "time": 195.71
          },
          {
            "text": "면",
            "time": 196.65
          }
        ]
      }
    ]
  },
  {
    "id": "park-ji-yoon-road",
    "title": "너에게 가는 길",
    "artist": "박지윤",
    "group": "jen",
    "src": "./assets/audio/park-ji-yoon-road.mp3",
    "duration": 260.963,
    "lyricsFile": "./content/lyrics/park-ji-yoon-road.txt",
    "lyricTimes": [
      8.65,
      17.6,
      25.75,
      34.24,
      42.28,
      50.66,
      58.83,
      67.05,
      75.27,
      83.5,
      91.68,
      108.08,
      116.05,
      124.45,
      132.44,
      140.91,
      149.1,
      157.24,
      165.54,
      180.43,
      184.98,
      188.61,
      192.57,
      202.46,
      210.68,
      218.9,
      227.1
    ],
    "lyrics": []
  },
  {
    "id": "number-1",
    "title": "Number 1",
    "artist": "투개월",
    "group": "jen",
    "src": "./assets/audio/number-1.mp3",
    "duration": 202.318,
    "lyricsFile": "./content/lyrics/number-1.txt",
    "lyricTimes": [
      7.11,
      10.77,
      14.5,
      18.14,
      21.84,
      25.64,
      29.27,
      32.92,
      37.05,
      40.82,
      44.45,
      55.5,
      59.24,
      62.95,
      66.67,
      69.84,
      74.03,
      77.28,
      79.07,
      88.78,
      92.47,
      96.13,
      99.38,
      103.1,
      106.77,
      110.9,
      114.17,
      117.91,
      121.56,
      125.71,
      129.4,
      133.1,
      140.47,
      144.2,
      147.91,
      151.54,
      155.25,
      158.43,
      162.64,
      165.84,
      167.69,
      171.48,
      182.46,
      184.79,
      188.53,
      192.29
    ],
    "lyrics": []
  },
  {
    "id": "seo-in-guk",
    "title": "애기야",
    "artist": "서인국",
    "group": "yujeong",
    "src": "./assets/audio/seo-in-guk.mp3",
    "duration": 228.101,
    "lyricsFile": "./content/lyrics/seo-in-guk.txt",
    "lyricTimes": [
      16.93,
      24.04,
      31.15,
      38.26,
      47.15,
      54.26,
      59.6,
      63.15,
      66.71,
      70.26,
      73.82,
      80.93,
      93.37,
      100.49,
      107.6,
      114.71,
      123.6,
      130.71,
      136.04,
      139.6,
      143.15,
      146.71,
      150.26,
      157.37,
      164.49,
      168.04,
      171.6,
      175.15,
      182.26,
      185.82,
      189.37,
      192.93,
      196.49,
      203.6
    ],
    "lyrics": []
  },
  {
    "id": "two-months",
    "title": "니 생각",
    "artist": "투개월",
    "group": "yujeong",
    "src": "./assets/audio/two-months.mp3",
    "duration": 207.543,
    "lyrics": [
      {
        "text": "니 생각에 하루가 다 갔어",
        "time": 14.81,
        "tokens": [
          {
            "text": "니 ",
            "time": 14.81
          },
          {
            "text": "생",
            "time": 15.22
          },
          {
            "text": "각",
            "time": 16.79
          },
          {
            "text": "에 ",
            "time": 17.61
          },
          {
            "text": "하",
            "time": 18.07
          },
          {
            "text": "루",
            "time": 18.63
          },
          {
            "text": "가 ",
            "time": 19.3
          },
          {
            "text": "다 ",
            "time": 19.72
          },
          {
            "text": "갔",
            "time": 20.3
          },
          {
            "text": "어",
            "time": 21.15
          }
        ]
      },
      {
        "text": "뭐 하나 되는 게 없어",
        "time": 21.97,
        "tokens": [
          {
            "text": "뭐 ",
            "time": 21.97
          },
          {
            "text": "하",
            "time": 22.65
          },
          {
            "text": "나 ",
            "time": 23.27
          },
          {
            "text": "되",
            "time": 24.35
          },
          {
            "text": "는 ",
            "time": 25.36
          },
          {
            "text": "게 ",
            "time": 26.05
          },
          {
            "text": "없",
            "time": 27.04
          },
          {
            "text": "어",
            "time": 28.32
          }
        ]
      },
      {
        "text": "도대체 내게 무슨 일 생긴거니",
        "time": 28.73,
        "tokens": [
          {
            "text": "도",
            "time": 28.73
          },
          {
            "text": "대",
            "time": 29.07
          },
          {
            "text": "체 ",
            "time": 29.47
          },
          {
            "text": "내",
            "time": 30.03
          },
          {
            "text": "게 ",
            "time": 30.44
          },
          {
            "text": "무",
            "time": 31.09
          },
          {
            "text": "슨 ",
            "time": 31.79
          },
          {
            "text": "일 ",
            "time": 32.13
          },
          {
            "text": "생",
            "time": 32.8
          },
          {
            "text": "긴",
            "time": 33.21
          },
          {
            "text": "거",
            "time": 33.78
          },
          {
            "text": "니",
            "time": 34.6
          }
        ]
      },
      {
        "text": "너 너란 말이니",
        "time": 35.56,
        "end": 38.58,
        "tokens": [
          {
            "text": "너 ",
            "time": 35.56
          },
          {
            "text": "너",
            "time": 36.14
          },
          {
            "text": "란 ",
            "time": 36.42
          },
          {
            "text": "말",
            "time": 36.91
          },
          {
            "text": "이",
            "time": 37.15
          },
          {
            "text": "니",
            "time": 37.71
          }
        ]
      },
      {
        "text": "만지작거리는 전화기엔 (니가 원하지 않을)",
        "time": 41.83
      },
      {
        "text": "귀찮은 친구 메시지만 (우우우우)",
        "time": 49.02
      },
      {
        "text": "도대체 내게 무슨 일 생긴 거니 (그대여)",
        "time": 55.77
      },
      {
        "text": "다 너 때문이야",
        "time": 62.65,
        "end": 65.9,
        "tokens": [
          {
            "text": "다 ",
            "time": 62.65
          },
          {
            "text": "너 ",
            "time": 63.33
          },
          {
            "text": "때",
            "time": 63.95
          },
          {
            "text": "문",
            "time": 64.66
          },
          {
            "text": "이",
            "time": 65.05
          },
          {
            "text": "야",
            "time": 65.4
          }
        ]
      },
      {
        "text": "아 사랑하나봐 어쩌라구 나",
        "time": 67.6,
        "tokens": [
          {
            "text": "아 ",
            "time": 67.6
          },
          {
            "text": "사",
            "time": 68.44
          },
          {
            "text": "랑",
            "time": 69.28
          },
          {
            "text": "하",
            "time": 70.14
          },
          {
            "text": "나",
            "time": 70.64
          },
          {
            "text": "봐 ",
            "time": 70.98
          },
          {
            "text": "어",
            "time": 71.52
          },
          {
            "text": "쩌",
            "time": 71.82
          },
          {
            "text": "라",
            "time": 72.66
          },
          {
            "text": "구 ",
            "time": 73.23
          },
          {
            "text": "나",
            "time": 73.95
          }
        ]
      },
      {
        "text": "빠져들면 한없이 한없이 끝없는데",
        "time": 74.36,
        "tokens": [
          {
            "text": "빠",
            "time": 74.36
          },
          {
            "text": "져",
            "time": 75.2
          },
          {
            "text": "들",
            "time": 76.03
          },
          {
            "text": "면 ",
            "time": 76.5
          },
          {
            "text": "한",
            "time": 76.9
          },
          {
            "text": "없",
            "time": 77.35
          },
          {
            "text": "이 ",
            "time": 77.73
          },
          {
            "text": "한",
            "time": 78.21
          },
          {
            "text": "없",
            "time": 78.58
          },
          {
            "text": "이 ",
            "time": 79.02
          },
          {
            "text": "끝",
            "time": 79.41
          },
          {
            "text": "없",
            "time": 80.12
          },
          {
            "text": "는",
            "time": 80.77
          },
          {
            "text": "데",
            "time": 81.12
          }
        ]
      },
      {
        "text": "내 가슴이여 준비되었니",
        "time": 81.83,
        "tokens": [
          {
            "text": "내 ",
            "time": 81.83
          },
          {
            "text": "가",
            "time": 82.47
          },
          {
            "text": "슴",
            "time": 82.8
          },
          {
            "text": "이",
            "time": 83.12
          },
          {
            "text": "여 ",
            "time": 83.48
          },
          {
            "text": "준",
            "time": 83.66
          },
          {
            "text": "비",
            "time": 84.08
          },
          {
            "text": "되",
            "time": 84.5
          },
          {
            "text": "었",
            "time": 84.93
          },
          {
            "text": "니",
            "time": 85.34
          }
        ]
      },
      {
        "text": "그를 사랑하려 해",
        "time": 86.17,
        "end": 89.32,
        "tokens": [
          {
            "text": "그",
            "time": 86.17
          },
          {
            "text": "를 ",
            "time": 86.28
          },
          {
            "text": "사",
            "time": 86.64
          },
          {
            "text": "랑",
            "time": 87.02
          },
          {
            "text": "하",
            "time": 87.55
          },
          {
            "text": "려 ",
            "time": 87.78
          },
          {
            "text": "해",
            "time": 88.5
          }
        ]
      },
      {
        "text": "아 사랑하나봐 어쩌라구 나",
        "time": 125.05,
        "tokens": [
          {
            "text": "아 ",
            "time": 125.05
          },
          {
            "text": "사",
            "time": 125.49
          },
          {
            "text": "랑",
            "time": 125.9
          },
          {
            "text": "하",
            "time": 126.74
          },
          {
            "text": "나",
            "time": 127.6
          },
          {
            "text": "봐 ",
            "time": 128.11
          },
          {
            "text": "어",
            "time": 128.44
          },
          {
            "text": "쩌",
            "time": 129.03
          },
          {
            "text": "라",
            "time": 129.29
          },
          {
            "text": "구 ",
            "time": 130.13
          },
          {
            "text": "나",
            "time": 130.96
          }
        ]
      },
      {
        "text": "빠져들면 한없이 한없이 끝없는데",
        "time": 131.83,
        "tokens": [
          {
            "text": "빠",
            "time": 131.83
          },
          {
            "text": "져",
            "time": 132.65
          },
          {
            "text": "들",
            "time": 133.08
          },
          {
            "text": "면 ",
            "time": 133.49
          },
          {
            "text": "한",
            "time": 133.98
          },
          {
            "text": "없",
            "time": 134.36
          },
          {
            "text": "이 ",
            "time": 134.8
          },
          {
            "text": "한",
            "time": 135.11
          },
          {
            "text": "없",
            "time": 135.67
          },
          {
            "text": "이 ",
            "time": 136.06
          },
          {
            "text": "끝",
            "time": 136.47
          },
          {
            "text": "없",
            "time": 136.88
          },
          {
            "text": "는",
            "time": 137.76
          },
          {
            "text": "데",
            "time": 138.59
          }
        ]
      },
      {
        "text": "내 가슴이여 준비되었니",
        "time": 139.34,
        "tokens": [
          {
            "text": "내 ",
            "time": 139.34
          },
          {
            "text": "가",
            "time": 139.92
          },
          {
            "text": "슴",
            "time": 140.26
          },
          {
            "text": "이",
            "time": 140.58
          },
          {
            "text": "여 ",
            "time": 140.94
          },
          {
            "text": "준",
            "time": 141.14
          },
          {
            "text": "비",
            "time": 141.67
          },
          {
            "text": "되",
            "time": 141.97
          },
          {
            "text": "었",
            "time": 142.37
          },
          {
            "text": "니",
            "time": 142.81
          }
        ]
      },
      {
        "text": "그를 사랑하려 해",
        "time": 143.64,
        "end": 146.71,
        "tokens": [
          {
            "text": "그",
            "time": 143.64
          },
          {
            "text": "를 ",
            "time": 143.78
          },
          {
            "text": "사",
            "time": 144.14
          },
          {
            "text": "랑",
            "time": 144.48
          },
          {
            "text": "하",
            "time": 144.89
          },
          {
            "text": "려 ",
            "time": 145.27
          },
          {
            "text": "해",
            "time": 146.2
          }
        ]
      },
      {
        "text": "아플 수 있겠지 너 저 멀리 딴",
        "time": 149.19,
        "tokens": [
          {
            "text": "아",
            "time": 149.19
          },
          {
            "text": "플 ",
            "time": 149.57
          },
          {
            "text": "수 ",
            "time": 150
          },
          {
            "text": "있",
            "time": 150.41
          },
          {
            "text": "겠",
            "time": 151.7
          },
          {
            "text": "지 ",
            "time": 152.11
          },
          {
            "text": "너 ",
            "time": 152.52
          },
          {
            "text": "저 ",
            "time": 152.96
          },
          {
            "text": "멀",
            "time": 153.78
          },
          {
            "text": "리 ",
            "time": 154.21
          },
          {
            "text": "딴",
            "time": 154.62
          }
        ]
      },
      {
        "text": "곳을 바라 볼 수도 있겠지",
        "time": 155.06,
        "tokens": [
          {
            "text": "곳",
            "time": 155.06
          },
          {
            "text": "을 ",
            "time": 155.47
          },
          {
            "text": "바",
            "time": 155.95
          },
          {
            "text": "라 ",
            "time": 156.34
          },
          {
            "text": "볼 ",
            "time": 157.19
          },
          {
            "text": "수",
            "time": 157.61
          },
          {
            "text": "도 ",
            "time": 158.04
          },
          {
            "text": "있",
            "time": 158.87
          },
          {
            "text": "겠",
            "time": 159.71
          },
          {
            "text": "지",
            "time": 160.55
          }
        ]
      },
      {
        "text": "그래도 난 널 바라보며 기다리겠어",
        "time": 161.41,
        "tokens": [
          {
            "text": "그",
            "time": 161.41
          },
          {
            "text": "래",
            "time": 161.9
          },
          {
            "text": "도 ",
            "time": 162.24
          },
          {
            "text": "난 ",
            "time": 162.94
          },
          {
            "text": "널 ",
            "time": 163.59
          },
          {
            "text": "바",
            "time": 163.94
          },
          {
            "text": "라",
            "time": 164.66
          },
          {
            "text": "보",
            "time": 165.31
          },
          {
            "text": "며 ",
            "time": 165.62
          },
          {
            "text": "기",
            "time": 166.04
          },
          {
            "text": "다",
            "time": 166.47
          },
          {
            "text": "리",
            "time": 166.89
          },
          {
            "text": "겠",
            "time": 167.32
          },
          {
            "text": "어",
            "time": 168.01
          }
        ]
      },
      {
        "text": "이미 시작됐으니",
        "time": 168.21,
        "end": 176.82,
        "tokens": [
          {
            "text": "이",
            "time": 168.21
          },
          {
            "text": "미 ",
            "time": 169
          },
          {
            "text": "시",
            "time": 169.66
          },
          {
            "text": "작",
            "time": 170.7
          },
          {
            "text": "됐",
            "time": 171.55
          },
          {
            "text": "으",
            "time": 172.27
          },
          {
            "text": "니",
            "time": 173.06
          }
        ]
      },
      {
        "text": "니 생각에 하루가 다 갔어",
        "time": 184.12,
        "tokens": [
          {
            "text": "니 ",
            "time": 184.12
          },
          {
            "text": "생",
            "time": 184.92
          },
          {
            "text": "각",
            "time": 185.8
          },
          {
            "text": "에 ",
            "time": 186.58
          },
          {
            "text": "하",
            "time": 187.08
          },
          {
            "text": "루",
            "time": 187.63
          },
          {
            "text": "가 ",
            "time": 188.33
          },
          {
            "text": "다 ",
            "time": 188.75
          },
          {
            "text": "갔",
            "time": 189.32
          },
          {
            "text": "어",
            "time": 189.98
          }
        ]
      },
      {
        "text": "니 생각에 하루가 다 갔어",
        "time": 191.01,
        "tokens": [
          {
            "text": "니 ",
            "time": 191.01
          },
          {
            "text": "생",
            "time": 192.57
          },
          {
            "text": "각",
            "time": 193.12
          },
          {
            "text": "에 ",
            "time": 193.77
          },
          {
            "text": "하",
            "time": 194.39
          },
          {
            "text": "루",
            "time": 195.08
          },
          {
            "text": "가 ",
            "time": 195.5
          },
          {
            "text": "다 ",
            "time": 196.08
          },
          {
            "text": "갔",
            "time": 196.76
          },
          {
            "text": "어",
            "time": 197.37
          }
        ]
      },
      {
        "text": "니 생각에 라라라라 라 라",
        "time": 197.64,
        "end": 204.5,
        "tokens": [
          {
            "text": "니 ",
            "time": 197.64
          },
          {
            "text": "생",
            "time": 198.26
          },
          {
            "text": "각",
            "time": 198.55
          },
          {
            "text": "에 ",
            "time": 199.01
          },
          {
            "text": "라",
            "time": 200.19
          },
          {
            "text": "라",
            "time": 200.44
          },
          {
            "text": "라",
            "time": 200.93
          },
          {
            "text": "라 ",
            "time": 202.44
          },
          {
            "text": "라 ",
            "time": 202.92
          },
          {
            "text": "라",
            "time": 203.25
          }
        ]
      }
    ]
  },
  {
    "id": "sunmi",
    "title": "덕질 (Call my name)",
    "artist": "선미",
    "group": "yujeong",
    "src": "./assets/audio/sunmi.mp3",
    "duration": 204.852,
    "lyrics": [
      {
        "text": "오늘은 왜 그리 시무룩해",
        "time": 9.61,
        "end": 15.6,
        "tokens": [
          {
            "text": "오",
            "time": 9.61
          },
          {
            "text": "늘",
            "time": 10.25
          },
          {
            "text": "은 ",
            "time": 10.79
          },
          {
            "text": "왜 ",
            "time": 11.34
          },
          {
            "text": "그",
            "time": 11.88
          },
          {
            "text": "리 ",
            "time": 12.43
          },
          {
            "text": "시",
            "time": 12.97
          },
          {
            "text": "무",
            "time": 13.52
          },
          {
            "text": "룩",
            "time": 14.32
          },
          {
            "text": "해",
            "time": 15.15
          }
        ]
      },
      {
        "text": "간밤에 무슨 걱정을 했길래",
        "time": 18.44,
        "tokens": [
          {
            "text": "간",
            "time": 18.44
          },
          {
            "text": "밤",
            "time": 18.98
          },
          {
            "text": "에 ",
            "time": 19.52
          },
          {
            "text": "무",
            "time": 20.07
          },
          {
            "text": "슨 ",
            "time": 20.61
          },
          {
            "text": "걱",
            "time": 21.71
          },
          {
            "text": "정",
            "time": 22.25
          },
          {
            "text": "을 ",
            "time": 22.79
          },
          {
            "text": "했",
            "time": 23.88
          },
          {
            "text": "길",
            "time": 24.97
          },
          {
            "text": "래",
            "time": 25.52
          }
        ]
      },
      {
        "text": "네가 못한다, 못한다 할 때마다",
        "time": 26.1,
        "tokens": [
          {
            "text": "네",
            "time": 26.1
          },
          {
            "text": "가 ",
            "time": 26.34
          },
          {
            "text": "못",
            "time": 26.61
          },
          {
            "text": "한",
            "time": 27.16
          },
          {
            "text": "다, ",
            "time": 27.7
          },
          {
            "text": "못",
            "time": 28.11
          },
          {
            "text": "한",
            "time": 28.53
          },
          {
            "text": "다 ",
            "time": 29.09
          },
          {
            "text": "할 ",
            "time": 29.34
          },
          {
            "text": "때",
            "time": 29.64
          },
          {
            "text": "마",
            "time": 29.89
          },
          {
            "text": "다",
            "time": 30.16
          }
        ]
      },
      {
        "text": "나는 잘한다, 잘한다 해줄 거야",
        "time": 30.44,
        "tokens": [
          {
            "text": "나",
            "time": 30.44
          },
          {
            "text": "는 ",
            "time": 30.71
          },
          {
            "text": "잘",
            "time": 30.98
          },
          {
            "text": "한",
            "time": 31.52
          },
          {
            "text": "다, ",
            "time": 31.82
          },
          {
            "text": "잘",
            "time": 32.07
          },
          {
            "text": "한",
            "time": 32.34
          },
          {
            "text": "다 ",
            "time": 32.61
          },
          {
            "text": "해",
            "time": 32.89
          },
          {
            "text": "줄 ",
            "time": 33.46
          },
          {
            "text": "거",
            "time": 33.7
          },
          {
            "text": "야",
            "time": 34.25
          }
        ]
      },
      {
        "text": "네가 못났다, 못났다 할 때마다",
        "time": 34.78,
        "tokens": [
          {
            "text": "네",
            "time": 34.78
          },
          {
            "text": "가 ",
            "time": 35.07
          },
          {
            "text": "못",
            "time": 35.34
          },
          {
            "text": "났",
            "time": 35.88
          },
          {
            "text": "다, ",
            "time": 36.15
          },
          {
            "text": "못",
            "time": 36.43
          },
          {
            "text": "났",
            "time": 36.71
          },
          {
            "text": "다 ",
            "time": 36.98
          },
          {
            "text": "할 ",
            "time": 37.24
          },
          {
            "text": "때",
            "time": 37.81
          },
          {
            "text": "마",
            "time": 38.06
          },
          {
            "text": "다",
            "time": 38.62
          }
        ]
      },
      {
        "text": "나는 예쁘다, 예쁘다 해줄 거야",
        "time": 39.11,
        "tokens": [
          {
            "text": "나",
            "time": 39.11
          },
          {
            "text": "는 ",
            "time": 39.7
          },
          {
            "text": "예",
            "time": 40.25
          },
          {
            "text": "쁘",
            "time": 40.8
          },
          {
            "text": "다, ",
            "time": 41.07
          },
          {
            "text": "예",
            "time": 41.34
          },
          {
            "text": "쁘",
            "time": 41.63
          },
          {
            "text": "다 ",
            "time": 42.43
          },
          {
            "text": "해",
            "time": 42.98
          },
          {
            "text": "줄 ",
            "time": 43.25
          },
          {
            "text": "거",
            "time": 43.52
          },
          {
            "text": "야",
            "time": 43.8
          }
        ]
      },
      {
        "text": "또, 또 그런다 너 아닌 거 다, 다 알면서 괜히",
        "time": 44.1,
        "tokens": [
          {
            "text": "또, ",
            "time": 44.1
          },
          {
            "text": "또 ",
            "time": 44.61
          },
          {
            "text": "그",
            "time": 45.14
          },
          {
            "text": "런",
            "time": 45.98
          },
          {
            "text": "다 ",
            "time": 46.54
          },
          {
            "text": "너 ",
            "time": 47.08
          },
          {
            "text": "아",
            "time": 47.34
          },
          {
            "text": "닌 ",
            "time": 47.89
          },
          {
            "text": "거 ",
            "time": 48.16
          },
          {
            "text": "다, ",
            "time": 48.43
          },
          {
            "text": "다 ",
            "time": 48.97
          },
          {
            "text": "알",
            "time": 49.51
          },
          {
            "text": "면",
            "time": 49.8
          },
          {
            "text": "서 ",
            "time": 50.07
          },
          {
            "text": "괜",
            "time": 50.34
          },
          {
            "text": "히",
            "time": 51.16
          }
        ]
      },
      {
        "text": "언제든 좋아, 그러니 내 생각이 나면",
        "time": 52.02,
        "tokens": [
          {
            "text": "언",
            "time": 52.02
          },
          {
            "text": "제",
            "time": 52.25
          },
          {
            "text": "든 ",
            "time": 52.54
          },
          {
            "text": "좋",
            "time": 52.8
          },
          {
            "text": "아, ",
            "time": 53.21
          },
          {
            "text": "그",
            "time": 53.34
          },
          {
            "text": "러",
            "time": 53.89
          },
          {
            "text": "니 ",
            "time": 54.16
          },
          {
            "text": "내 ",
            "time": 54.58
          },
          {
            "text": "생",
            "time": 54.98
          },
          {
            "text": "각",
            "time": 55.52
          },
          {
            "text": "이 ",
            "time": 56.06
          },
          {
            "text": "나",
            "time": 56.34
          },
          {
            "text": "면",
            "time": 56.62
          }
        ]
      },
      {
        "text": "You can just call me, babe",
        "time": 57.14,
        "tokens": [
          {
            "text": "You ",
            "time": 57.14
          },
          {
            "text": "can ",
            "time": 57.7
          },
          {
            "text": "just ",
            "time": 58.25
          },
          {
            "text": "call ",
            "time": 59.08
          },
          {
            "text": "me, ",
            "time": 59.88
          },
          {
            "text": "babe",
            "time": 60.71
          }
        ]
      },
      {
        "text": "또, 또 이러다 넌 아닌 척 다, 다 괜찮다 하지",
        "time": 61.47,
        "tokens": [
          {
            "text": "또, ",
            "time": 61.47
          },
          {
            "text": "또 ",
            "time": 62.07
          },
          {
            "text": "이",
            "time": 62.61
          },
          {
            "text": "러",
            "time": 63.16
          },
          {
            "text": "다 ",
            "time": 63.44
          },
          {
            "text": "넌 ",
            "time": 64.25
          },
          {
            "text": "아",
            "time": 64.54
          },
          {
            "text": "닌 ",
            "time": 64.8
          },
          {
            "text": "척 ",
            "time": 65.34
          },
          {
            "text": "다, ",
            "time": 65.88
          },
          {
            "text": "다 ",
            "time": 66.43
          },
          {
            "text": "괜",
            "time": 66.98
          },
          {
            "text": "찮",
            "time": 67.25
          },
          {
            "text": "다 ",
            "time": 67.53
          },
          {
            "text": "하",
            "time": 68.61
          },
          {
            "text": "지",
            "time": 68.89
          }
        ]
      },
      {
        "text": "언제든 네 옆이야 넌 내 생각이 나면",
        "time": 69.47,
        "tokens": [
          {
            "text": "언",
            "time": 69.47
          },
          {
            "text": "제",
            "time": 69.71
          },
          {
            "text": "든 ",
            "time": 70.01
          },
          {
            "text": "네 ",
            "time": 70.25
          },
          {
            "text": "옆",
            "time": 70.79
          },
          {
            "text": "이",
            "time": 71.34
          },
          {
            "text": "야 ",
            "time": 71.62
          },
          {
            "text": "넌 ",
            "time": 71.88
          },
          {
            "text": "내 ",
            "time": 72.44
          },
          {
            "text": "생",
            "time": 72.98
          },
          {
            "text": "각",
            "time": 73.52
          },
          {
            "text": "이 ",
            "time": 73.8
          },
          {
            "text": "나",
            "time": 74.07
          },
          {
            "text": "면",
            "time": 74.36
          }
        ]
      },
      {
        "text": "You can just call me, babe",
        "time": 74.62,
        "tokens": [
          {
            "text": "You ",
            "time": 74.62
          },
          {
            "text": "can ",
            "time": 75.15
          },
          {
            "text": "just ",
            "time": 75.99
          },
          {
            "text": "call ",
            "time": 76.53
          },
          {
            "text": "me, ",
            "time": 77.34
          },
          {
            "text": "babe",
            "time": 78.16
          }
        ]
      },
      {
        "text": "딴 애들 몰라 넌 맨날 웃잖아",
        "time": 79.47,
        "end": 85.95,
        "tokens": [
          {
            "text": "딴 ",
            "time": 79.47
          },
          {
            "text": "애",
            "time": 80.07
          },
          {
            "text": "들 ",
            "time": 80.35
          },
          {
            "text": "몰",
            "time": 80.9
          },
          {
            "text": "라 ",
            "time": 81.7
          },
          {
            "text": "넌 ",
            "time": 82.53
          },
          {
            "text": "맨",
            "time": 83.07
          },
          {
            "text": "날 ",
            "time": 83.88
          },
          {
            "text": "웃",
            "time": 84.43
          },
          {
            "text": "잖",
            "time": 84.71
          },
          {
            "text": "아",
            "time": 85.25
          }
        ]
      },
      {
        "text": "괜찮아, 내가 다 알아보잖아, mmh-mmh",
        "time": 88.23,
        "tokens": [
          {
            "text": "괜",
            "time": 88.23
          },
          {
            "text": "찮",
            "time": 88.8
          },
          {
            "text": "아, ",
            "time": 89.34
          },
          {
            "text": "내",
            "time": 89.63
          },
          {
            "text": "가 ",
            "time": 90.17
          },
          {
            "text": "다 ",
            "time": 90.71
          },
          {
            "text": "알",
            "time": 91.22
          },
          {
            "text": "아",
            "time": 91.53
          },
          {
            "text": "보",
            "time": 92.07
          },
          {
            "text": "잖",
            "time": 92.62
          },
          {
            "text": "아, ",
            "time": 93.16
          },
          {
            "text": "mmh-",
            "time": 93.98
          },
          {
            "text": "mmh",
            "time": 95.34
          }
        ]
      },
      {
        "text": "네가 못한다, 못한다 할 때마다",
        "time": 95.93,
        "tokens": [
          {
            "text": "네",
            "time": 95.93
          },
          {
            "text": "가 ",
            "time": 96.16
          },
          {
            "text": "못",
            "time": 96.43
          },
          {
            "text": "한",
            "time": 96.97
          },
          {
            "text": "다, ",
            "time": 97.52
          },
          {
            "text": "못",
            "time": 97.81
          },
          {
            "text": "한",
            "time": 98.07
          },
          {
            "text": "다 ",
            "time": 98.35
          },
          {
            "text": "할 ",
            "time": 98.9
          },
          {
            "text": "때",
            "time": 99.15
          },
          {
            "text": "마",
            "time": 99.46
          },
          {
            "text": "다",
            "time": 99.71
          }
        ]
      },
      {
        "text": "나는 잘한다, 잘한다 해줄 거야",
        "time": 100.22,
        "tokens": [
          {
            "text": "나",
            "time": 100.22
          },
          {
            "text": "는 ",
            "time": 100.53
          },
          {
            "text": "잘",
            "time": 100.8
          },
          {
            "text": "한",
            "time": 101.34
          },
          {
            "text": "다, ",
            "time": 101.64
          },
          {
            "text": "잘",
            "time": 101.88
          },
          {
            "text": "한",
            "time": 102.17
          },
          {
            "text": "다 ",
            "time": 102.43
          },
          {
            "text": "해",
            "time": 102.72
          },
          {
            "text": "줄 ",
            "time": 103.25
          },
          {
            "text": "거",
            "time": 103.52
          },
          {
            "text": "야",
            "time": 104.07
          }
        ]
      },
      {
        "text": "네가 못났다, 못났다 할 때마다",
        "time": 104.56,
        "tokens": [
          {
            "text": "네",
            "time": 104.56
          },
          {
            "text": "가 ",
            "time": 104.89
          },
          {
            "text": "못",
            "time": 105.16
          },
          {
            "text": "났",
            "time": 105.7
          },
          {
            "text": "다, ",
            "time": 105.96
          },
          {
            "text": "못",
            "time": 106.25
          },
          {
            "text": "났",
            "time": 106.53
          },
          {
            "text": "다 ",
            "time": 106.8
          },
          {
            "text": "할 ",
            "time": 107.06
          },
          {
            "text": "때",
            "time": 107.62
          },
          {
            "text": "마",
            "time": 107.88
          },
          {
            "text": "다",
            "time": 108.44
          }
        ]
      },
      {
        "text": "나는 예쁘다, 예쁘다 해줄 거야",
        "time": 108.9,
        "tokens": [
          {
            "text": "나",
            "time": 108.9
          },
          {
            "text": "는 ",
            "time": 109.52
          },
          {
            "text": "예",
            "time": 110.06
          },
          {
            "text": "쁘",
            "time": 110.62
          },
          {
            "text": "다, ",
            "time": 110.89
          },
          {
            "text": "예",
            "time": 111.16
          },
          {
            "text": "쁘",
            "time": 111.44
          },
          {
            "text": "다 ",
            "time": 111.98
          },
          {
            "text": "해",
            "time": 112.25
          },
          {
            "text": "줄 ",
            "time": 113.07
          },
          {
            "text": "거",
            "time": 113.34
          },
          {
            "text": "야",
            "time": 113.62
          }
        ]
      },
      {
        "text": "또, 또 그런다 너 아닌 거 다, 다 알면서 괜히",
        "time": 113.88,
        "tokens": [
          {
            "text": "또, ",
            "time": 113.88
          },
          {
            "text": "또 ",
            "time": 114.43
          },
          {
            "text": "그",
            "time": 115.26
          },
          {
            "text": "런",
            "time": 115.8
          },
          {
            "text": "다 ",
            "time": 116.35
          },
          {
            "text": "너 ",
            "time": 116.91
          },
          {
            "text": "아",
            "time": 117.16
          },
          {
            "text": "닌 ",
            "time": 117.71
          },
          {
            "text": "거 ",
            "time": 117.98
          },
          {
            "text": "다, ",
            "time": 118.25
          },
          {
            "text": "다 ",
            "time": 118.79
          },
          {
            "text": "알",
            "time": 119.33
          },
          {
            "text": "면",
            "time": 119.62
          },
          {
            "text": "서 ",
            "time": 119.89
          },
          {
            "text": "괜",
            "time": 120.16
          },
          {
            "text": "히",
            "time": 121.25
          }
        ]
      },
      {
        "text": "언제든 좋아, 그러니 내 생각이 나면",
        "time": 121.79,
        "tokens": [
          {
            "text": "언",
            "time": 121.79
          },
          {
            "text": "제",
            "time": 122.06
          },
          {
            "text": "든 ",
            "time": 122.36
          },
          {
            "text": "좋",
            "time": 122.62
          },
          {
            "text": "아, ",
            "time": 123.02
          },
          {
            "text": "그",
            "time": 123.16
          },
          {
            "text": "러",
            "time": 123.7
          },
          {
            "text": "니 ",
            "time": 123.98
          },
          {
            "text": "내 ",
            "time": 124.25
          },
          {
            "text": "생",
            "time": 124.8
          },
          {
            "text": "각",
            "time": 125.34
          },
          {
            "text": "이 ",
            "time": 125.63
          },
          {
            "text": "나",
            "time": 126.16
          },
          {
            "text": "면",
            "time": 126.43
          }
        ]
      },
      {
        "text": "You can just call me, babe",
        "time": 126.92,
        "tokens": [
          {
            "text": "You ",
            "time": 126.92
          },
          {
            "text": "can ",
            "time": 127.52
          },
          {
            "text": "just ",
            "time": 128.61
          },
          {
            "text": "call ",
            "time": 128.9
          },
          {
            "text": "me, ",
            "time": 129.7
          },
          {
            "text": "babe",
            "time": 130.52
          }
        ]
      },
      {
        "text": "또, 또 이러다 넌 아닌 척 다, 다 괜찮다 하지",
        "time": 131.25,
        "tokens": [
          {
            "text": "또, ",
            "time": 131.25
          },
          {
            "text": "또 ",
            "time": 131.89
          },
          {
            "text": "이",
            "time": 132.43
          },
          {
            "text": "러",
            "time": 133.26
          },
          {
            "text": "다 ",
            "time": 134.07
          },
          {
            "text": "넌 ",
            "time": 134.36
          },
          {
            "text": "아",
            "time": 134.62
          },
          {
            "text": "닌 ",
            "time": 135.16
          },
          {
            "text": "척 ",
            "time": 135.44
          },
          {
            "text": "다, ",
            "time": 135.71
          },
          {
            "text": "다 ",
            "time": 136.25
          },
          {
            "text": "괜",
            "time": 136.8
          },
          {
            "text": "찮",
            "time": 137.07
          },
          {
            "text": "다 ",
            "time": 137.34
          },
          {
            "text": "하",
            "time": 137.62
          },
          {
            "text": "지",
            "time": 138.43
          }
        ]
      },
      {
        "text": "언제든 네 옆이야 넌 내 생각이 나면",
        "time": 139.25,
        "tokens": [
          {
            "text": "언",
            "time": 139.25
          },
          {
            "text": "제",
            "time": 139.52
          },
          {
            "text": "든 ",
            "time": 140.07
          },
          {
            "text": "네 ",
            "time": 140.46
          },
          {
            "text": "옆",
            "time": 141.16
          },
          {
            "text": "이",
            "time": 141.44
          },
          {
            "text": "야 ",
            "time": 141.7
          },
          {
            "text": "넌 ",
            "time": 142.25
          },
          {
            "text": "내 ",
            "time": 142.71
          },
          {
            "text": "생",
            "time": 143.14
          },
          {
            "text": "각",
            "time": 143.34
          },
          {
            "text": "이 ",
            "time": 143.62
          },
          {
            "text": "나",
            "time": 143.89
          },
          {
            "text": "면",
            "time": 144.17
          }
        ]
      },
      {
        "text": "You can just call me, babe",
        "time": 144.38,
        "end": 147.9
      },
      {
        "text": "Whenever you call my name",
        "time": 156.99,
        "tokens": [
          {
            "text": "Whenever ",
            "time": 156.99
          },
          {
            "text": "you ",
            "time": 157.53
          },
          {
            "text": "call ",
            "time": 157.82
          },
          {
            "text": "my ",
            "time": 157.96
          },
          {
            "text": "name",
            "time": 158.07
          }
        ]
      },
      {
        "text": "I'll hold your hands, don't run away",
        "time": 158.36,
        "tokens": [
          {
            "text": "I'll ",
            "time": 158.36
          },
          {
            "text": "hold ",
            "time": 158.62
          },
          {
            "text": "your ",
            "time": 159.16
          },
          {
            "text": "hands, ",
            "time": 159.45
          },
          {
            "text": "don't ",
            "time": 159.7
          },
          {
            "text": "run ",
            "time": 160.25
          },
          {
            "text": "away",
            "time": 160.8
          }
        ]
      },
      {
        "text": "Whenever you call my name",
        "time": 161.27,
        "tokens": [
          {
            "text": "Whenever ",
            "time": 161.27
          },
          {
            "text": "you ",
            "time": 161.63
          },
          {
            "text": "call ",
            "time": 161.89
          },
          {
            "text": "my ",
            "time": 162.11
          },
          {
            "text": "name",
            "time": 162.43
          }
        ]
      },
      {
        "text": "Just call my name, just call my name",
        "time": 162.7,
        "tokens": [
          {
            "text": "Just ",
            "time": 162.7
          },
          {
            "text": "call ",
            "time": 162.98
          },
          {
            "text": "my ",
            "time": 163.25
          },
          {
            "text": "name, ",
            "time": 163.53
          },
          {
            "text": "just ",
            "time": 163.86
          },
          {
            "text": "call ",
            "time": 164.07
          },
          {
            "text": "my ",
            "time": 164.29
          },
          {
            "text": "name",
            "time": 164.51
          }
        ]
      },
      {
        "text": "I'll be there",
        "time": 164.71,
        "tokens": [
          {
            "text": "I'll ",
            "time": 164.71
          },
          {
            "text": "be ",
            "time": 165.18
          },
          {
            "text": "there",
            "time": 165.58
          }
        ]
      },
      {
        "text": "또, 또 그런다 너 아닌 거 다, 다 알면서 괜히",
        "time": 166.15,
        "tokens": [
          {
            "text": "또, ",
            "time": 166.15
          },
          {
            "text": "또 ",
            "time": 166.79
          },
          {
            "text": "그",
            "time": 167.33
          },
          {
            "text": "런",
            "time": 168.16
          },
          {
            "text": "다 ",
            "time": 168.71
          },
          {
            "text": "너 ",
            "time": 169.26
          },
          {
            "text": "아",
            "time": 169.52
          },
          {
            "text": "닌 ",
            "time": 170.07
          },
          {
            "text": "거 ",
            "time": 170.34
          },
          {
            "text": "다, ",
            "time": 170.62
          },
          {
            "text": "다 ",
            "time": 171.16
          },
          {
            "text": "알",
            "time": 171.69
          },
          {
            "text": "면",
            "time": 171.99
          },
          {
            "text": "서 ",
            "time": 172.25
          },
          {
            "text": "괜",
            "time": 172.53
          },
          {
            "text": "히",
            "time": 173.34
          }
        ]
      },
      {
        "text": "언제든 좋아, 그러니 내 생각이 나면",
        "time": 174.11,
        "tokens": [
          {
            "text": "언",
            "time": 174.11
          },
          {
            "text": "제",
            "time": 174.43
          },
          {
            "text": "든 ",
            "time": 174.72
          },
          {
            "text": "좋",
            "time": 174.98
          },
          {
            "text": "아, ",
            "time": 175.38
          },
          {
            "text": "그",
            "time": 175.52
          },
          {
            "text": "러",
            "time": 176.07
          },
          {
            "text": "니 ",
            "time": 176.34
          },
          {
            "text": "내 ",
            "time": 176.61
          },
          {
            "text": "생",
            "time": 177.16
          },
          {
            "text": "각",
            "time": 177.62
          },
          {
            "text": "이 ",
            "time": 178.25
          },
          {
            "text": "나",
            "time": 178.52
          },
          {
            "text": "면",
            "time": 178.8
          }
        ]
      },
      {
        "text": "You can just call me, babe",
        "time": 179.25,
        "tokens": [
          {
            "text": "You ",
            "time": 179.25
          },
          {
            "text": "can ",
            "time": 179.88
          },
          {
            "text": "just ",
            "time": 180.43
          },
          {
            "text": "call ",
            "time": 181.26
          },
          {
            "text": "me, ",
            "time": 182.06
          },
          {
            "text": "babe",
            "time": 182.88
          }
        ]
      },
      {
        "text": "또, 또 이러다 넌 아닌 척 다, 다 괜찮다 하지",
        "time": 183.59,
        "tokens": [
          {
            "text": "또, ",
            "time": 183.59
          },
          {
            "text": "또 ",
            "time": 184.25
          },
          {
            "text": "이",
            "time": 184.8
          },
          {
            "text": "러",
            "time": 185.34
          },
          {
            "text": "다 ",
            "time": 185.62
          },
          {
            "text": "넌 ",
            "time": 186.16
          },
          {
            "text": "아",
            "time": 186.43
          },
          {
            "text": "닌 ",
            "time": 186.72
          },
          {
            "text": "척 ",
            "time": 187.52
          },
          {
            "text": "다, ",
            "time": 188.07
          },
          {
            "text": "다 ",
            "time": 188.61
          },
          {
            "text": "괜",
            "time": 189.16
          },
          {
            "text": "찮",
            "time": 189.71
          },
          {
            "text": "다 ",
            "time": 189.98
          },
          {
            "text": "하",
            "time": 190.79
          },
          {
            "text": "지",
            "time": 191.08
          }
        ]
      },
      {
        "text": "언제든 네 옆이야 넌 내 생각이 나면",
        "time": 191.59,
        "tokens": [
          {
            "text": "언",
            "time": 191.59
          },
          {
            "text": "제",
            "time": 191.89
          },
          {
            "text": "든 ",
            "time": 192.43
          },
          {
            "text": "네 ",
            "time": 192.98
          },
          {
            "text": "옆",
            "time": 193.25
          },
          {
            "text": "이",
            "time": 193.53
          },
          {
            "text": "야 ",
            "time": 193.8
          },
          {
            "text": "넌 ",
            "time": 194.21
          },
          {
            "text": "내 ",
            "time": 194.62
          },
          {
            "text": "생",
            "time": 195.07
          },
          {
            "text": "각",
            "time": 195.45
          },
          {
            "text": "이 ",
            "time": 195.7
          },
          {
            "text": "나",
            "time": 195.98
          },
          {
            "text": "면",
            "time": 196.25
          }
        ]
      },
      {
        "text": "You can just call me, babe",
        "time": 196.68,
        "end": 201.06,
        "tokens": [
          {
            "text": "You ",
            "time": 196.68
          },
          {
            "text": "can ",
            "time": 197.34
          },
          {
            "text": "just ",
            "time": 197.88
          },
          {
            "text": "call ",
            "time": 198.72
          },
          {
            "text": "me, ",
            "time": 199.52
          },
          {
            "text": "babe",
            "time": 200.34
          }
        ]
      }
    ]
  },
  {
    "id": "akmu",
    "title": "롱디 (Long D)",
    "artist": "AKMU",
    "group": "yujeong",
    "src": "./assets/audio/akmu.mp3",
    "duration": 181.603,
    "lyrics": [
      {
        "text": "하루 이틀 사흘 나흘 That's okay",
        "time": 16.36,
        "tokens": [
          {
            "text": "하",
            "time": 16.36
          },
          {
            "text": "루 ",
            "time": 16.53
          },
          {
            "text": "이",
            "time": 17.04
          },
          {
            "text": "틀 ",
            "time": 17.3
          },
          {
            "text": "사",
            "time": 17.55
          },
          {
            "text": "흘 ",
            "time": 18.06
          },
          {
            "text": "나",
            "time": 18.56
          },
          {
            "text": "흘 ",
            "time": 18.82
          },
          {
            "text": "That's ",
            "time": 19.07
          },
          {
            "text": "okay",
            "time": 19.35
          }
        ]
      },
      {
        "text": "그런데 일주일이 넘어가면 어떡해",
        "time": 19.72,
        "tokens": [
          {
            "text": "그",
            "time": 19.72
          },
          {
            "text": "런",
            "time": 19.85
          },
          {
            "text": "데 ",
            "time": 20.1
          },
          {
            "text": "일",
            "time": 20.36
          },
          {
            "text": "주",
            "time": 20.61
          },
          {
            "text": "일",
            "time": 20.9
          },
          {
            "text": "이 ",
            "time": 21.11
          },
          {
            "text": "넘",
            "time": 21.62
          },
          {
            "text": "어",
            "time": 22.13
          },
          {
            "text": "가",
            "time": 22.41
          },
          {
            "text": "면 ",
            "time": 22.9
          },
          {
            "text": "어",
            "time": 23.14
          },
          {
            "text": "떡",
            "time": 23.42
          },
          {
            "text": "해",
            "time": 24.16
          }
        ]
      },
      {
        "text": "Oh how how how Do I I I",
        "time": 24.45,
        "tokens": [
          {
            "text": "Oh ",
            "time": 24.45
          },
          {
            "text": "how ",
            "time": 25.17
          },
          {
            "text": "how ",
            "time": 25.68
          },
          {
            "text": "how ",
            "time": 26.19
          },
          {
            "text": "Do ",
            "time": 26.47
          },
          {
            "text": "I ",
            "time": 26.97
          },
          {
            "text": "I ",
            "time": 27.21
          },
          {
            "text": "I",
            "time": 27.49
          }
        ]
      },
      {
        "text": "Live without out out out",
        "time": 28.05,
        "tokens": [
          {
            "text": "Live ",
            "time": 28.05
          },
          {
            "text": "without ",
            "time": 28.23
          },
          {
            "text": "out ",
            "time": 28.74
          },
          {
            "text": "out ",
            "time": 29.24
          },
          {
            "text": "out",
            "time": 29.75
          }
        ]
      },
      {
        "text": "You",
        "time": 30.34
      },
      {
        "text": "오늘은 몇 시에 일 끝나 Baby",
        "time": 32.49,
        "tokens": [
          {
            "text": "오",
            "time": 32.49
          },
          {
            "text": "늘",
            "time": 32.8
          },
          {
            "text": "은 ",
            "time": 33.31
          },
          {
            "text": "몇 ",
            "time": 33.82
          },
          {
            "text": "시",
            "time": 34.09
          },
          {
            "text": "에 ",
            "time": 34.33
          },
          {
            "text": "일 ",
            "time": 34.62
          },
          {
            "text": "끝",
            "time": 34.84
          },
          {
            "text": "나 ",
            "time": 35.09
          },
          {
            "text": "Baby",
            "time": 35.34
          }
        ]
      },
      {
        "text": "너 바쁜 건 다 알지 시간 좀 내 Baby",
        "time": 35.84,
        "tokens": [
          {
            "text": "너 ",
            "time": 35.84
          },
          {
            "text": "바",
            "time": 36.13
          },
          {
            "text": "쁜 ",
            "time": 36.36
          },
          {
            "text": "건 ",
            "time": 36.62
          },
          {
            "text": "다 ",
            "time": 36.88
          },
          {
            "text": "알",
            "time": 37.38
          },
          {
            "text": "지 ",
            "time": 37.65
          },
          {
            "text": "시",
            "time": 38.39
          },
          {
            "text": "간 ",
            "time": 38.67
          },
          {
            "text": "좀 ",
            "time": 38.9
          },
          {
            "text": "내 ",
            "time": 39.42
          },
          {
            "text": "Baby",
            "time": 39.68
          }
        ]
      },
      {
        "text": "당장 달려갈 거야 Say yes",
        "time": 40.3,
        "tokens": [
          {
            "text": "당",
            "time": 40.3
          },
          {
            "text": "장 ",
            "time": 40.93
          },
          {
            "text": "달",
            "time": 41.44
          },
          {
            "text": "려",
            "time": 41.95
          },
          {
            "text": "갈 ",
            "time": 42.46
          },
          {
            "text": "거",
            "time": 42.97
          },
          {
            "text": "야 ",
            "time": 43.47
          },
          {
            "text": "Say ",
            "time": 44.51
          },
          {
            "text": "yes",
            "time": 45.01
          }
        ]
      },
      {
        "text": "꼭꼭 숨어라 보일 듯 말 듯",
        "time": 48.82,
        "tokens": [
          {
            "text": "꼭",
            "time": 48.82
          },
          {
            "text": "꼭 ",
            "time": 49.07
          },
          {
            "text": "숨",
            "time": 49.57
          },
          {
            "text": "어",
            "time": 50.08
          },
          {
            "text": "라 ",
            "time": 50.6
          },
          {
            "text": "보",
            "time": 50.86
          },
          {
            "text": "일 ",
            "time": 51.1
          },
          {
            "text": "듯 ",
            "time": 51.36
          },
          {
            "text": "말 ",
            "time": 51.61
          },
          {
            "text": "듯",
            "time": 51.88
          }
        ]
      },
      {
        "text": "난 널 알 수가 없어",
        "time": 52.44,
        "tokens": [
          {
            "text": "난 ",
            "time": 52.44
          },
          {
            "text": "널 ",
            "time": 52.9
          },
          {
            "text": "알 ",
            "time": 53.15
          },
          {
            "text": "수",
            "time": 53.65
          },
          {
            "text": "가 ",
            "time": 54.16
          },
          {
            "text": "없",
            "time": 54.94
          },
          {
            "text": "어",
            "time": 55.68
          }
        ]
      },
      {
        "text": "우린 가까운데 멀리 있는 것 같아",
        "time": 56.39,
        "tokens": [
          {
            "text": "우",
            "time": 56.39
          },
          {
            "text": "린 ",
            "time": 56.7
          },
          {
            "text": "가",
            "time": 56.97
          },
          {
            "text": "까",
            "time": 57.21
          },
          {
            "text": "운",
            "time": 57.71
          },
          {
            "text": "데 ",
            "time": 58.23
          },
          {
            "text": "멀",
            "time": 58.73
          },
          {
            "text": "리 ",
            "time": 59.02
          },
          {
            "text": "있",
            "time": 59.24
          },
          {
            "text": "는 ",
            "time": 59.5
          },
          {
            "text": "것 ",
            "time": 59.75
          },
          {
            "text": "같",
            "time": 60
          },
          {
            "text": "아",
            "time": 60.52
          }
        ]
      },
      {
        "text": "마치 Long D",
        "time": 60.75,
        "tokens": [
          {
            "text": "마",
            "time": 60.75
          },
          {
            "text": "치 ",
            "time": 61.02
          },
          {
            "text": "Long ",
            "time": 61.28
          },
          {
            "text": "D",
            "time": 61.78
          }
        ]
      },
      {
        "text": "I feel like Long D",
        "time": 62.33,
        "end": 66.4
      },
      {
        "text": "둥둥 떠다니는 너의 실루엣",
        "time": 81.04,
        "tokens": [
          {
            "text": "둥",
            "time": 81.04
          },
          {
            "text": "둥 ",
            "time": 81.37
          },
          {
            "text": "떠",
            "time": 81.62
          },
          {
            "text": "다",
            "time": 82.13
          },
          {
            "text": "니",
            "time": 82.4
          },
          {
            "text": "는 ",
            "time": 83.15
          },
          {
            "text": "너",
            "time": 83.41
          },
          {
            "text": "의 ",
            "time": 83.89
          },
          {
            "text": "실",
            "time": 84.17
          },
          {
            "text": "루",
            "time": 84.43
          },
          {
            "text": "엣",
            "time": 84.68
          }
        ]
      },
      {
        "text": "선명해질까 싶어서 실눈 해",
        "time": 85.19,
        "tokens": [
          {
            "text": "선",
            "time": 85.19
          },
          {
            "text": "명",
            "time": 85.69
          },
          {
            "text": "해",
            "time": 86.2
          },
          {
            "text": "질",
            "time": 86.48
          },
          {
            "text": "까 ",
            "time": 86.72
          },
          {
            "text": "싶",
            "time": 87.25
          },
          {
            "text": "어",
            "time": 87.47
          },
          {
            "text": "서 ",
            "time": 87.98
          },
          {
            "text": "실",
            "time": 88.23
          },
          {
            "text": "눈 ",
            "time": 88.5
          },
          {
            "text": "해",
            "time": 88.74
          }
        ]
      },
      {
        "text": "널 보기 전까지 내 눈은 장식",
        "time": 89.35,
        "tokens": [
          {
            "text": "널 ",
            "time": 89.35
          },
          {
            "text": "보",
            "time": 89.51
          },
          {
            "text": "기 ",
            "time": 89.76
          },
          {
            "text": "전",
            "time": 90.26
          },
          {
            "text": "까",
            "time": 90.55
          },
          {
            "text": "지 ",
            "time": 91.03
          },
          {
            "text": "내 ",
            "time": 91.27
          },
          {
            "text": "눈",
            "time": 91.55
          },
          {
            "text": "은 ",
            "time": 92.29
          },
          {
            "text": "장",
            "time": 92.57
          },
          {
            "text": "식",
            "time": 93.06
          }
        ]
      },
      {
        "text": "단춧구멍과 똑같지 내 가디건에 달린",
        "time": 93.26,
        "tokens": [
          {
            "text": "단",
            "time": 93.26
          },
          {
            "text": "춧",
            "time": 93.57
          },
          {
            "text": "구",
            "time": 93.83
          },
          {
            "text": "멍",
            "time": 94.07
          },
          {
            "text": "과 ",
            "time": 94.33
          },
          {
            "text": "똑",
            "time": 94.6
          },
          {
            "text": "같",
            "time": 94.84
          },
          {
            "text": "지 ",
            "time": 95.09
          },
          {
            "text": "내 ",
            "time": 95.34
          },
          {
            "text": "가",
            "time": 95.61
          },
          {
            "text": "디",
            "time": 95.85
          },
          {
            "text": "건",
            "time": 96.36
          },
          {
            "text": "에 ",
            "time": 96.61
          },
          {
            "text": "달",
            "time": 96.85
          },
          {
            "text": "린",
            "time": 97.11
          }
        ]
      },
      {
        "text": "바깥 바깥 봐 말도 안 돼 안 돼 날씨",
        "time": 97.67,
        "tokens": [
          {
            "text": "바",
            "time": 97.67
          },
          {
            "text": "깥 ",
            "time": 97.87
          },
          {
            "text": "바",
            "time": 98.38
          },
          {
            "text": "깥 ",
            "time": 98.65
          },
          {
            "text": "봐 ",
            "time": 98.9
          },
          {
            "text": "말",
            "time": 99.41
          },
          {
            "text": "도 ",
            "time": 99.68
          },
          {
            "text": "안 ",
            "time": 99.89
          },
          {
            "text": "돼 ",
            "time": 100.17
          },
          {
            "text": "안 ",
            "time": 100.42
          },
          {
            "text": "돼 ",
            "time": 100.69
          },
          {
            "text": "날",
            "time": 100.95
          },
          {
            "text": "씨",
            "time": 101.45
          }
        ]
      },
      {
        "text": "바깥 바깥 바람 아주 끝나는 날씨",
        "time": 101.53,
        "tokens": [
          {
            "text": "바",
            "time": 101.53
          },
          {
            "text": "깥 ",
            "time": 101.7
          },
          {
            "text": "바",
            "time": 101.96
          },
          {
            "text": "깥 ",
            "time": 102.19
          },
          {
            "text": "바",
            "time": 102.46
          },
          {
            "text": "람 ",
            "time": 102.97
          },
          {
            "text": "아",
            "time": 103.47
          },
          {
            "text": "주 ",
            "time": 103.76
          },
          {
            "text": "끝",
            "time": 104.25
          },
          {
            "text": "나",
            "time": 104.5
          },
          {
            "text": "는 ",
            "time": 104.76
          },
          {
            "text": "날",
            "time": 105.01
          },
          {
            "text": "씨",
            "time": 105.52
          }
        ]
      },
      {
        "text": "파란 하늘에 구름이 마블링",
        "time": 105.92,
        "tokens": [
          {
            "text": "파",
            "time": 105.92
          },
          {
            "text": "란 ",
            "time": 106.53
          },
          {
            "text": "하",
            "time": 107.03
          },
          {
            "text": "늘",
            "time": 107.55
          },
          {
            "text": "에 ",
            "time": 108.05
          },
          {
            "text": "구",
            "time": 108.33
          },
          {
            "text": "름",
            "time": 108.56
          },
          {
            "text": "이 ",
            "time": 108.84
          },
          {
            "text": "마",
            "time": 109.58
          },
          {
            "text": "블",
            "time": 110.09
          },
          {
            "text": "링",
            "time": 110.6
          }
        ]
      },
      {
        "text": "예쁘지도 않네 너 없인",
        "time": 111.01,
        "tokens": [
          {
            "text": "예",
            "time": 111.01
          },
          {
            "text": "쁘",
            "time": 111.37
          },
          {
            "text": "지",
            "time": 111.61
          },
          {
            "text": "도 ",
            "time": 111.89
          },
          {
            "text": "않",
            "time": 112.13
          },
          {
            "text": "네 ",
            "time": 112.64
          },
          {
            "text": "너 ",
            "time": 112.88
          },
          {
            "text": "없",
            "time": 113.13
          },
          {
            "text": "인",
            "time": 113.39
          }
        ]
      },
      {
        "text": "누군 뭐 누군 뭐 안 바빠서 이래",
        "time": 113.64,
        "tokens": [
          {
            "text": "누",
            "time": 113.64
          },
          {
            "text": "군 ",
            "time": 113.9
          },
          {
            "text": "뭐 ",
            "time": 114.17
          },
          {
            "text": "누",
            "time": 114.66
          },
          {
            "text": "군 ",
            "time": 114.92
          },
          {
            "text": "뭐 ",
            "time": 115.18
          },
          {
            "text": "안 ",
            "time": 115.68
          },
          {
            "text": "바",
            "time": 115.94
          },
          {
            "text": "빠",
            "time": 116.19
          },
          {
            "text": "서 ",
            "time": 116.49
          },
          {
            "text": "이",
            "time": 116.7
          },
          {
            "text": "래",
            "time": 116.97
          }
        ]
      },
      {
        "text": "통금 일 과제 이런저런 핑계만 대",
        "time": 117.36,
        "tokens": [
          {
            "text": "통",
            "time": 117.36
          },
          {
            "text": "금 ",
            "time": 117.72
          },
          {
            "text": "일 ",
            "time": 117.97
          },
          {
            "text": "과",
            "time": 118.23
          },
          {
            "text": "제 ",
            "time": 118.74
          },
          {
            "text": "이",
            "time": 119.25
          },
          {
            "text": "런",
            "time": 119.75
          },
          {
            "text": "저",
            "time": 120.24
          },
          {
            "text": "런 ",
            "time": 120.51
          },
          {
            "text": "핑",
            "time": 120.77
          },
          {
            "text": "계",
            "time": 121.02
          },
          {
            "text": "만 ",
            "time": 121.79
          },
          {
            "text": "대",
            "time": 122.29
          }
        ]
      },
      {
        "text": "잠깐인 거 알잖아 Say yes",
        "time": 122.73,
        "tokens": [
          {
            "text": "잠",
            "time": 122.73
          },
          {
            "text": "깐",
            "time": 123.31
          },
          {
            "text": "인 ",
            "time": 123.82
          },
          {
            "text": "거 ",
            "time": 124.83
          },
          {
            "text": "알",
            "time": 125.86
          },
          {
            "text": "잖",
            "time": 126.87
          },
          {
            "text": "아 ",
            "time": 127.88
          },
          {
            "text": "Say ",
            "time": 129.15
          },
          {
            "text": "yes",
            "time": 129.4
          }
        ]
      },
      {
        "text": "꼭꼭 숨어라 보일 듯 말 듯",
        "time": 130.02,
        "tokens": [
          {
            "text": "꼭",
            "time": 130.02
          },
          {
            "text": "꼭 ",
            "time": 130.43
          },
          {
            "text": "숨",
            "time": 130.93
          },
          {
            "text": "어",
            "time": 131.44
          },
          {
            "text": "라 ",
            "time": 131.95
          },
          {
            "text": "보",
            "time": 132.22
          },
          {
            "text": "일 ",
            "time": 132.72
          },
          {
            "text": "듯 ",
            "time": 132.97
          },
          {
            "text": "말 ",
            "time": 133.24
          },
          {
            "text": "듯",
            "time": 133.73
          }
        ]
      },
      {
        "text": "난 널 알 수가 없어",
        "time": 133.94,
        "tokens": [
          {
            "text": "난 ",
            "time": 133.94
          },
          {
            "text": "널 ",
            "time": 134.25
          },
          {
            "text": "알 ",
            "time": 134.5
          },
          {
            "text": "수",
            "time": 135.01
          },
          {
            "text": "가 ",
            "time": 135.52
          },
          {
            "text": "없",
            "time": 136.29
          },
          {
            "text": "어",
            "time": 137.04
          }
        ]
      },
      {
        "text": "우린 가까운데 멀리 있는 것 같아",
        "time": 137.71,
        "tokens": [
          {
            "text": "우",
            "time": 137.71
          },
          {
            "text": "린 ",
            "time": 138.06
          },
          {
            "text": "가",
            "time": 138.33
          },
          {
            "text": "까",
            "time": 138.57
          },
          {
            "text": "운",
            "time": 139.06
          },
          {
            "text": "데 ",
            "time": 139.58
          },
          {
            "text": "멀",
            "time": 139.85
          },
          {
            "text": "리 ",
            "time": 140.09
          },
          {
            "text": "있",
            "time": 140.36
          },
          {
            "text": "는 ",
            "time": 140.86
          },
          {
            "text": "것 ",
            "time": 141.1
          },
          {
            "text": "같",
            "time": 141.35
          },
          {
            "text": "아",
            "time": 141.87
          }
        ]
      },
      {
        "text": "마치 Long D",
        "time": 141.97,
        "tokens": [
          {
            "text": "마",
            "time": 141.97
          },
          {
            "text": "치 ",
            "time": 142.38
          },
          {
            "text": "Long ",
            "time": 142.64
          },
          {
            "text": "D",
            "time": 143.14
          }
        ]
      },
      {
        "text": "I feel like Long D",
        "time": 143.53,
        "end": 147.6
      },
      {
        "text": "꼭꼭 눈을 감았다 뜨면",
        "time": 162.73,
        "tokens": [
          {
            "text": "꼭",
            "time": 162.73
          },
          {
            "text": "꼭 ",
            "time": 162.99
          },
          {
            "text": "눈",
            "time": 163.48
          },
          {
            "text": "을 ",
            "time": 164.01
          },
          {
            "text": "감",
            "time": 164.26
          },
          {
            "text": "았",
            "time": 164.52
          },
          {
            "text": "다 ",
            "time": 164.8
          },
          {
            "text": "뜨",
            "time": 165.26
          },
          {
            "text": "면",
            "time": 165.78
          }
        ]
      },
      {
        "text": "앞에 나타나 어서",
        "time": 166.33,
        "tokens": [
          {
            "text": "앞",
            "time": 166.33
          },
          {
            "text": "에 ",
            "time": 167.04
          },
          {
            "text": "나",
            "time": 167.54
          },
          {
            "text": "타",
            "time": 168.32
          },
          {
            "text": "나 ",
            "time": 168.84
          },
          {
            "text": "어",
            "time": 169.34
          },
          {
            "text": "서",
            "time": 169.84
          }
        ]
      },
      {
        "text": "우린 가까운데 멀리 있는 것 같아",
        "time": 170.28,
        "tokens": [
          {
            "text": "우",
            "time": 170.28
          },
          {
            "text": "린 ",
            "time": 170.64
          },
          {
            "text": "가",
            "time": 170.86
          },
          {
            "text": "까",
            "time": 171.14
          },
          {
            "text": "운",
            "time": 171.61
          },
          {
            "text": "데 ",
            "time": 172.13
          },
          {
            "text": "멀",
            "time": 172.39
          },
          {
            "text": "리 ",
            "time": 172.65
          },
          {
            "text": "있",
            "time": 172.9
          },
          {
            "text": "는 ",
            "time": 173.19
          },
          {
            "text": "것 ",
            "time": 173.4
          },
          {
            "text": "같",
            "time": 173.65
          },
          {
            "text": "아",
            "time": 173.89
          }
        ]
      },
      {
        "text": "마치 Long D",
        "time": 174.45,
        "tokens": [
          {
            "text": "마",
            "time": 174.45
          },
          {
            "text": "치 ",
            "time": 174.93
          },
          {
            "text": "Long ",
            "time": 175.19
          },
          {
            "text": "D",
            "time": 175.67
          }
        ]
      },
      {
        "text": "I feel like Long D",
        "time": 176.29,
        "tokens": [
          {
            "text": "I ",
            "time": 176.29
          },
          {
            "text": "feel ",
            "time": 176.72
          },
          {
            "text": "like ",
            "time": 177.96
          },
          {
            "text": "Long ",
            "time": 178.21
          },
          {
            "text": "D",
            "time": 178.47
          }
        ]
      }
    ]
  },
  {
    "id": "close-to-you",
    "title": "Close To You",
    "artist": "Lady Gaga",
    "group": "yujeong",
    "src": "./assets/audio/close-to-you.mp3",
    "duration": 164.336,
    "lyricsFile": "./content/lyrics/close-to-you.txt",
    "lyricTimes": [
      8.95,
      14.47,
      19.4,
      24.08,
      27.63,
      33.0,
      37.97,
      42.56,
      47.42,
      51.5,
      55.95,
      59.41,
      64.88,
      70.01,
      75.47,
      79.98,
      103.39,
      107.57,
      112.0,
      115.53,
      120.81,
      125.81,
      131.28,
      136.01,
      140.65,
      144.65,
      149.85,
      152.0,
      154.16,
      156.3
    ],
    "lyrics": []
  },
  {
    "id": "say-i-love-you",
    "title": "사랑한다 말해요",
    "artist": "김예림",
    "group": "yujeong",
    "src": "./assets/audio/say-i-love-you.mp3",
    "duration": 258.351,
    "lyricsFile": "./content/lyrics/say-i-love-you.txt",
    "lyricTimes": [
      16.06,
      24.08,
      32.37,
      40.48,
      48.46,
      56.4,
      63.98,
      72.23,
      80.26,
      88.26,
      96.23,
      104.43,
      111.88,
      119.9,
      143.94,
      147.81,
      152.69,
      161.78,
      168.76,
      175.84,
      183.69,
      191.76,
      199.71,
      207.77,
      215.69,
      223.69,
      231.61
    ],
    "lyrics": []
  }
];
