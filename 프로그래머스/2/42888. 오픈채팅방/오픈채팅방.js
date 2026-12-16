function solution(record) {
    // 접근 주석에 입력 크기와 값의 범위, 한 단계에서 찾아봐야 하는 것, 구조
    // 최종적으로 보개되는 메세지 형태를 배열로 return
    // 아이디 중복 가능
    // 유저 아이디: 닉네임으로 Map 연결시켜. enter일 경우 Map에 넣고
    // 38분 시작

    // 바뀌었나.
    
    const users = new Map();
    const order = new Set();
    record.forEach((user) => {
        const [action, id, name] = user.split(' ');
        if (action !== 'Leave') {
            users.set(id, name);
        }
        
        if (action !== 'Change') {
            order.add({id, name, action});
        }
    })
    
    const result = Array.from(order).map(({id, name, action}) => {
        let word = '';
        switch(action) {
            case 'Enter':
                word = '들어왔습니다.'
                break;
            case 'Leave':
                word = '나갔습니다.'
                break;
        }
        return `${users.get(id)}님이 ${word}`
    })
    
    return result
}