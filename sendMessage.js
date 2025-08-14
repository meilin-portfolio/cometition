async function getCards(datas) {
    let items = datas.map((item) => {//let 宣告可以改變裡面的值. const不行
        return {
            type: "bubble",
            hero: {//hero 是圖片區塊
                type: "image",
                url: item.image,
                size: "full",
                aspectRatio: "20:14",
                aspectMode: "cover",
            },
            body: {
                type: "box",
                layout: "vertical",
                spacing: "md",
                contents: [
                    {
                        type: "text",
                        text: item.title,
                        size: "md",
                        wrap: true,
                        align: "center",
                    },
                    {
                        type: "text",
                        text: item.process,
                        size: "md",
                        align: "center",
                    },
                    {
                        type: "text",
                        text: item.mmse,
                        size: "md",
                        align: "center",
                    },
                    {
                        type: "text",
                        text: item.cdr,
                        size: "md",
                        align: "center",
                    },
                    {
                        type: "text",
                        text: item.npi,
                        size: "md",
                        align: "center",
                    },
                ],
            },
            footer: {
                type: "box",
                layout: "horizontal",
                spacing: "md",
                contents: [
                    {
                        type: "button",
                        action: {
                            type: "postback",
                            label: "查看詳情",
                            data: "action=see&itemid=01",
                            text: item.title,
                        },
                        color: "#87CBEEEE",
                        style: "primary",
                    },
                ],
            },
        };
    });

    return {
        type: "flex",
        altText: "追蹤結果如下(請點選查看詳情)",
        contents: {
            type: "carousel",
            contents: items,
        },
    };
}

module.exports = {
    getCards,
};
