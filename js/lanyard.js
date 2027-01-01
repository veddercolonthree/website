const discordID = '1273162750377332739';

async function getDiscordStatus() {
    const response = await fetch(`https://lanyard.rest/v1/users/${discordID}`);
    const { data } = await response.json();

    console.log(data.discord_status);
    document.getElementById("name").textContent = data.discord_user.display_name;
    document.getElementById("username").textContent = "@" + data.discord_user.username;
    document.getElementById("discordPFP").src = `https://api.lanyard.rest/${discordID}.png`;
}
getDiscordStatus();