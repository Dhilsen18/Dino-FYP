# DinoFYI Glossary (pc120262u202319440)

Angular + TypeScript web application that consumes the DinoFYI Glossary API and renders glossary terms as Material Design cards with EN/ES i18n.

## Features

- **Toolbar**: DinoFYI logo + title, language toggle (EN | ES)
- **Glossary view**: cards (2 per row on desktop) showing term, definition and extra fields from the API
- **Card actions**:
  - **Explore More**: opens the term page on DinoFYI in a new tab
  - **Share Glossary Term**: uses Web Share API or clipboard fallback
- **Footer**: copyright line + developer attribution
- **Architecture**: domain-driven, layered & component-based (domain/application/infrastructure/presentation)
- **State management**: Angular Signals
- **i18n**: `@ngx-translate/core` + `@ngx-translate/http-loader` (English by default)

## API

- Endpoint: `https://dinofyi.com/api/v1/glossary/`
- Website term URL: `https://dinofyi.com/glossary/<glossary-term>/`

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Author

- **Code**: U202319440
- **Name**: Dhilsen Mallqui Vilca

## Notes

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.8.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
