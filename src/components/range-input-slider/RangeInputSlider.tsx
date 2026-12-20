/*
RangeInputSlider.tsx
Parent:PokemonGame.tsx
*/
import { useEffect } from 'react';
import { rangeLevelFn } from '../../utilities/utilities';
import './rangeInputSlider.css';

type RangeInpuSliderPropType = {
  setLevel: React.Dispatch<React.SetStateAction<number>>;
  setDebounceInputLevel: React.Dispatch<React.SetStateAction<number>>;
  level: number;
  min: number;
  max: number;
  step: number;
};

//Component------------------
function RangeInputSlider({
  level,
  setLevel,
  setDebounceInputLevel,
  min = 1,
  max = 1000,
  step = 1,
}: RangeInpuSliderPropType): JSX.Element {
  //----------------------------------------
  function handleInputSlider(e: React.ChangeEvent<HTMLInputElement>) {
    setLevel(+e.target.value);
  }
  //Debouncing input level from slider-------
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebounceInputLevel(level);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [level, 200]);
  //----------------------------------------
  return (
    <>
      <div className='range__slider__container'>
        <input
          type='range'
          className='range__slider'
          max={max}
          min={min}
          value={level}
          onChange={(e) => handleInputSlider(e)}
          step={step}
          id='input__range__slider'
        />

        <p className='rangeSlider__value'>
          Level: <span id='input__level'>{rangeLevelFn(level)}</span>
        </p>
      </div>
    </>
  );
}

export default RangeInputSlider;
