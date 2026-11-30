import { supabase }
from "./supabase.js";

export async function sendContactMessage(
    subject,
    message
) {

    const {
        error
    } =
    await supabase

        .from("contact_messages")

        .insert({

            subject,
            message

        });

    if (error) {

        throw error;

    }

}