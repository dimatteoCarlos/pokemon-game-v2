
import PokeBtn from './PokeBtn';
import './game-over.css';

export type GameOverPropType = {
  onRestart: () => void;
  gameoverMsg:string;
};
const GameOver = ({ onRestart, gameoverMsg }: GameOverPropType) => {
  
  return (
    <>
      <div className='msg__container__gameOver'>
        <p className='gameOver__message'>{gameoverMsg}</p>
      </div>
      <PokeBtn onRestart={onRestart} />
    </>
  );
};

export default GameOver;
