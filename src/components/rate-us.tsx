import { Rating } from "./rating.tsx";
import { useAppState } from "../models.ts";

const RateUs = () => {
  const state = useAppState()

  const handleSubmit = () => state.page.value = "ThankYou"

  return (
    <article class="rate-us">
      <picture>
        <img src="/images/icon-star.svg" alt="please rate how we did"/>
      </picture>
      <h1>How did we do?</h1>
      <p>
        Please let us know how we did with your support request. All feedback is appreciated
        to help us improve our offering!
      </p>
      <div role="group" class="ratings">
        <Rating value={1}/>
        <Rating value={2}/>
        <Rating value={3}/>
        <Rating value={4}/>
        <Rating value={5}/>
      </div>
      <button type="submit" disabled={state.rating.value === 0} onClick={handleSubmit}>Submit
      </button>
    </article>
  )
}

export { RateUs }
