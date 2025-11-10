const {Client,GatewayIntentBits} = require("discord.js");

const client = new Client ({
    intents:[
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once("ready",()=>{
    console.log("bot is on");
})