function solution(today, terms, privacies) {
    // 개인정보 번호 오름차순으로 배열로 출력
    // 오늘 기준 개월수 더하면 내년으로 넘어가는 거 고려해야함.
    // 오늘 기준 + 몇 개월 = 수집일자를 넘었는 지 확인
    const answer = [];
    
    const calcDates = (dateList) => {
        const [year, month, dates] = dateList.map(Number); // 숫자배열.
        return (year * 12 * 28) + (month * 28) + dates
    }
    
    const periods = new Map()
    for (const term of terms) {
        const [type, months] = term.split(' ');
        periods.set(type, Number(months));
    }
    
    privacies.forEach((privacy, index) => {
        const [dates, type] = privacy.split(' ');
        const parseDate = calcDates(dates.split('.'));
        const period = periods.get(type);
        const parsePeriod = period * 28;
        const parseToday = calcDates(today.split('.'));
        
        if ((parseDate + parsePeriod) <= parseToday) {
            answer.push(index + 1)
        }
    })
    
    return answer

}