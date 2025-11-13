require("dotenv").config();
const {Client,GatewayIntentBits} = require("discord.js");
const {response} = require("./ai.service");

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

client.on("messageCreate",async(message)=>{
    if(message.author.bot) return;
    console.log(message.content);
    
    try{
   const resai=await response(message.content)
    await message.channel.send(resai);
    }catch(error){
        console.error("Error processing message:",error);
        await message.channel.send("Sorry, I encountered an error while processing your request.");
    }
 

});
 
client.login(process.env.DISCORD_BOT_TOKEN);


