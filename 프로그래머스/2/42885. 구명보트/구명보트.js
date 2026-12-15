function solution(people, limit) {
    // 입력 크기, 한 단계의 질문, 구조, 예시 [70, 50, 80, 50]·제한 100을 손으로 진행한 결과입니다.
    // 입력 크기는 50,000 제곱은 안됨 시간 초과
    // 무게 제한에 맞춰 구명 보드 최대한 적게 사용해서 사람 구출.
    // 한번에 최대 2명.
    // 적은 몸무게 순으로 정렬해서 다음값과 더해보고 100보다 크면 구명보드는 1개. (아님)
    // 적은 몸무게 순으로 정렬하고 가장 무거운 - 가장 가벼운 사람 끼리 묶기. = 투포인터
    
    people.sort((a, b) => a - b)
    
    let light = 0;
    let heavy = people.length - 1;
    let count = 0; // 보트 수
    
    while (heavy - light >= 1) {
        count += 1;
        if (people[light] + people[heavy] > limit) {
            heavy -= 1;
        } else {
            light += 1
            heavy -= 1
            
        }
    }
    
      return heavy === light ? count + 1 : count

}