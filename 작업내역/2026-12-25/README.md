# 2026-12-25 작업 내역

## John.k 포트폴리오 리뉴얼과 배포

기존 [d80afe2](https://github.com/jinmo78/my-app-policies/commit/d80afe2)를 기준으로 두 버전을 비교하고 **Claude Code 버전**을 선택했다. GitHub의 `main`에 Claude Code 커밋을 반영한 뒤 [Vercel 운영 배포](https://vercel.com/jinmo-s-project/my-app-policies/DTAwkko7PoWkfsLbpAf6mQvLdGx9) 성공을 확인했다.

- [운영 사이트 한국어](https://my-app-policies-blond.vercel.app/ko) · [영어](https://my-app-policies-blond.vercel.app/en)
- 두 버전 모두 기존 프로젝트 20개와 한국어·영어 경로, 앱 상세, 개인정보처리방침, 이용약관을 유지했다.
- `content/apps.json`, `content/policies/`, `public/app-ads.txt`는 원본과 동일하다.

## 비교 버전과 로컬 실행

| 버전 | GitHub 브랜치 | 비교 시점 커밋 | 작업 폴더 | 로컬 홈 |
| --- | --- | --- | --- | --- |
| Claude Code · 운영 채택 | `redesign/claude` | [a0e30a4](https://github.com/jinmo78/my-app-policies/commit/a0e30a4) | `my-app-policies-claude` | [3212](http://localhost:3212/ko) |
| Codex · 비교용 | `redesign/codex` | [8f4c245](https://github.com/jinmo78/my-app-policies/commit/8f4c245) | `my-app-policies` | [3210](http://localhost:3210/ko) |

같은 폴더에서 브랜치를 전환하면 실행 중인 화면도 바뀌므로 Git worktree로 폴더를 분리했다. 서버를 다시 시작할 때는 각 폴더에서 별도 터미널로 실행한다.

- Claude Code 폴더에서 `npm run dev -- --hostname localhost --port 3212`
- Codex 폴더에서 `npm run dev -- --hostname localhost --port 3210`

## 디자인과 정책 날짜

- **Claude Code**는 앱·웹, 게임, 콘텐츠를 나눠 소개하고 상세 화면과 정책 문서에 실제 서비스 이미지와 문서 목차를 각각 적용했다. 정책 화면에는 Markdown 본문에 명시된 시행일을 표시한다.
- **Codex**는 라임색 입체 선 그래픽, 대표 앱 3개의 비대칭 카드, 5개 분류 필터를 적용했다. 정책 화면에는 본문 시행일과 Git 이력에서 확인한 최종 수정일을 구분해 표시한다. 문서가 저장된 기록과 달라지면 이전 수정일은 숨긴다.
- 두 버전 모두 배포 시 바뀔 수 있는 파일 수정 시각을 날짜로 사용하던 문제를 해결했다. [루미 개인정보처리방침](https://my-app-policies-blond.vercel.app/ko/apps/lumi/privacy)의 본문 시행일은 **2026년 8월 28일**이며, 문서를 마지막으로 수정한 커밋 날짜는 **2026년 8월 31일**이다.

## 검증 결과와 남은 확인 사항

- 두 버전 모두 ESLint와 정적 빌드를 통과했다. Claude Code 버전은 로컬에서 Google 폰트 다운로드가 지연돼 Webpack으로 재시도했고 73개 정적 페이지 생성을 완료했다.
- Codex 버전은 한·영 70개 페이지와 언어 없는 경로 35개의 리다이렉트를 검사했다. Chrome에서 360·390·768·1024·1440px 화면과 모바일 메뉴, 키보드 탐색, 분류 필터, 언어 전환을 확인했다.
- 운영 배포 후 한·영 홈에서 Claude Code 화면을 확인했다. 언어 없는 루미 상세 경로는 한국어 소개로 연결됐고, 한국어 개인정보처리방침, 영어 이용약관, `app-ads.txt`가 정상 응답했다.
- 외부 URL 18개 중 17개가 정상 응답했다. [우리말 달인](https://woorimal.johnk.co.kr/)은 두 차례 연결 시간이 초과되어 원본 주소를 유지했다. 추후 접속 여부를 다시 확인한다.
