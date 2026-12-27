## WordVault

A Next.js application for translation and language learning.

## Implemented Features

- Responsive interface
- Functional integration with a translation API (Azure Translator)
- Interactive text input, target-language selection, and action controls

## Engineering Decisions

### Translation API

After building the basic interface, I moved on to the API integration; to handle this, I created a `route.ts` file to manage interactions with the external API.

In this file, I imported the necessary environment variables, retrieved the data from the frontend, and defined the API URL:

```ts
    export async function POST(req: Request) {

        const { text, targetLg } = await req.json();
        // API url
        const url = `https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&to=${targetLg}`;
        // environment variables
        const apiKey = process.env.API_KEY;
        const apiLocation = process.env.API_LOCATION;
    // ...
```

Next, I constructed the request using `fetch` with the `POST` method, including the headers specified in the API documentation, as well as the required data in the request body.

Finally, I parsed the response into JSON, extracted only the translated text, and returned it as a JSON response using `NextResponse`.

In the `Main.tsx` file, I consulted the documentation to understand the required data format for the API; I then organized the user-submitted data into an object and passed that object as an argument to the `fetch` call.

```ts
    // gathers all the data into an object
    const data = {
        text: text,
        targetLg: targetLanguage
    };

    const res = await fetch("/api/translate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });
```

## Known Limitations & Next Steps

- Return a proper NextResponse error status inside the catch block of route.ts instead of only logging.
- Loading/error states in the UI.
- Add persistence (saved vocabulary/history).