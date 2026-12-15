function solution(id_list, report, k) {
    // 입력 크기, 한 단계에서 찾아봐야 하는 것(질문), 그 질문에 답하는 구조
    // 입력크기 = 1000
    
    // 유저가 신고한 사람 === 신고를 받은 사람. k를 넘는지 ? 넘으면 메일 전송 - 신고한 사람한테
    // 신고를 당한 Map. = 신고 받은 사람: [신고한 사람 목록] Map;
    // 신고 당한 Map 에서 k 이상인 거 뽑고. 뽑힌 애들 대상 신고 카운트 Map에 카운트 ++ 배열반환.
    
    const answer = [];
    const reported = new Map() // {신고 받은 Id: [신고한 id]}
    const reports = new Map() // {유저 Id: index}
    
    id_list.forEach((user, index) => {
        reports.set(user, index);
        answer[index] = 0
    })
    
    // 같은 사람이 여러번 - 1회로 친다.
    report.forEach((item) => {
        const [user, reportedUser] = item.split(' ');
        const list = reported.get(reportedUser) || new Set();
        list.add(user);
        reported.set(reportedUser, list);
    })
    
    Array.from(reported).forEach((item) => {
        const [reported, list] = item;
        if (list.size >= k) {
            list.forEach((user) => {
                const index = reports.get(user);
                answer[index]++;
            })     
        }    
    })
    
    return answer
    
}