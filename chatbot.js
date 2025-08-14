const functions = require("firebase-functions/v1");
const admin = require("firebase-admin");
const axios = require("axios");
const {WebhookClient, Payload} = require("dialogflow-fulfillment");
const db = admin.firestore();

const sendMessage = require("./sendMessage.js");

exports.chatbot = functions
    .region("asia-east1")
    .https.onRequest(async (req, res) => {
      const agent = new WebhookClient({request: req, response: res});

      const lineUid =
          req.body.originalDetectIntentRequest.payload.data.source.userId;

      async function question1(agent) {

        await agent.add("收到您的需求，請稍候...");
      }

      async function question2(agent) {
        
        const datas = [
          {
            title: "認知功能分析",
            process: "進展 早期阿茲海默症(AD)",
            mmse: "MMSE 26 (語言 7/6)",
            cdr: "CDR 0.5 (輕度功能障礙)",
            npi: "NPI 8 (輕度)",
            image: "https://firebasestorage.googleapis.com/v0/b/line-chatbot-d4cc3.firebasestorage.app/o/%E8%B6%A8%E5%8B%A2%E5%9C%96.png?alt=media&token=b5122f1f-1364-4814-a6b4-63f03c18304e",
          },
          {
            title: "語言分析",
            process: "語速 3.5詞/sec (-12.5%)",
            mmse: "停頓頻率 10次/min (+25%)",
            cdr: "詞彙多樣性 TTR 0.35 (-22%)",
            npi: "語法複雜度 5詞/句 (-37.5%)",
            image: "https://firebasestorage.googleapis.com/v0/b/line-chatbot-d4cc3.firebasestorage.app/o/%E8%B6%A8%E5%8B%A2%E5%9C%96.png?alt=media&token=b5122f1f-1364-4814-a6b4-63f03c18304e",
          },
        ];

        const payloadBody = await sendMessage.getCards(datas);

        await agent.add(
          new Payload("LINE", payloadBody, {sendAsMessage: true})
        );//sendAsMessage 是Boolean
      }

      let intentMap = new Map();

      intentMap.set("Question 1", question1);
      intentMap.set("Question 2", question2);
      agent.handleRequest(intentMap);
    });
