// 바이브코딩 훈련소 퀴즈·학습 데이터
// 초보 기준: 툴 종류가 많고 하는 일이 다름 → 그걸 먼저 가르친다

const QUIZ_SOURCE = {
  "기초 이론": {
    summary: `
      <div class="study-hero">🎯 이 단원에서 얻는 것</div>
      <p class="study-lead">바이브코딩은 문법을 외우는 공부가 아닙니다. 말로 시키고, 결과를 확인하는 일입니다.</p>

      <h3>한 줄 정의</h3>
      <p>만들고 싶은 것을 <strong>말로 전달</strong>하고, AI가 코드를 만들며, 사람이 <strong>맞는지 확인</strong>하는 방식입니다.</p>

      <h3>초보가 하는 일 3가지</h3>
      <ul class="study-list">
        <li><strong>시키기</strong> — 누가 쓰는지, 무엇을, 어디까지 만들지 말하기</li>
        <li><strong>보기</strong> — 미리보기·파일을 열어 실제로 눌러보기</li>
        <li><strong>고치기</strong> — 유지·변경·삭제를 나눠 다시 말하기</li>
      </ul>

      <div class="study-tip">
        <strong>💡 실전 TIP</strong>
        <p>"앱 만들어줘"보다<br>
        <em>"오늘 쓴 돈을 더하는 계산기. 항목과 금액 입력, 합계 표시, 모바일에서 큰 버튼"</em>
        처럼 목적과 완료 기준을 적으세요.</p>
      </div>

      <div class="study-mistake">
        <strong>⚠️ 자주 하는 실수</strong>
        <p>AI가 만들었다고 끝이 아닙니다. 눌러보고 숫자가 맞는지 보는 사람이 초보입니다.</p>
      </div>

      <div class="study-takeaway">
        <strong>🧠 한 줄 암기</strong>
        <p>사람은 코더가 아니라 <strong>줄이고, 계획을 받고, 눌러보는 감독</strong>이다. 자리를 비우면 안 된다.</p>
      </div>
    `,
    questions: [
      {
        question: "바이브코딩에서 초보가 제일 먼저 할 일은?",
        choices: [
          "프로그래밍 언어 문법부터 외운다",
          "만들고 싶은 것을 구체적으로 말로 시킨다",
          "AI에게 판단까지 전부 맡기고 자리를 비운다",
          "서버를 직접 설치한다",
        ],
        answer: 1,
        explanation:
          "문법 암기보다 '무엇을 만들지'를 말로 전달하는 게 시작입니다. 만든 뒤에는 사람이 확인합니다.",
      },
      {
        question: "AI가 코드를 만들어 줬을 때 바로 하면 안 되는 일은?",
        choices: [
          "화면을 열어 버튼을 눌러본다",
          "확인하지 않고 바로 배포하거나 공유한다",
          "이상한 점을 다시 말로 고친다",
          "에러가 나면 메시지를 붙여넣는다",
        ],
        answer: 1,
        explanation:
          "그럴듯해 보여도 동작과 다를 수 있습니다. 눌러보고 확인한 뒤에 공유하세요.",
      },
      {
        question: "바이브코딩에서 사람의 역할로 가장 가까운 것은?",
        choices: [
          "모든 코드를 손으로 치는 사람",
          "시키고 결과를 확인하는 감독",
          "AI의 심부름만 하는 보조",
          "문법 시험 감독관",
        ],
        answer: 1,
        explanation:
          "사람은 의도를 지시하고 결과물을 검증합니다. AI의 보조자가 아니라 지휘하는 쪽입니다.",
      },
      {
        question: "다음 중 초보에게 더 좋은 첫 요청은?",
        choices: [
          "멋진 사이트 아무거나 만들어줘",
          "로그인·결제·채팅이 있는 SNS를 한 번에",
          "커피값을 더하는 한 화면 계산기. 추가 버튼과 합계만",
          "대기업 수준으로 완벽하게",
        ],
        answer: 2,
        explanation:
          "첫 작품은 한 화면, 한 기능이 성공입니다. 범위가 작을수록 AI도 초보도 버립니다.",
      },
      {
        question: "바이브코딩이 문법 공부와 다른 점은?",
        choices: [
          "코드를 전혀 볼 필요가 없다",
          "말로 시키고 결과를 보는 게 중심이다",
          "테스트가 필요 없다",
          "사람은 아무 책임도 없다",
        ],
        answer: 1,
        explanation:
          "코드를 몰라도 시작할 수 있지만, 결과는 사람이 봐야 합니다. 책임이 없어지는 방식은 아닙니다.",
      },
      {
        question: "Replit 같은 초보 코스가 사람에게 맡기는 일로 가장 가까운 것은?",
        choices: [
          "문법 암기와 서버 설치",
          "목표·취향·제약·출시 여부를 정하는 일",
          "AI가 쓴 글을 그대로 믿는 일",
          "툴을 일곱 개 동시에 켜는 일",
        ],
        answer: 1,
        explanation:
          "사람은 제품 감독입니다. 누가 쓰는지, 무엇이 좋은지, 어디까지 만들지 정하고 결과를 봅니다.",
      },
      {
        question: "첫 작품을 줄이는 네 칸으로 맞는 것은?",
        choices: [
          "한 사람 · 한 문제 · 한 행동 · 한 결과",
          "일곱 툴 · 세 서버 · 두 결제 · 한 SNS",
          "문법 · 알고리즘 · 네트워크 · 컴파일러",
          "로고 · 슬로건 · 광고 · 투자",
        ],
        answer: 0,
        explanation:
          "초보가 몇 달 막히는 이유는 머릿속 완제품을 한 번에 시키기 때문입니다. 네 칸이 안 되면 아직 만들 때가 아닙니다.",
      },
    ],
  },

  "툴 고르기": {
    summary: `
      <div class="study-hero">🎯 이 단원에서 얻는 것</div>
      <p class="study-lead">툴 이름이 많은 게 문제가 아닙니다. <strong>종류를 섞어 고르는 것</strong>이 문제입니다.</p>

      <h3>세 갈래만 외우세요</h3>
      <ul class="study-list">
        <li><strong>앱 공장</strong> — 말로 시키면 미리보기가 뜸. Lovable, Replit, Genspark</li>
        <li><strong>편집기</strong> — 파일을 보면서 같이 고침. Cursor, Antigravity</li>
        <li><strong>에이전트</strong> — 폴더/일을 맡기고 결과를 받음. Claude Code, Codex</li>
      </ul>

      <div class="study-example">
        <strong>📌 같은 말, 다른 결과</strong>
        <p>"계산기 만들어줘"를 넣으면<br>
        앱 공장 → 주소/미리보기<br>
        편집기 → 프로젝트 파일<br>
        에이전트 → 파일 변경 + 작업 로그</p>
      </div>

      <div class="study-tip">
        <strong>💡 초보 고르는 법</strong>
        <p>코드를 보기 싫다 → 앱 공장<br>
        파일은 보고 싶다 → 편집기<br>
        일을 통째로 맡기고 싶다 → 에이전트<br>
        이미 쓰는 툴이 있으면 그걸 먼저 쓴다.</p>
      </div>

      <div class="study-mistake">
        <strong>⚠️ 자주 하는 실수</strong>
        <p>Cursor나 Claude만 정답이라고 외우기.
        툴마다 잘하는 일이 다릅니다.</p>
      </div>

      <div class="study-takeaway">
        <strong>🧠 한 줄 암기</strong>
        <p>브랜드보다 <strong>앱 공장 / 편집기 / 에이전트</strong> 칸을 먼저 본다.</p>
      </div>
    `,
    questions: [
      {
        question: "코드를 거의 안 보고, 브라우저에서 바로 화면이 나오게 하고 싶다. 어디에 가까운가?",
        choices: ["앱 공장 (Lovable, Replit, Genspark)", "편집기만", "에이전트만", "포토샵"],
        answer: 0,
        explanation:
          "앱 공장은 말로 시키면 미리보기가 뜹니다. 폴더와 터미널을 몰라도 시작할 수 있습니다.",
      },
      {
        question: "Cursor와 Antigravity가 속하는 갈래는?",
        choices: ["앱 공장", "편집기", "데이터베이스", "도메인 판매"],
        answer: 1,
        explanation:
          "둘 다 파일을 열어두고 AI와 같이 고치는 편집기형입니다. 미리보기 전용 앱 공장과는 다릅니다.",
      },
      {
        question: "Claude Code와 Codex가 속하는 갈래는?",
        choices: ["앱 공장", "그림 도구", "에이전트", "스프레드시트"],
        answer: 2,
        explanation:
          "폴더나 작업을 맡기고 결과(파일·로그)를 받는 에이전트형입니다.",
      },
      {
        question: "같은 '계산기 만들어줘'를 Lovable에 넣으면 보통 무엇이 나오나?",
        choices: [
          "터미널 로그만",
          "미리보기 화면이나 공유 주소",
          "반드시 내 PC 폴더만",
          "엑셀 파일만",
        ],
        answer: 1,
        explanation:
          "앱 공장은 화면 미리보기·배포 주소가 먼저 나옵니다. 파일이 안 보인다고 실패한 게 아닙니다.",
      },
      {
        question: "이미 Replit을 쓰고 있는데, 초보가 제일 먼저 할 일은?",
        choices: [
          "무조건 Cursor로 갈아탄다",
          "Replit에서 작은 앱 하나부터 시킨다",
          "일곱 개 툴을 동시에 설치한다",
          "에이전트 용어부터 전부 외운다",
        ],
        answer: 1,
        explanation:
          "이미 쓰는 툴이 있으면 그걸 먼저 씁니다. 새로 까는 게 숙제가 아닙니다.",
      },
      {
        question: "Genspark의 특징으로 더 가까운 것은?",
        choices: [
          "코딩만 하는 메모장",
          "앱·조사·문서 등을 한 공간에서 맡기는 워크스페이스",
          "오직 터미널만 있는 도구",
          "이미지 필터 앱",
        ],
        answer: 1,
        explanation:
          "Genspark는 앱 빌더와 에이전트 워크스페이스가 같이 있습니다. 코딩 전용 IDE와는 결이 다릅니다.",
      },
      {
        question: "다음 중 틀린 말은?",
        choices: [
          "툴마다 결과 형태가 다르다",
          "초보의 정답 툴은 Cursor 하나뿐이다",
          "Lovable은 미리보기에 강하다",
          "Codex는 일을 맡겨 돌리는 쪽에 가깝다",
        ],
        answer: 1,
        explanation:
          "정답 툴은 없습니다. 코드를 보기 싫으면 앱 공장이 더 맞는 첫 선택일 수 있습니다.",
      },
    ],
  },

  "개발 기초": {
    summary: `
      <div class="study-hero">🎯 이 단원에서 얻는 것</div>
      <p class="study-lead">AI에게 범위를 말하려면, 앱이 네 칸으로 나뉜다는 것만 알면 됩니다.</p>

      <h3>식당 비유</h3>
      <ul class="study-list">
        <li><strong>프론트엔드</strong> = 홀 — 손님이 보는 화면</li>
        <li><strong>백엔드</strong> = 주방 — 계산·처리</li>
        <li><strong>API</strong> = 웨이터 — 주문과 음식 전달</li>
        <li><strong>데이터베이스</strong> = 창고 — 데이터 보관</li>
      </ul>

      <div class="study-tip">
        <strong>💡 실전 TIP</strong>
        <p>AI에게 <em>"화면만"</em> / <em>"저장까지"</em> / <em>"로그인 서버는 나중에"</em>
        처럼 칸을 지정하세요. "전부"는 범위를 오해합니다.</p>
      </div>

      <div class="study-takeaway">
        <strong>🧠 한 줄 암기</strong>
        <p>화면 · 로직 · 전달 · 저장. 이번엔 어느 칸인지 말하고 시킨다.</p>
      </div>
    `,
    questions: [
      {
        question: "버튼과 입력창처럼 사용자가 보는 화면은?",
        choices: ["백엔드", "프론트엔드", "데이터베이스", "도메인"],
        answer: 1,
        explanation: "프론트엔드는 사람이 보고 누르는 화면입니다.",
      },
      {
        question: "저장해 둔 회원 정보나 목록을 꺼내 오는 곳은?",
        choices: ["폰트", "데이터베이스", "아이콘", "배경색"],
        answer: 1,
        explanation: "데이터베이스는 데이터를 보관하는 창고입니다.",
      },
      {
        question: "화면의 요청을 서버로 넘기는 전달자에 가까운 것은?",
        choices: ["API", "배경 이미지", "파비콘", "여백"],
        answer: 0,
        explanation: "API는 프론트와 백엔드 사이를 오가는 웨이터입니다.",
      },
      {
        question: "AI에게 '로그인 화면만 만들어줘'라고 하면 주로 어느 칸인가?",
        choices: ["서버실 공사", "프론트엔드 UI", "데이터베이스 전체 설계", "도메인 구매"],
        answer: 1,
        explanation:
          "화면·폼은 프론트입니다. 회원 저장·서버 검증은 따로 말해야 합니다.",
      },
      {
        question: "초보가 '전부 다 만들어줘'만 외치면 생기는 일은?",
        choices: [
          "범위가 커져서 엉뚱한 기능이 섞인다",
          "항상 완벽한 제품이 나온다",
          "배포가 자동으로 끝난다",
          "에러가 절대 안 난다",
        ],
        answer: 0,
        explanation:
          "칸을 나누지 않으면 AI가 필요 없는 기능까지 붙입니다. 화면인지 저장인지 나눠 말하세요.",
      },
    ],
  },

  "시키는 말": {
    summary: `
      <div class="study-hero">🎯 이 단원에서 얻는 것</div>
      <p class="study-lead">초보 실력은 툴 이름이 아니라 <strong>다음에 무슨 말을 하느냐</strong>에서 갈립니다.</p>

      <h3>잘 되는 말의 뼈대</h3>
      <pre class="study-code">1) 아직 코드 쓰지 마. 계획만.
2) 계획이 맞으면 한 조각만.
한 사람 / 한 문제 / 한 행동 / 한 결과
하지 말 것, 이번엔 저장 안 함</pre>

      <div class="study-example">
        <strong>📌 에러가 났을 때</strong>
        <pre class="study-code">이 에러만 고치고, 다른 기능은 건드리지 마.
(에러 메시지 그대로 붙여넣기)
내가 한 행동: 추가 버튼을 눌렀다</pre>
      </div>

      <div class="study-tip">
        <strong>💡 툴에 따라 한 줄 덧붙이기</strong>
        <p>앱 공장 → "미리보기에서 모바일로도 보이게"<br>
        편집기 → "index.html 하나만"<br>
        에이전트 → "다른 파일은 만들지 마. 끝나면 실행 방법을 알려줘"</p>
      </div>

      <div class="study-mistake">
        <strong>⚠️ 최악</strong>
        <p>"알아서 잘해줘", "처음부터 다시", 에러를 숨기기.</p>
      </div>

      <div class="study-tip">
        <strong>💡 고치는 말</strong>
        <p>유지 / 변경 / 삭제 / 다음에 할 것<br>
        또는 문제 / 기대 / 범위</p>
      </div>

      <div class="study-takeaway">
        <strong>🧠 한 줄 암기</strong>
        <p>하지 말 것을 적으면 수정이 줄어든다. 고칠 때는 유지할 것도 말한다.</p>
      </div>
    `,
    questions: [
      {
        question: "결과가 별로일 때 초보가 하면 좋은 말은?",
        choices: [
          "처음부터 다시 만들어. 설명은 필요 없어",
          "버튼을 더 크게, 합계는 위에 두고, 다른 기능은 건드리지 마",
          "그냥 멋지게",
          "네가 알아서 판단해",
        ],
        answer: 1,
        explanation:
          "바꿀 점만 구체적으로, 범위는 좁게. 처음부터 다시는 같은 실수를 반복합니다.",
      },
      {
        question: "빨간 에러가 났을 때 가장 도움이 되는 행동은?",
        choices: [
          "에러를 지우고 새 채팅을 연다",
          "에러 글을 그대로 붙여넣고 '이것만 고치라'고 한다",
          "컴퓨터를 재시작한다",
          "툴을 바로 바꾼다",
        ],
        answer: 1,
        explanation:
          "에러 원문은 AI에게 가장 정확한 힌트입니다. 숨기면 같은 곳에서 또 넘어집니다.",
      },
      {
        question: "한 번에 시키면 실패하기 쉬운 요청은?",
        choices: [
          "목록에 삭제 버튼 하나만 추가해줘",
          "로그인, 결제, 채팅, 관리자 페이지를 오늘 안에",
          "글자 색만 검게 해줘",
          "빈 값이면 '아직 없음'이라고 보여줘",
        ],
        answer: 1,
        explanation:
          "기능이 많으면 AI도 초보도 길을 잃습니다. 하나가 된 다음에 다음 하나를 넣습니다.",
      },
      {
        question: "앱 공장(Lovable, Replit 등)에 넣으면 좋은 한 줄은?",
        choices: [
          "터미널 명령어만 잔뜩 출력해",
          "미리보기에서 바로 눌러볼 수 있게 만들어줘",
          "로컬 폴더 경로를 숨겨줘",
          "배포는 절대 하지 말고 설명만 해",
        ],
        answer: 1,
        explanation:
          "앱 공장은 미리보기가 강점입니다. 화면에서 확인하라고 말하는 게 맞습니다.",
      },
      {
        question: "편집기·에이전트에 넣으면 좋은 제약은?",
        choices: [
          "파일을 최대한 많이 쪼개줘",
          "index.html 하나만. 다른 파일은 만들지 마",
          "몰래 새 폴더를 여러 개 만들어",
          "설명 없이 코드만 100개 파일로",
        ],
        answer: 1,
        explanation:
          "초보는 파일이 적을수록 따라갑니다. 쓸데없이 나누지 말라고 못 박으세요.",
      },
      {
        question: "첫 프롬프트에 꼭 넣으면 좋은 세 칸은?",
        choices: [
          "멋진 정도, 유행 색, 유명 사이트 이름",
          "무엇(할 일) · 어떻게 보이나 · 무엇을 하나",
          "서버 사양, 주식 가격, 광고 단가",
          "사용 언어 문법 시험 범위",
        ],
        answer: 1,
        explanation:
          "무엇·어떻게 보이나·무엇을 하나가 있으면 AI가 추측을 줄입니다. 초보 서비스들이 공통으로 가르치는 뼈대입니다.",
      },
      {
        question: "다음 중 '알아서 잘해줘'가 나쁜 이유는?",
        choices: [
          "AI가 너무 느려져서",
          "완료 기준이 없어 추측으로 만들기 때문에",
          "한글을 못 읽어서",
          "미리보기가 금지되어 있어서",
        ],
        answer: 1,
        explanation:
          "기준이 없으면 AI가 추측합니다. 목표·제약·완료를 적는 게 프롬프트의 전부입니다.",
      },
      {
        question: "프롬프트에서 효과가 큰데 초보가 자주 빠뜨리는 칸은?",
        choices: [
          "사용 폰트 영문 이름",
          "하지 말 것 (로그인 만들지 마, 다른 파일 만들지 마)",
          "GPU 모델명",
          "회사 슬로건",
        ],
        answer: 1,
        explanation:
          "하지 말 것(비범위)을 적으면 AI가 멋대로 기능을 붙이는 일이 줄어듭니다. 초보 프롬프트 가이드가 가장 강조하는 칸입니다.",
      },
      {
        question: "결과를 고칠 때 가장 좋은 말은?",
        choices: [
          "더 멋지게 해줘",
          "유지: 합계는 그대로. 변경: 버튼만 크게. 삭제는 나중에",
          "처음부터 다시, 설명은 생략",
          "네가 알아서 디자인 판단해",
        ],
        answer: 1,
        explanation:
          "유지·변경·삭제·다음을 나누면 잘 된 화면을 지키면서 한곳만 고칩니다.",
      },
      {
        question: "화면이 이상할 때 쓰기 좋은 세 줄은?",
        choices: [
          "이상해 / 고쳐 / 빨리",
          "문제 / 기대 / 범위",
          "예쁘게 / 빠르게 / 완전하게",
          "서버 / 도메인 / 광고",
        ],
        answer: 1,
        explanation:
          "무엇이 문제인지, 어떻게 되어야 하는지, 어디만 건드릴지를 적으면 수정이 정확해집니다.",
      },
      {
        question: "채팅을 처음 열었을 때 초보가 먼저 하면 좋은 말은?",
        choices: [
          "완벽한 앱을 지금 코드로 다 만들어줘",
          "아직 코드 쓰지 마. 오늘 한 조각 계획만 적어줘",
          "로그인부터 서버까지 한 번에",
          "알아서 판단하고 배포까지 해",
        ],
        answer: 1,
        explanation:
          "Replit 공식 문서의 핵심은 Plan first입니다. 계획이 맞을 때만 만듭니다.",
      },
      {
        question: "새 대화를 열 때 넣으면 좋은 세 줄은?",
        choices: [
          "안녕 / 잘부탁해 / 멋있게",
          "지금까지 된 것 / 건드리지 말 것 / 이번 한 조각만",
          "툴 이름 / 가격 / 광고",
          "문법 시험 범위 세 개",
        ],
        answer: 1,
        explanation:
          "AI는 어제 대화를 기억한다고 가정하면 안 됩니다. 된 것·건드리지 말 것·이번 조각이 새 대화의 배경입니다.",
      },
    ],
  },

  "핵심 용어": {
    summary: `
      <div class="study-hero">🎯 이 단원에서 얻는 것</div>
      <p class="study-lead">대화에 나오는 말만 쓸 수 있으면 됩니다. 시험용 영어 단어장이 아닙니다.</p>

      <ul class="study-list">
        <li><strong>프롬프트</strong> — AI에게 하는 말</li>
        <li><strong>미리보기</strong> — 브라우저에서 바로 보는 화면</li>
        <li><strong>배포</strong> — 다른 사람도 링크로 보게 올리는 것</li>
        <li><strong>할루시네이션</strong> — 없는 기능을 있는 것처럼 말하는 것</li>
        <li><strong>컨텍스트</strong> — 지금 일에 필요한 배경 (에러, 파일, 원하는 화면)</li>
        <li><strong>슬라이스</strong> — 눌러볼 수 있는 작은 한 조각</li>
        <li><strong>체크포인트</strong> — 잘 된 버전을 남겨 두는 세이브</li>
        <li><strong>LLM</strong> — Claude, GPT, Gemini처럼 말을 알아듣는 모델</li>
      </ul>

      <div class="study-tip">
        <strong>💡 실전 TIP</strong>
        <p>그럴듯한 답이 나와도 눌러보세요. 할루시네이션은 자신감 있게 틀립니다.</p>
      </div>

      <div class="study-takeaway">
        <strong>🧠 한 줄 암기</strong>
        <p>좋은 결과 = 구체적인 말 + 배경 + 사람의 확인</p>
      </div>
    `,
    questions: [
      {
        question: "AI에게 하는 지시문을 부르는 말은?",
        choices: ["프롬프트", "프린터", "플러그", "픽셀"],
        answer: 0,
        explanation: "프롬프트는 AI에게 내리는 말입니다. 바이브코딩의 기본 도구입니다.",
      },
      {
        question: "없는 기능을 있는 것처럼 자신 있게 말하는 현상은?",
        choices: ["배포", "할루시네이션", "미리보기", "북마크"],
        answer: 1,
        explanation:
          "할루시네이션은 거짓을 진짜처럼 말하는 현상입니다. 그래서 실행 확인이 필요합니다.",
      },
      {
        question: "다른 사람이 링크로 내 앱을 보게 올리는 것은?",
        choices: ["저장만", "배포", "캡처", "북마크"],
        answer: 1,
        explanation: "배포는 인터넷에 올려 주소로 열어보게 하는 일입니다.",
      },
      {
        question: "에러 글, 원하는 화면, 지금 파일 상태를 AI에게 같이 주는 것은?",
        choices: ["배경화면", "컨텍스트", "테마", "폰트"],
        answer: 1,
        explanation:
          "컨텍스트는 답을 잘하려면 필요한 배경입니다. 없으면 AI가 추측합니다.",
      },
      {
        question: "Claude, GPT, Gemini를 묶어서 부르는 말에 가까운 것은?",
        choices: ["LLM", "USB", "PDF", "Wi-Fi"],
        answer: 0,
        explanation: "LLM은 말을 알아듣고 글을 만드는 거대 언어 모델입니다.",
      },
      {
        question: "눌러볼 수 있을 만큼만 잘라 만드는 작은 기능을 부르는 말은?",
        choices: ["슬라이스", "서버실", "도메인", "배너"],
        answer: 0,
        explanation:
          "슬라이스는 한 번에 확인 가능한 작은 조각입니다. 공식 초보 코스가 큰 앱을 이렇게 쪼개라고 가르칩니다.",
      },
    ],
  },

  프로세스: {
    summary: `
      <div class="study-hero">🎯 이 단원에서 얻는 것</div>
      <p class="study-lead">매일 같은 루프를 돕니다. 한 번에 완벽을 바라지 마세요.</p>

      <h3>루프</h3>
      <ol class="study-steps">
        <li><strong>줄이기</strong> — 한 사람 · 한 행동</li>
        <li><strong>계획</strong> — 코드 말고 순서만 받기</li>
        <li><strong>한 조각</strong> — 승인 뒤에만 만들기</li>
        <li><strong>눌러보기</strong> — 빈 화면 · 정상 · 이상한 값</li>
        <li><strong>피드백</strong> — 유지 · 변경 · 삭제</li>
      </ol>

      <div class="study-tip">
        <strong>💡 검증 체크</strong>
        <p>추가되나? 합계가 맞나? 빈 값·모바일도 봤나?<br>
        새 기능은 한 줄 요약 후 새 대화. 같은 고침이 두 번 실패하면 멈춘다.</p>
      </div>

      <div class="study-takeaway">
        <strong>🧠 한 줄 암기</strong>
        <p>지시 → 생성 → 검증 → 반복. 검증 없는 생성은 도박.</p>
      </div>
    `,
    questions: [
      {
        question: "AI가 만든 뒤 화면을 눌러보고 에러를 확인하는 단계는?",
        choices: ["지시", "생성", "검증", "포장"],
        answer: 2,
        explanation: "검증은 의도대로 도는지 보는 단계입니다. 여기서 실력이 갈립니다.",
      },
      {
        question: "올바른 순서는?",
        choices: [
          "생성 → 지시 → 반복 → 검증",
          "지시 → 생성 → 검증 → 반복",
          "검증 → 생성 → 지시 → 반복",
          "반복 → 배포 → 지시 → 생성",
        ],
        answer: 1,
        explanation: "먼저 시키고, 만들고, 확인하고, 고칩니다.",
      },
      {
        question: "기대와 다를 때 할 일은?",
        choices: [
          "툴을 바로 버린다",
          "틀린 점만 말해 다시 시킨다",
          "컴퓨터를 포맷한다",
          "문제를 숨긴다",
        ],
        answer: 1,
        explanation: "짧은 루프를 여러 번 도는 게 바이브코딩입니다.",
      },
      {
        question: "검증을 건너뛰면?",
        choices: [
          "항상 더 빠르게 성공한다",
          "그럴듯하지만 안 되는 앱을 공유할 수 있다",
          "할루시네이션이 사라진다",
          "배포가 자동으로 안전해진다",
        ],
        answer: 1,
        explanation: "확인하지 않은 결과물은 사고입니다. 공유 전에 누르세요.",
      },
      {
        question: "한 루프에서 욕심내지 말아야 할 것은?",
        choices: [
          "기능 하나만 확인하고 다음으로",
          "로그인·결제·알림을 한 번에 완성",
          "빈 값일 때 문구 확인",
          "버튼이 보이는지 확인",
        ],
        answer: 1,
        explanation: "루프는 짧게. 큰일은 여러 바퀴로 나눕니다.",
      },
      {
        question: "삭제 버튼을 새로 붙일 때 좋은 방법은?",
        choices: [
          "계산기 만들던 긴 대화에 이어서 시킨다",
          "잘 된 점을 두 줄로 요약한 뒤 새 대화를 연다",
          "로그인부터 다시 설계한다",
          "툴을 세 개 더 깐다",
        ],
        answer: 1,
        explanation:
          "새 기능은 새 대화가 안전합니다. 긴 채팅은 예전 지시를 섞습니다. DeepLearning.AI 초보 코스의 기본 습관입니다.",
      },
      {
        question: "같은 고침을 두 번 시켰는데도 그대로면?",
        choices: [
          "같은 문장을 열 번 더 보낸다",
          "채팅을 멈추고, 무엇이 이상한지를 다시 한 줄로 적는다",
          "프로젝트를 바로 삭제한다",
          "확인 없이 배포한다",
        ],
        answer: 1,
        explanation:
          "세 번째 같은 말은 보통 더 망가뜨립니다. 멈추고 문제·기대를 다시 적는 게 디버깅입니다.",
      },
      {
        question: "만든 뒤 '확인했다'고 말할 수 있는 경우는?",
        choices: [
          "AI가 끝났다고 해서",
          "빈 화면, 정상 추가, 이상한 입력을 직접 눌러봐서",
          "미리보기 썸네일만 봐서",
          "배포 버튼을 눌러서",
        ],
        answer: 1,
        explanation:
          "처음 쓰는 사람 기준으로 빈 상태·정상·실패를 눌러봐야 확인입니다. 글만 읽으면 검증이 아닙니다.",
      },
      {
        question: "초보 첫 앱에서 저장(로그인·서버)을 넣는 것은?",
        choices: [
          "필수다. 없으면 앱이 아니다",
          "나중 일이다. 이번엔 새로고침하면 사라져도 된다",
          "무조건 결제와 같이 넣는다",
          "비밀 키를 화면에 적으면 해결된다",
        ],
        answer: 1,
        explanation:
          "저장이 붙는 순간 범위가 커집니다. 첫 작품은 한 행동이 보이는지로 끝냅니다.",
      },
    ],
  },

  "안전 습관": {
    summary: `
      <div class="study-hero">🎯 이 단원에서 얻는 것</div>
      <p class="study-lead">초보도 사고는 막아야 합니다. 거창한 이론보다 습관 네 개면 됩니다.</p>

      <ul class="study-list">
        <li><strong>확인</strong> — 배포 전에 직접 눌러보기</li>
        <li><strong>저장</strong> — 잘 될 때, 큰 변경 전에 복사·커밋·내보내기 (체크포인트)</li>
        <li><strong>비밀</strong> — API 키를 채팅·화면에 올리지 않기</li>
        <li><strong>범위</strong> — 큰 변경 전에 "다른 건 건드리지 마"</li>
      </ul>

      <div class="study-example">
        <strong>📌 최소 세이브</strong>
        <p>앱 공장: 잘 된 버전을 복제/내보내기<br>
        편집기·에이전트: 잘 되면 커밋하거나 폴더 복사</p>
      </div>

      <div class="study-mistake">
        <strong>⚠️ 절대 금지</strong>
        <p>확인 없이 배포, 키를 프롬프트에 붙여 공개, 한 번에 프로젝트 전체 삭제 요청.</p>
      </div>

      <div class="study-takeaway">
        <strong>🧠 한 줄 암기</strong>
        <p>확인하기, 잘된 것 남기기, 비밀 올리지 않기.</p>
      </div>
    `,
    questions: [
      {
        question: "Git을 초보 말로 하면?",
        choices: [
          "그림 필터",
          "잘 된 지점을 저장했다가 되돌리는 세이브",
          "광고 차단",
          "글꼴 모음",
        ],
        answer: 1,
        explanation:
          "AI가 크게 망가뜨려도, 세이브가 있으면 돌아갈 수 있습니다.",
      },
      {
        question: "배포 전에 반드시 할 일은?",
        choices: [
          "검증 없이 올리기",
          "직접 눌러보고 이상 없는지 확인",
          "규칙 파일 삭제",
          "키를 화면에 크게 적기",
        ],
        answer: 1,
        explanation: "배포는 확인 다음입니다.",
      },
      {
        question: "API 키를 다루는 바른 방법은?",
        choices: [
          "채팅에 붙여 자랑한다",
          "공개 화면에 적는다",
          "비밀로 두고 공개 코드에 넣지 않는다",
          "프롬프트마다 붙여넣는다",
        ],
        answer: 2,
        explanation:
          "키는 비밀번호와 같습니다. 공개되면 비용·사고가 납니다.",
      },
      {
        question: "큰 수정을 시키기 전에 하면 좋은 말은?",
        choices: [
          "상관없으니 파일 다 지워도 돼",
          "다른 기능은 건드리지 말고 이 버튼만 바꿔",
          "백업은 필요 없어",
          "설명하지 말고 전부 리셋해",
        ],
        answer: 1,
        explanation:
          "범위를 좁히면 사고가 줄어듭니다. 잘 된 화면을 지키기 쉽습니다.",
      },
      {
        question: "앱 공장에서 잘 된 화면을 지키는 초보 방법은?",
        choices: [
          "아무 것도 안 한다",
          "복제하거나 내보내 둔다",
          "새로고침만 반복한다",
          "계정을 바로 삭제한다",
        ],
        answer: 1,
        explanation:
          "다음 지시가 망가뜨릴 수 있습니다. 잘 된 버전을 따로 남기세요.",
      },
      {
        question: "큰 기능을 시키기 직전에 하면 좋은 일은?",
        choices: [
          "세이브 없이 바로 시킨다",
          "잘 된 버전을 복제·커밋해 두고 시작한다",
          "비밀 키를 화면에 적어 둔다",
          "확인은 배포 후로 미룬다",
        ],
        answer: 1,
        explanation:
          "체크포인트는 잘 될 때와 크게 바꾸기 직전에 남깁니다. 공식 코스가 체크포인트를 기본 기술로 가르칩니다.",
      },
    ],
  },
};
