# An assistive interactive rating component project

This is my solution to
the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI).
Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
    - [Screenshot](#screenshot)
    - [Links](#links)
- [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
    - [AI Collaboration](#ai-collaboration)
- [Author](#author)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### Screenshot

#### Mobile viww

![](./screenshot-mobile.png)

#### Desktop view

![](./screenshot-desktop.png)

### Links

- Solution URL: https://github.com/FJSolutions/fm-interactive-rating-component/
- Live Site URL: https://fbj-interactive-rating-component.netlify.app/

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Aria attributes
- Mobile-first workflow
- [Preact](https://preactjs.com/) - JS library
- [LightningCSS](https://lightningcss.dev/) - For styles
- [Vite](https://vitest.dev/)

### What I learned

The biggest lesson of this project was also the easiest: adding Aria attributes and keyboard support
with events for a a custom interactive component.
The documentation had been excellent and it was a delightful experience. Building with `preact` made
the whole experience modular and the components decoupled from one another.

I should have started with investigating CSS modules in `preact` so that I could use them with a
common stylesheet to override specific component styles;
but, unfortunately, I only realised how this worked too far down the line to retrofit it.

#### CSS

This snippet illustrates a `css` function for 'dimming' a colour dynamically for `button`s in a
disabled state.

```css
button:disabled {
  color: hsla(from var(--grey-900) h s l / 0.5);
}
```

#### TypeScript

This is the code for creating a context provider for app-wide state. I also exported a custom `hook` typed to the `AppState` context in this code, 
which I used in all the components, rather than passing this state down through props.

```tsx
function createAppState() {
  const rating = signal(0);
  const page = signal<"RateUs" | "ThankYou">("RateUs");

  return {rating, page};
}

const state = createAppState()
export const AppState = createContext(state);

export function App() {
  const Component = state.page.value === "RateUs" ? RateUs : ThankYou

  return (
    <AppState.Provider value={state}>
      <Component/>
    </AppState.Provider>
  )
}
```

### Continued development

Record the rating with the user's details in a database and send a 'Thank you' email.

### AI Collaboration

I used external AI for learning and validation of my idea.

## Author

- Frontend Mentor - [Francis Judge](https://www.frontendmentor.io/profile/FJSolutions)
