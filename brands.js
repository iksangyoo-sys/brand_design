// 브랜드 디자인 데이터 (AI리터러시연구원 정리)
// 형식: id | 이름 | 영문 | 분류 | 테마(l 라이트, d 다크) | 색 5개(주색,보조,강조,배경,글자) | 브랜드 서체(참고) | 실습용 무료 서체 | 분위기 | 모서리(px) | 한 줄 설명
// 주색·보조색은 공개된 브랜드 색을 참고했고, 강조·배경·글자색은 실습에 쓰기 좋게 맞춘 값입니다.
window.BRANDS_RAW = `
toss|토스|Toss|핀테크|l|0064FF,6B7684,F04452,F2F4F6,191F28|Toss Product Sans|Pretendard|간결·친절·신뢰|16|큰 숫자와 짧은 문장, 넉넉한 여백으로 어려운 금융을 쉽게 보이게 합니다.
kakaobank|카카오뱅크|KakaoBank|핀테크|l|FFE300,4B4B4B,2D6BF4,F7F7F7,1E1E1E|-|Pretendard|친근·단순·모바일|14|노란 포인트 하나와 회색 정보 구조로 은행을 가볍게 만듭니다.
shinhan|신한은행|Shinhan Bank|핀테크|l|0046FF,2A2A2A,00B2FF,F5F7FB,111111|신한체|Pretendard|명쾌·젊음·디지털|12|선명한 파랑과 굵은 제목으로 디지털 금융의 속도감을 보여 줍니다.
kb|KB국민은행|KB Kookmin Bank|핀테크|l|FFBC00,545045,2F6FD1,F7F5F0,222222|KB금융체|Pretendard|안정·따뜻·금융|8|노랑과 따뜻한 회갈색으로 믿음직하면서 부드러운 인상을 줍니다.
stripe|스트라이프|Stripe|핀테크|l|635BFF,0A2540,00D4FF,F6F9FC,0A2540|Söhne|Pretendard|정교·그라데이션·개발자|8|보라·남색 그라데이션과 촘촘한 정보 배치로 기술력을 드러냅니다.
naver|네이버|NAVER|플랫폼|l|03C75A,1E1E23,0068C3,F5F7F8,111111|나눔스퀘어|나눔스퀘어|정보·검색·명료|8|초록 한 가지를 신호로 쓰고 나머지는 정보 위계로 정리합니다.
kakao|카카오|Kakao|플랫폼|l|FEE500,3C1E1E,FF7E36,FFFDF0,191919|-|Noto Sans KR|친근·명랑·대화형|12|말풍선처럼 둥근 형태와 노랑·갈색 조합으로 대화의 온기를 표현합니다.
baemin|배달의민족|Baemin|플랫폼|l|2AC1BC,333333,FFB000,F5F9F9,222222|배민 한나체·주아체(무료 배포)|주아체|유쾌·말장난·B급|14|민트색과 손글씨 느낌 서체, 재치 있는 문구가 핵심입니다.
daangn|당근|Daangn|플랫폼|l|FF6F0F,868B94,00A05B,F7F8FA,212124|-|Pretendard|동네·따뜻·친근|12|주황 하나로 시선을 모으고 회색 정보로 차분하게 받쳐 줍니다.
airbnb|에어비앤비|Airbnb|플랫폼|l|FF385C,717171,00A699,F7F7F7,222222|Airbnb Cereal|Pretendard|환대·여행·따뜻|12|사진을 크게 쓰고 분홍빛 빨강을 버튼과 핵심 행동에만 씁니다.
samsung|삼성전자|Samsung Electronics|제조·전자|l|1428A0,757575,0381FE,F4F4F4,000000|SamsungOne|Pretendard|정제·기술·글로벌|20|짙은 파랑과 검정, 둥근 알약 버튼으로 정돈된 기술 이미지를 만듭니다.
lg|LG전자|LG Electronics|제조·전자|l|A50034,6B6B6B,F6A800,F8F8F8,1A1A1A|LG Smart|Pretendard|생활·인간적·따뜻|12|와인빛 빨강과 회색으로 가전의 생활감과 따뜻함을 전합니다.
posco|포스코|POSCO|제조·전자|l|05507D,0094D8,F5A800,F3F6F9,0B1E33|-|Pretendard|묵직·신뢰·산업|2|깊은 파랑과 각진 형태로 철강 산업의 무게감과 신뢰를 표현합니다.
sk|SK|SK|제조·전자|l|EA002C,F47725,FFC300,F7F7F7,222222|-|Pretendard|행복·에너지·도전|8|빨강에서 주황으로 이어지는 색으로 에너지와 성장의 이미지를 줍니다.
ibm|IBM|IBM|제조·전자|l|0F62FE,525252,24A148,F4F4F4,161616|IBM Plex Sans(무료)|IBM Plex Sans KR|정밀·체계·엔터프라이즈|0|격자와 직각 모서리, 파랑 한 가지로 체계적인 신뢰를 보여 줍니다.
hyundai|현대자동차|Hyundai Motor|모빌리티|l|002C5F,00AAD2,C7B299,F6F3F2,000000|Hyundai Sans|Pretendard|절제·프리미엄·미래|0|짙은 남색과 모래빛 중립색으로 차분한 고급스러움을 만듭니다.
tesla|테슬라|Tesla|모빌리티|l|E31937,5C5E62,3E6AE1,F4F4F4,171A20|Gotham|Pretendard|미래·미니멀·기술|4|제품 사진 위에 최소한의 글자만 얹는 극단적인 미니멀리즘입니다.
uber|우버|Uber|모빌리티|l|000000,545454,276EF1,F6F6F6,000000|Uber Move|Pretendard|단호·이동·간결|8|검정과 흰색 위주로 정보만 남기고 파랑은 지도·경로에만 씁니다.
musinsa|무신사|MUSINSA|커머스·생활|l|000000,767676,0078FF,FFFFFF,000000|-|Pretendard|무채색·패션·에디토리얼|0|흑백 대비와 큰 사진, 직각 레이아웃으로 잡지 같은 인상을 줍니다.
kurly|컬리|Kurly|커머스·생활|l|5F0080,333333,FA622F,F7F4F8,222222|-|Pretendard|프리미엄·신선·정갈|4|보라색 하나와 정갈한 사진으로 신선 식품의 고급스러움을 강조합니다.
ikea|이케아|IKEA|커머스·생활|l|0058A3,FFDB00,CC0008,F5F5F5,111111|Noto IKEA|Noto Sans KR|실용·명랑·민주적|32|파랑·노랑 대비와 쉬운 그림 설명으로 누구나 이해하게 만듭니다.
nike|나이키|Nike|커머스·생활|l|111111,757575,FA5400,F5F5F5,111111|Futura·Helvetica|Pretendard Black|역동·대담·스포츠|30|아주 굵은 대문자 제목과 흑백 사진, 주황 포인트로 힘을 보여 줍니다.
tiffany|티파니|Tiffany & Co.|커머스·생활|l|81D8D0,000000,B4975A,FFFFFF,000000|-|Noto Serif KR|우아·선물·고급|0|민트빛 파랑 한 가지와 세리프 서체로 선물 같은 우아함을 줍니다.
starbucks|스타벅스|Starbucks|식음료|l|00704A,1E3932,CBA258,F2F0EB,1E3932|SoDo Sans|Noto Sans KR|자연·여유·프리미엄|50|짙은 초록과 크림색 배경, 금색 포인트로 편안한 고급감을 냅니다.
mcdonalds|맥도날드|McDonald's|식음료|l|FFC72C,DA291C,27251F,FFF8E6,27251F|Speedee|Pretendard|즐거움·대중·식욕|12|노랑과 빨강의 강한 대비로 즉각적인 즐거움과 식욕을 자극합니다.
netflix|넷플릭스|Netflix|미디어|d|E50914,564D4D,F5F5F1,141414,FFFFFF|Netflix Sans|Pretendard|강렬·극적·몰입|4|검은 화면에 빨강 하나, 큰 이미지로 극장 같은 몰입감을 만듭니다.
spotify|스포티파이|Spotify|미디어|d|1DB954,B3B3B3,F573A0,121212,FFFFFF|Circular|Pretendard|리듬·젊음·대담|50|어두운 배경에 형광빛 초록, 둥근 형태로 음악의 리듬감을 표현합니다.
apple|애플|Apple|테크·AI|l|0071E3,6E6E73,BF4800,F5F5F7,1D1D1F|SF Pro|Pretendard|미니멀·정밀·여백|18|넓은 여백과 큰 제목, 제품 하나에 집중하는 절제된 구성입니다.
google|구글|Google|테크·AI|l|4285F4,34A853,EA4335,F8F9FA,202124|Google Sans|Noto Sans KR|친근·명료·다채|16|네 가지 원색을 작게 나눠 쓰고 나머지는 흰 공간으로 둡니다.
nvidia|엔비디아|NVIDIA|테크·AI|d|76B900,8C8C8C,BFE600,000000,FFFFFF|-|Pretendard|기술·성능·강렬|0|검정 바탕에 연두색 하나로 성능과 기술력을 강하게 드러냅니다.
claude|클로드|Claude|테크·AI|l|D97757,6A9BCC,788C5D,FAF9F5,141413|Styrene·Tiempos|Noto Serif KR|지적·따뜻·인문|12|따뜻한 미색 배경과 테라코타색, 세리프 제목으로 사려 깊은 인상을 줍니다.
linear|리니어|Linear|생산성|d|5E6AD2,8A8F98,F2C94C,08090A,F7F8F8|Inter(무료)|Pretendard|집중·속도·다크|8|어두운 배경과 보랏빛 파랑, 얇은 선으로 빠르고 정돈된 느낌을 줍니다.
notion|노션|Notion|생산성|l|000000,787774,EB5757,F7F6F3,37352F|-|Pretendard|차분·문서·여백|6|흑백과 손그림 아이콘, 넓은 여백으로 문서 같은 차분함을 줍니다.
microsoft|마이크로소프트|Microsoft|생산성|l|0078D4,7FBA00,FFB900,F3F2F1,201F1E|Segoe UI|맑은 고딕|실용·업무·질서|4|파랑 중심에 로고의 네 색을 작게 섞어 업무 도구다운 질서를 줍니다.
slack|슬랙|Slack|생산성|l|4A154B,36C5F0,ECB22E,F8F8F8,1D1C1D|-|Pretendard|협업·명랑·대화|8|짙은 가지색 바탕 위에 밝은 네 가지 색으로 협업의 활기를 표현합니다.
figma|피그마|Figma|생산성|l|A259FF,1ABCFE,F24E1E,F5F5F5,1E1E1E|-|Pretendard|창작·실험·다채|8|다섯 가지 밝은 색을 도형 단위로 써서 창작의 즐거움을 보여 줍니다.
duolingo|듀오링고|Duolingo|교육|l|58CC02,1CB0F6,FF4B4B,FFFFFF,4B4B4B|Feather Bold|Pretendard|학습·유쾌·게임|16|밝은 초록과 두꺼운 둥근 버튼으로 공부를 게임처럼 느끼게 합니다.
vercel|버셀|Vercel|개발·클라우드|d|FFFFFF,A1A1A1,0070F3,000000,EDEDED|Geist(무료)|Pretendard|미니멀·흑백·개발자|8|검정 바탕에 흰 글자, 얇은 테두리만으로 군더더기 없는 개발 도구 느낌을 줍니다.
github|깃허브|GitHub|개발·클라우드|l|24292F,57606A,1F883D,F6F8FA,1F2328|Mona Sans(무료)|Pretendard|개발·협업·체계|6|회색 정보 구조에 초록 버튼 하나로 행동을 이끄는 Primer 디자인 시스템입니다.
supabase|수파베이스|Supabase|개발·클라우드|d|3ECF8E,8F8F8F,F5A623,1C1C1C,EDEDED|-|Pretendard|오픈소스·다크·활기|6|어두운 바탕에 에메랄드빛 초록으로 오픈소스 개발 도구의 활기를 보여 줍니다.
atlassian|아틀라시안|Atlassian|생산성|l|0052CC,42526E,FF5630,F4F5F7,172B4D|Charlie Sans|Pretendard|협업·체계·명료|4|파랑 중심의 차분한 색과 촘촘한 간격 규칙으로 업무 도구의 질서를 만듭니다.
dropbox|드롭박스|Dropbox|생산성|l|0061FE,1E1919,FF8C19,F7F5F2,1E1919|Sharp Grotesk|Pretendard|창작·대담·여백|4|선명한 파랑과 미색 배경, 큰 글자로 창작 도구다운 대담함을 줍니다.
adobe|어도비|Adobe|생산성|l|EB1000,2C2C2C,1473E6,F5F5F5,222222|Adobe Clean|Pretendard|창작·전문·강렬|4|빨강 하나를 상징색으로 쓰고 회색 단계로 정돈하는 Spectrum 디자인 시스템입니다.
salesforce|세일즈포스|Salesforce|생산성|l|00A1E0,032D60,FE9339,F3F3F3,181818|Salesforce Sans|Pretendard|신뢰·친근·엔터프라이즈|4|하늘색과 남색으로 친근한 기업용 서비스를 표현하는 Lightning 디자인 시스템입니다.
shopify|쇼피파이|Shopify|커머스·생활|l|008060,5C5F62,FFC453,F6F6F7,202223|-|Pretendard|상점·성장·실용|8|초록 하나와 회색 정보 구조로 판매자가 쓰기 쉬운 화면을 만드는 Polaris 디자인 시스템입니다.
mailchimp|메일침프|Mailchimp|플랫폼|l|FFE01B,241C15,007C89,F6F6F4,241C15|Means|Pretendard|유쾌·일러스트·친근|8|노랑과 짙은 갈색, 손그림 일러스트로 마케팅 도구에 유머를 더합니다.
discord|디스코드|Discord|미디어|d|5865F2,B5BAC1,23A55A,313338,F2F3F5|gg sans|Pretendard|커뮤니티·게임·친근|8|어두운 회청색 바탕에 보랏빛 파랑으로 게임 커뮤니티의 친근함을 표현합니다.
literacy|AI리터러시연구원|AI Literacy Institute|가상·예시|l|C96442,5F7A52,B98A6C,FAF9F5,141413|-|Noto Serif KR|인문·실용·따뜻|16|우리 연구원 자료 모음에 쓰는 테라코타·올리브 조합입니다.
greencell|그린셀(가상)|GreenCell|가상·예시|l|0E7C66,1F3A5F,F2B705,F4F7F6,14213D|-|Pretendard|친환경·기술·성장|8|이차전지 소재 회사를 가정한 예시로, 초록·남색에 노랑 포인트를 씁니다.
hanbit|한빛제조(가상)|Hanbit Manufacturing|가상·예시|l|1F4E79,7F8C8D,E67E22,F2F4F5,1B1B1B|-|Pretendard|안전·정확·현장|4|제조 현장 보고서를 가정한 예시로, 남색 기본에 주황을 경고색으로 씁니다.
`;
