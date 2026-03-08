import { computed } from "@preact/signals";
import { useAppState } from "../models.ts";

export interface RatingProps {
  value: number
}

const Rating = (props: RatingProps) => {
  const state = useAppState()

  const selectByKey = (e: KeyboardEvent) => {
    if (e.key === " ") select()
  }

  const select = () => state.rating.value = props.value

  const active = computed(() => state.rating.value === props.value)

  return (
    <div
      onKeyDown={selectByKey}
      className={`rating-button ${active.value ? "active" : ""}`}
      tabIndex={0}
      role="checkbox"
      aria-checked={active}
      onClick={select}
    >
      {props.value}
    </div>
  )
}

export { Rating }
