import pokeballUrl from '../../assets/pokeball_btn.jpg';
import './poke-btn.css';

export type PokeBtnPropType = {
  onRestart: () => void;
};

const PokeBtn = ({ onRestart }: PokeBtnPropType) => {
  // A real <button>: focusable, keyboard accessible, and announced as "Play again"
  return (
    <button
      type='button'
      className='poke__btn'
      onClick={onRestart}
      aria-label='Play again'
    >
      <img className='pokeball__btn' src={pokeballUrl} alt='' />
    </button>
  );
};

export default PokeBtn;
