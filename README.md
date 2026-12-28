## WordVault

A Next.js application for translation and language learning.

## Implemented Features

- Responsive interface
- Functional integration with a translation API (Azure Translator)
- Interactive text input, target-language selection, and action controls

## Engineering Decisions

### [Translation API](docs/translation-api.md)

### [Loading state](docs/loading-state.md)

## Known Limitations & Next Steps

- [x] Return a proper NextResponse error status inside the catch block of route.ts instead of only logging.
- [x] Loading state in the Translate button.
- [ ] Error message element in the UI (and validation for missing `target language` selector). 
- [ ] Add persistence (saved vocabulary/history).