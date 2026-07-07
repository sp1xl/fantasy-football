// PROJECT 1 SCRIPT - SAMPLE DATA VERSION
// This version does not need an API or internet connection.

let players = [
    {
        name: "Mohamed Salah",
        team: "Liverpool",
        position: "MID",
        cost: 13.5,
        goals: 18,
        assists: 10,
        points: 220
    },
    {
        name: "Bukayo Saka",
        team: "Arsenal",
        position: "MID",
        cost: 10.0,
        goals: 14,
        assists: 11,
        points: 198
    },
    {
        name: "Erling Haaland",
        team: "Manchester City",
        position: "FWD",
        cost: 14.0,
        goals: 22,
        assists: 6,
        points: 235
    },
    {
        name: "Cole Palmer",
        team: "Chelsea",
        position: "MID",
        cost: 10.5,
        goals: 15,
        assists: 12,
        points: 210
    },
    {
        name: "Ollie Watkins",
        team: "Aston Villa",
        position: "FWD",
        cost: 9.0,
        goals: 19,
        assists: 13,
        points: 215
    },
    {
        name: "Trent Alexander-Arnold",
        team: "Liverpool",
        position: "DEF",
        cost: 7.0,
        goals: 3,
        assists: 8,
        points: 165
    },
    {
        name: "Gabriel",
        team: "Arsenal",
        position: "DEF",
        cost: 6.0,
        goals: 4,
        assists: 1,
        points: 145
    },
    {
        name: "Alisson",
        team: "Liverpool",
        position: "GK",
        cost: 5.5,
        goals: 0,
        assists: 0,
        points: 150
    },
    {
        name: "Phil Foden",
        team: "Manchester City",
        position: "MID",
        cost: 9.5,
        goals: 16,
        assists: 9,
        points: 205
    },
    {
        name: "Son Heung-min",
        team: "Tottenham Hotspur",
        position: "FWD",
        cost: 10.0,
        goals: 17,
        assists: 10,
        points: 200
    }
];

// Add a value score to each player.
// Value score = points divided by cost.
players.forEach(player => {
    player.valueScore = Number((player.points / player.cost).toFixed(2));
});

function displayPlayers(playerList) {
    const tableBody = document.getElementById("playerTableBody");
    tableBody.innerHTML = "";

    playerList.forEach(player => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${player.name}</td>
            <td>${player.team}</td>
            <td>${player.position}</td>
            <td>£${player.cost}m</td>
            <td>${player.goals}</td>
            <td>${player.assists}</td>
            <td>${player.points}</td>
            <td>${player.valueScore}</td>
        `;

        tableBody.appendChild(row);
    });
}

function updateSummaryCards() {
    document.getElementById("totalPlayers").textContent = players.length;

    const topScorer = [...players].sort((a, b) => b.points - a.points)[0];
    document.getElementById("topScorer").textContent = topScorer.name;

    const bestValue = [...players].sort((a, b) => b.valueScore - a.valueScore)[0];
    document.getElementById("bestValue").textContent = bestValue.name;
}

function applySearchAndFilter() {
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const selectedPosition = document.getElementById("positionFilter").value;

    let filteredPlayers = players.filter(player => {
        const nameMatches = player.name.toLowerCase().includes(searchText);
        const positionMatches = selectedPosition === "ALL" || player.position === selectedPosition;
        return nameMatches && positionMatches;
    });

    displayPlayers(filteredPlayers);
}

function sortPlayers(statName) {
    players.sort((a, b) => b[statName] - a[statName]);
    applySearchAndFilter();
}

function populateComparisonDropdowns() {
    const playerOneSelect = document.getElementById("playerOneSelect");
    const playerTwoSelect = document.getElementById("playerTwoSelect");

    playerOneSelect.innerHTML = "";
    playerTwoSelect.innerHTML = "";

    players.forEach(player => {
        const optionOne = document.createElement("option");
        optionOne.value = player.name;
        optionOne.textContent = player.name;
        playerOneSelect.appendChild(optionOne);

        const optionTwo = document.createElement("option");
        optionTwo.value = player.name;
        optionTwo.textContent = player.name;
        playerTwoSelect.appendChild(optionTwo);
    });

    if (players.length > 1) {
        playerTwoSelect.selectedIndex = 1;
    }
}

function comparePlayers() {
    const playerOneName = document.getElementById("playerOneSelect").value;
    const playerTwoName = document.getElementById("playerTwoSelect").value;

    const playerOne = players.find(player => player.name === playerOneName);
    const playerTwo = players.find(player => player.name === playerTwoName);

    const output = document.getElementById("comparisonOutput");

    output.innerHTML = `
        <div class="comparison-card">
            <h3>${playerOne.name} vs ${playerTwo.name}</h3>
            <table>
                <tr><th>Stat</th><th>${playerOne.name}</th><th>${playerTwo.name}</th></tr>
                <tr><td>Team</td><td>${playerOne.team}</td><td>${playerTwo.team}</td></tr>
                <tr><td>Position</td><td>${playerOne.position}</td><td>${playerTwo.position}</td></tr>
                <tr><td>Cost</td><td>£${playerOne.cost}m</td><td>£${playerTwo.cost}m</td></tr>
                <tr><td>Goals</td><td>${playerOne.goals}</td><td>${playerTwo.goals}</td></tr>
                <tr><td>Assists</td><td>${playerOne.assists}</td><td>${playerTwo.assists}</td></tr>
                <tr><td>Points</td><td>${playerOne.points}</td><td>${playerTwo.points}</td></tr>
                <tr><td>Value Score</td><td>${playerOne.valueScore}</td><td>${playerTwo.valueScore}</td></tr>
            </table>
        </div>
    `;
}

document.getElementById("searchInput").addEventListener("input", applySearchAndFilter);
document.getElementById("positionFilter").addEventListener("change", applySearchAndFilter);

displayPlayers(players);
updateSummaryCards();
populateComparisonDropdowns();

