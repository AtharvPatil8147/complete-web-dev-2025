document.addEventListener('DOMContentLoaded', function() {
    const searchButton = document.getElementById('search-button');
    const usernameInput = document.getElementById('user-input');
    const statsContainer = document.querySelector('.stats-container');
    const easyProgressCircle = document.querySelector('.easy-progress');
    const mediumProgressCircle = document.querySelector('.medium-progress');
    const hardProgressCircle = document.querySelector('.hard-progress');
    const easyLabel = document.getElementById('easy-label');
    const mediumLabel = document.getElementById('medium-label');
    const hardLabel = document.getElementById('hard-label');
    const cardStatsContainer = document.querySelector('.stats-cards');
    const cardStatsRealContainer = document.querySelector('.stats-container');

    //return true or false based on a regex
    function validateUsername(username) {
        if(username.trim() === "") {
            alert('Username cannot be empty!');
            return false;
        }

        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        const isMatching = regex.test(username);
        if(!isMatching) {
            alert('Invalid username! It should be 1-15 characters long and can contain letters, numbers, underscores, or hyphens.');
        }
        return isMatching;
    }

    async function fetchUserDetails(username) {
        const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
        

        try{
            searchButton.textContent = "Searching...";
            searchButton.disabled=true;
            console.log("Entered username: ", username);

            // statsContainer.style.setProperty("display", "none");

            //const response = await fetch(url);
            // const proxyUrl = 'https://cors-anywhere.herokuapp.com/' 
            // const targetUrl = 'https://leetcode.com/graphql/';
            
            // const myHeaders = new Headers();
            // myHeaders.append("content-type", "application/json");

            // const graphql = JSON.stringify({
            //     query: "\n    query userSessionProgress($username: String!) {\n  allQuestionsCount {\n    difficulty\n    count\n  }\n  matchedUser(username: $username) {\n    submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n      totalSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n    }\n  }\n}\n    ",
            //     variables: { "username": `${username}` }
            // })
            // const requestOptions = {
            //     method: "POST",
            //     headers: myHeaders,
            //     body: graphql,
            // };

            // const response = await fetch(proxyUrl+targetUrl, requestOptions);
            const response = await fetch(url);
            // console.log("Response: ", response);

            if(!response.ok) {
                console.log("Error response: ", response);
                throw new Error("There was an error fetching the user details.");
                
            }
            const parsedData = await response.json();
            console.log("Logging data: ", parsedData);

            cardStatsRealContainer.style.setProperty("display", "block");

            displayUserData(parsedData);
        }
        catch(error) {
            cardStatsRealContainer.style.setProperty("display", "block");
            statsContainer.innerHTML = `<p>No data found <br> ${error.message}</p>`;
        }
        finally {
            searchButton.textContent = "Search";
            searchButton.disabled = false;
        }
    }

    function updateProgress(solved,total,label,circle){
        const progressDegree = (solved/total)*100;
        circle.style.setProperty("--progress-degree", `${progressDegree}%`);
        label.textContent = `${solved}/${total}`;
    }

    function displayUserData(parsedData) {
        const totalQues = parsedData.totalQuestions;
        const totalEasyQues = parsedData.totalEasy;
        const totalMediumQues = parsedData.totalMedium;
        const totalHardQues = parsedData.totalHard;

        const solvedTotalQues = parsedData.totalSolved;
        const solvedTotalEasyQues = parsedData.easySolved;
        const solvedTotalMediumQues = parsedData.mediumSolved;
        const solvedTotalHardQues = parsedData.hardSolved;

        updateProgress(solvedTotalEasyQues, totalEasyQues, easyLabel, easyProgressCircle);
        updateProgress(solvedTotalMediumQues, totalMediumQues, mediumLabel, mediumProgressCircle);
        updateProgress(solvedTotalHardQues, totalHardQues, hardLabel, hardProgressCircle);

        // const cardsData = [
        //     {label: "Overall Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[0].submissions },
        //     {label: "Overall Easy Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[1].submissions },
        //     {label: "Overall Medium Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[2].submissions },
        //     {label: "Overall Hard Submissions", value: parsedData.data.matchedUser.submitStats.totalSubmissionNum[3].submissions },
        // ];

        const cardsData = [
            {label: "Acceptance Rate", value: parsedData.acceptanceRate + "%" },
            {label: "Ranking", value: parsedData.ranking },
            {label: "Contribution Points", value: parsedData.contributionPoints},
            {label: "Reputation", value: parsedData.reputation}
        ];

        console.log("Card Data: ", cardsData);

        cardStatsContainer.innerHTML = cardsData.map(
            data => {
                return `
                    <div class="card">
                        <h4>${data.label}</h4>
                        <p>${data.value}</p>
                    </div>
                `
            }
        ).join('');
    }

    searchButton.addEventListener('click',function() {
        const username = usernameInput.value;

        if(validateUsername(username)) {
            fetchUserDetails(username);
        }
    })
});