import { NextResponse } from "next/server";

export async function POST(req: Request) {

    const { text, targetLg } = await req.json();
    // API url
    const url = `https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&to=${targetLg}`;
    // environment variables
    const apiKey = process.env.API_KEY;
    const apiLocation = process.env.API_LOCATION;

    try {
        // making the requisition to the API, passing the url and the requisition object as arguments
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Ocp-Apim-Subscription-Key": `${apiKey}`,
                "Ocp-Apim-Subscription-Region": `${apiLocation}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify([{ text }])
            
        });

        // parsing the response to JSON
        const data = await response.json();

        // picking only the translation string and returning this string
        const translation = data[0].translations[0].text;
        return NextResponse.json({translation});

    } catch(error) {

        console.log("Translation API error: ", error);
        return NextResponse.json(
            {error: "Failed to translate text"},
            {status: 500}
        );
        
    };

};