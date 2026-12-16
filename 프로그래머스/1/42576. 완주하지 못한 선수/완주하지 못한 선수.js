function solution(participant, completion) {
    // 접근 주석에 입력 크기와 값의 범위, 한 단계에서 찾아봐야 하는 것, 구조
    
    
    // 첫 5분 - 완주하지못한 선수 이름 return
    // 동명이인 있을 수 있음
    
    // 참가자 Map에 참여자 수로 넣고(동명이인) completion 돌려서 삭제 or count -1 -> 남은 사람 return
    // 43분 시작
    const runners = new Map();
    
    participant.map((runner) => {
        let count = runners.get(runner) || 0;
        count += 1
        runners.set(runner, count)
    })
    
    completion.forEach((runner) => {
        let count = runners.get(runner);
        count -= 1;
        if (count < 1) {
            runners.delete(runner)
        } else {
            runners.set(runner, count)
        }
    })   
    
    const [runner, count] = Array.from(runners)[0]
    
    return runner
}