import { useAppState } from "../models.ts";

const ThankYou = () => {
  const state = useAppState()

  return (
    <article className="thank-you">
      <picture>
        <img src="/images/illustration-thank-you.svg" alt="thank you for your rating"/>
      </picture>
      <p class="selected-rating">You selected {state.rating.value} out of 5</p>
      <h1>Thank you!</h1>
      <p class="thanks">
        We appreciate you taking the time to give a rating. If you ever need more support,
        don’t hesitate to get in touch!</p>
    </article>
  )
}

export { ThankYou }
