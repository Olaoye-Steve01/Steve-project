// Initialize scores for TeamA and TeamB
let teamAScore =0
let teamBScore = 0

//Get refrences to the HTML that displays the scores
let teamAScoreValue = document.getElementById("teamAScore")
let teamBScoreValue = document.getElementById("teamBScore")

//Function to increament the score for a given team
let increamentScore = (team)=> {
    if (team ==="teamA") {
        teamAScore++
        teamAScoreValue.textContent=teamAScore
    } else if (team ==="teamB") {
        teamBScore++
        teamBScoreValue.textContent=teamBScore
    }
}
// Function to decreament the score for a given team
let decreamentScore = (team)=> {
    if (team ==="teamA"&& teamAScore>0) {
        teamAScore--
        teamAScoreValue.textContent=teamAScore
    } else if (team ==="teamB"&& teamBScore>0) {
        teamBScore--
        teamBScoreValue.textContent=teamBScore
    }
}

// Function to reset both teams to 0
let resetScores = () => {
    teamAScore =0
    teamBScore=0
    teamAScoreValue.textContent=teamAScore
    teamBScoreValue.textContent=teamBScore
}
