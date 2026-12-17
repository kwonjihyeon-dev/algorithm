function solution(id_list, report, k) {
    // 동일한 유저에 대한 신고는 1회로 처리 = 중복 세지 않음
    // k번 이상 신고된 유저는 신고자에게 메일 발송
    // 처리 결과 메일을 받은 횟수를 배열로 리턴
    
    // id_list = 1,000
    // report = 200,000
    
    const users = new Map()
    // 신고받은 유저: 신고한 유저 목록
    // 위 Map에서 목록 길이가 k 이상인 거 뽑아.
    // 메일을 받은 유저: count 혹은 count만 Set으로 ?
    
    const receiveUsers = new Map();
    
    id_list.forEach((user) => receiveUsers.set(user, 0))

    for (const str of report) {
        const [user, reportedUser] = str.split(' ')
        // console.log(user, reportedUser)
        const reportedList = users.get(reportedUser) || new Set();
        reportedList.add(user)
        users.set(reportedUser, reportedList)
    }
    
    let lists = [];
    users.values().forEach((item) => {
        if (item.size >= k) {
            lists = lists.concat(Array.from(item))
        }
    })
    
    lists.forEach((user) => {
        let count = receiveUsers.get(user);
        count += 1
        receiveUsers.set(user, count)
    })
    
    // console.log(lists, )
  
    return Array.from(receiveUsers).map(([user, count]) => count)
  
}