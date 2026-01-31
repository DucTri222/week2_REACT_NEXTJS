    let dolsScore = [96, 108, 89]
    let koasScore = [96, 108, 89]
    let sumDol = 0, sumKoa = 0;
    console.log("Task 1")
    let avg = (score) => {
        sumDol = score[0] + score[1] + score[2]
        return sumDol/score.length
    }
    console.log(avg(dolsScore))
    console.log(avg(koasScore))
    let checkWinner = (s1, s2) => {
        if(s1 > s2){
            return "Dols win"
        }else if(s1 == s2) return "Draw"
        else return "Koas win"
    }

    console.log(checkWinner(avg(dolsScore), avg(koasScore)))