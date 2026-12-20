import { useEffect, useMemo, useRef, useState } from 'react';
import Title from './components/Title';
import RangeInputSlider from './components/range-input-slider/RangeInputSlider';
import GameOver from './components/game-over/GameOver';
import FeedbackMsg from './components/feedback-message/FeedbackMessage.tsx';
import Footer from './components/footer/Footer.tsx';
import { usePokemonRound } from './hooks/usePokemonRound.ts';
import { useDebouncedValue } from './hooks/useDebouncedValue.ts';
import {
  LEVEL_MAX,
  LEVEL_MIN,
  LEVEL_STEP,
  readStoredLevel,
  shuffle,
} from './utilities/utilities.ts';
import type { CardType } from './types.ts';
import './styles/pokemon-game.css';
import './styles/animations.css';

const CARDS = 10;
const title = 'Guess the Pokemon';
const subTitle = 'Drag and Drop the pokemon';
const feedbackMsgOptions = {
  success: 'Great!',
  fail: 'Oops! try again!',
  initial: '',
};
const gameoverMsg = 'You Win!';
// Stable reference for "no cards yet", so memos and effects do not re-run on every render
const NO_CARDS: CardType[] = [];

function PokemonGame() {
  // The slider moves `level`; the round is fetched with its debounced copy
  const [level, setLevel] = useState(readStoredLevel);
  const debouncedLevel = useDebouncedValue(level);
  const round = usePokemonRound(debouncedLevel, CARDS);

  // Minimal state: ids already matched. Everything else is derived from it and the round
  const [solved, setSolved] = useState<Set<number>>(() => new Set());
  // Card picked with a tap/click/keyboard (touch screens cannot use HTML5 drag & drop)
  const [selected, setSelected] = useState<number | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState(feedbackMsgOptions.initial);
  const feedbackTimer = useRef<number>();

  const cards = round.status === 'ready' ? round.cards : NO_CARDS;
  // Names list shuffled once per round, not on every render
  const targets = useMemo(() => shuffle(cards), [cards]);
  const points = solved.size;
  const isGameover = cards.length > 0 && points === cards.length;

  // New round (new level or retry): clear the matches. Functional form avoids a useless render
  useEffect(() => {
    setSolved((s) => (s.size === 0 ? s : new Set()));
    setSelected(null);
  }, [cards]);

  // Remember the level once the round is won
  useEffect(() => {
    if (isGameover) {
      localStorage.setItem('lastLevelPlayed', String(debouncedLevel));
    }
  }, [isGameover, debouncedLevel]);

  // Do not leave the feedback timer running after unmount
  useEffect(() => () => window.clearTimeout(feedbackTimer.current), []);

  function showFeedback(msg: string) {
    // Restart the countdown instead of letting old timers overlap
    window.clearTimeout(feedbackTimer.current);
    setFeedbackMsg(msg);
    feedbackTimer.current = window.setTimeout(
      () => setFeedbackMsg(feedbackMsgOptions.initial),
      2000
    );
  }

  // Single place with the game rule: used by drag & drop, tap and keyboard
  function resolve(draggedId: number, targetId: number) {
    if (draggedId === targetId) {
      setSolved((s) => new Set(s).add(targetId));
      showFeedback(feedbackMsgOptions.success);
    } else {
      showFeedback(feedbackMsgOptions.fail);
    }
    setSelected(null);
  }

  // Makes non-button elements behave like buttons for the keyboard (Enter / Space)
  function onActivateKey(e: React.KeyboardEvent<HTMLElement>, action: () => void) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  }

  // The dragged id travels inside the drag event: no intermediate state needed
  function handleDragStart(e: React.DragEvent<HTMLElement>, id: number) {
    e.dataTransfer.setData('text/plain', String(id));
  }

  // preventDefault is required to allow dropping on this element
  function handleDragOver(e: React.DragEvent<HTMLElement>) {
    e.preventDefault();
  }

  function handleDragDrop(e: React.DragEvent<HTMLElement>, targetId: number) {
    e.preventDefault();
    resolve(Number(e.dataTransfer.getData('text/plain')), targetId);
  }

  //Render zone **********************
  return (
    <>
      <section className='main__container'>
        <header className='title'>
          <Title title={title} />
        </header>

        {!isGameover && (
          <RangeInputSlider
            level={level}
            setLevel={setLevel}
            min={LEVEL_MIN}
            max={LEVEL_MAX}
            step={LEVEL_STEP}
          />
        )}

        {isGameover && (
          <GameOver onRestart={round.restart} gameoverMsg={gameoverMsg} />
        )}

        {round.status === 'loading' && <p className='feedback'>Loading...</p>}

        {round.status === 'error' && (
          <>
            <p className='feedback'>{round.message}</p>
            <button type='button' onClick={round.restart}>
              Retry
            </button>
          </>
        )}

        <div className='draggable__elements__container'>
          {cards.map((c) => {
            const isSolved = solved.has(c.id);
            const isSelected = selected === c.id;
            const toggleSelect = () => setSelected(isSelected ? null : c.id);
            return (
              <div className='character__img__container' key={c.id}>
                <img
                  src={c.img}
                  alt={c.name}
                  width={475}
                  height={475}
                  loading='lazy'
                  decoding='async'
                  draggable={!isSolved}
                  role='button'
                  tabIndex={isSolved ? -1 : 0}
                  aria-pressed={isSelected}
                  className={`character__img character__img--draggable ${
                    isSolved ? 'hidden' : 'visible'
                  }${isSelected ? ' selected' : ''}`}
                  onDragStart={(e) => handleDragStart(e, c.id)}
                  onClick={toggleSelect}
                  onKeyDown={(e) => onActivateKey(e, toggleSelect)}
                />
                <div className={`helpName ${isSolved ? 'hidden' : 'visible'}`}>
                  {c.name}
                </div>
              </div>
            );
          })}
        </div>

        <Title title={subTitle} as='h2' />

        <div className='droppable__elements__container'>
          {targets.map((c) => {
            const isSolved = solved.has(c.id);
            return (
              <div
                className='character__img__container character__img__container--droppable'
                key={c.id}
                role='button'
                tabIndex={isSolved ? -1 : 0}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDragDrop(e, c.id)}
                onClick={() => selected !== null && resolve(selected, c.id)}
                onKeyDown={(e) =>
                  onActivateKey(e, () => selected !== null && resolve(selected, c.id))
                }
              >
                <img
                  src={c.img}
                  alt=''
                  width={475}
                  height={475}
                  loading='lazy'
                  decoding='async'
                  draggable={false}
                  className={`character__img character__img--droppable ${
                    isSolved ? 'visible' : 'hidden'
                  }`}
                />
                <div className='character_name__container'>
                  <p
                    className={`character__name character__name--droppable ${
                      isSolved ? 'hidden' : 'visible'
                    } animate ${c.anim}`}
                  >
                    {c.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <FeedbackMsg feedbackMsg={feedbackMsg} />
      </section>
      <Footer />
    </>
  );
}

export default PokemonGame;
