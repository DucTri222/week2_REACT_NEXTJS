    let dolsScore = [96, 108, 89]
    let koasScore = [96, 108, 89]
    let sumDol = 0, sumKoa = 0;

    console.log("Task 1")
    for (let index = 0; index < dolsScore.length; index++) {
        sumDol = sumDol + dolsScore[index];
    }
    const avgDol = sumDol / dolsScore.length;
    console.log(avgDol);

    for (let index = 0; index < koasScore.length; index++) {
        sumKoa = sumKoa + koasScore[index];
    }
    const avgKoa = sumKoa / koasScore.length;
    console.log(avgDol);

    console.log("Task 2")
    let conclusion = ""
    if(avgDol > avgKoa){
        conclusion = "Dols win"
    }else if(avgDol == avgKoa) conclusion = "Draw"
        else conclusion = "Koas win"
    
    console.log(conclusion)

    console.log("Task 3 & 4")
    if(avgDol > avgKoa & avgDol >= 100) conclusion = "Dols win"
    else if(avgKoa > avgDol & avgKoa >= 100) conclusion = "Koas win"
    else if(avgDol == avgKoa & avgDol > 100 & avgKoa > 100) conclusion = "Draw"
    else conclusion = "No one win"
    console.log(conclusion)