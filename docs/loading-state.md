## Loading state

For the "loading" state of the "Translate" button in the UI, I implemented a state to manage when the button's style should be updated.

To achieve this, I needed to perform a minor refactoring within the `handleClickTranslate` function. Previously, the code simply contained a `fetch` call in the middle of the function:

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

However, I decided to use a `try / catch / finally` structure to gain better control over when and where the "loading" state should be updated, ensuring the button remains disabled while the request is in progress and becomes enabled again once a response is received:

```ts
    const [loading, setLoading] = useState<boolean>(false);

    async function handleClickTranslate() {
        
        // trim() method to erase any blank spaces in the string
        const text = sourceText.trim();

        // verifies if the string is empty
        if(!text) {
            return console.log("Empty String");
        };

        setLoading(true);

        try {

            // ... build `data` and call POST /api/translate
            const results = await res.json();
            setTranslatedText(results.translation);

        } catch(e) {
            console.log(e);
        } finally {
            setLoading(false);
        };
    
    };
```