export async function sendFeedbackEmail(
    subject,
    message
) {

    return emailjs.send(

        "service_9kyynxh",

        "template_qmzvs8f",

        {

            subject,

            message,

            date:
                new Date()
                    .toLocaleString()

        },

        "0nwjO4vkTRkyzezaR"

    );

}