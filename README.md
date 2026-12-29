# 팀 협업 보드

- 보드: https://claude.ai/artifact/NJprBwrNNdzG5tYKRSZQFc (공유받은 사람만 열 수 있음)
- 상태 메시지 규칙: [CLAUDE.md](CLAUDE.md)
- 로컬 확인: `node dev/server.js` 후 http://localhost:5178

## 예약 에이전트 관리

`teamBoard 매시 갱신` (클라우드): 평일 8시~20시 매시 정각 무렵에 Frontend·Backend·Docs 이슈와 상태 댓글을 읽어 보드에 반영합니다. PC를 꺼도 돌아갑니다.

- 바로가기: https://claude.ai/code/routines/trig_016EiqqtmdsdRoN8NBUC7o4K
- 보드에서 직접 고친 값은, GitHub의 같은 값이 바뀌기 전까지 그대로 둡니다.

확인·수정하거나 끄는 방법:

- **웹:** https://claude.ai/code/routines 에 목록이 있습니다. 실행 기록을 보고, 지시문이나 간격을 고치고, 일시정지하거나 삭제할 수 있습니다.
- **Claude Code:** `/schedule` 을 입력한 뒤 "목록 보여줘", "꺼줘"처럼 말합니다. 삭제는 웹에서만 됩니다.
- **PC의 예약 작업으로 만든 경우:** 데스크톱 앱의 예약 작업 화면에서 관리합니다.

급하게 멈출 때는 삭제 말고 일시정지를 씁니다. 지시문이 남아 있어 다시 켤 수 있습니다.

클라우드 예약은 가장 짧은 간격이 1시간입니다.
