import type {RootState} from "../app/Store"
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "../features/counter/counterSlice";



const Counter = ()=> {

    const count = useSelector((state: RootState) => state.counter.value)

    const dispatch = useDispatch()

  return (
    <section className="counter">
      <h2 className="counter__title">Counter</h2>

      <div className="counter__display" aria-live="polite">
        {count}
      </div>

      <div className="counter__controls">
        <button className="btn" onClick={()=> dispatch(decrement())} disabled={!count} type="button" aria-label="Decrement">
          −
        </button>
        <button className="btn" onClick={()=> dispatch(increment())} type="button" aria-label="Increment">
          +
        </button>
        <button className="btn btn--muted" onClick={()=> dispatch(reset())} type="button" aria-label="Reset">
          Reset
        </button>
      </div>
    </section>
  );
}

export default Counter