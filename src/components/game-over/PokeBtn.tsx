import './poke-btn.css';

export type PokeBtnPropType = {
  onRestart: () => void;
};
const PokeBtn = ({ onRestart }: PokeBtnPropType) => {
  return (
    <>
      <div className='poke__btn'>
        <img
          className='pokeball__btn'
          src='/pokeball_btn.jpg'
          alt='pokeball_btn'
          onClick={onRestart}
        />
      </div>
    </>
  );
};

export default PokeBtn;
