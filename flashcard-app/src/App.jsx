import { useState, useEffect } from 'react';
import './App.css';

const defaultCards = [
  { id: 1, question: 'What does HTML stand for?', answer: 'HyperText Markup Language' },
  { id: 2, question: 'Which hook is used for state management in React?', answer: 'useState()' },
  { id: 3, question: 'What is the time complexity of Binary Search?', answer: 'O(log n)' }
];

function App() {
  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem('flashcards_data');
    return saved ? JSON.parse(saved) : defaultCards;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Add / Edit Form States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [questionInput, setQuestionInput] = useState('');
  const [answerInput, setAnswerInput] = useState('');

  useEffect(() => {
    localStorage.setItem('flashcards_data', JSON.stringify(cards));
  }, [cards]);

  const currentCard = cards[currentIndex];

  const handleNext = () => {
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const openAddForm = () => {
    setEditId(null);
    setQuestionInput('');
    setAnswerInput('');
    setIsFormOpen(true);
  };

  const openEditForm = () => {
    if (!currentCard) return;
    setEditId(currentCard.id);
    setQuestionInput(currentCard.question);
    setAnswerInput(currentCard.answer);
    setIsFormOpen(true);
  };

  const handleSaveCard = (e) => {
    e.preventDefault();
    if (!questionInput.trim() || !answerInput.trim()) return;

    if (editId) {
      setCards(
        cards.map((card) =>
          card.id === editId ? { ...card, question: questionInput, answer: answerInput } : card
        )
      );
    } else {
      const newCard = {
        id: Date.now(),
        question: questionInput,
        answer: answerInput
      };
      setCards([...cards, newCard]);
      setCurrentIndex(cards.length);
    }

    setShowAnswer(false);
    setIsFormOpen(false);
  };

  const handleDeleteCard = () => {
    if (cards.length === 0) return;
    const updated = cards.filter((_, idx) => idx !== currentIndex);
    setCards(updated);
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev >= updated.length ? Math.max(0, updated.length - 1) : prev));
  };

  return (
    <div className="app-container">
      <header>
        <h1>Flashcard Quiz</h1>
        <span className="counter">
          {cards.length > 0 ? `Card ${currentIndex + 1} of ${cards.length}` : '0 Cards'}
        </span>
      </header>

      {cards.length > 0 ? (
        <>
          <div className={`flashcard ${showAnswer ? 'answer-mode' : ''}`}>
            <span className="badge">{showAnswer ? 'Answer' : 'Question'}</span>
            <p className="card-text">
              {showAnswer ? currentCard.answer : currentCard.question}
            </p>
          </div>

          <div className="controls">
            <button className="btn-nav" onClick={handlePrev} disabled={cards.length <= 1}>
              ← Previous
            </button>
            <button className="btn-flip" onClick={() => setShowAnswer(!showAnswer)}>
              {showAnswer ? 'Show Question' : 'Show Answer'}
            </button>
            <button className="btn-nav" onClick={handleNext} disabled={cards.length <= 1}>
              Next →
            </button>
          </div>
        </>
      ) : (
        <div className="flashcard">
          <p className="card-text">No flashcards available. Click "+ Add Card" to create one!</p>
        </div>
      )}

      <div className="action-bar">
        <button className="btn-add" onClick={openAddForm}>+ Add Card</button>
        {cards.length > 0 && (
          <>
            <button className="btn-edit" onClick={openEditForm}>✎ Edit</button>
            <button className="btn-delete" onClick={handleDeleteCard}>🗑 Delete</button>
          </>
        )}
      </div>

      {isFormOpen && (
        <form className="card-form" onSubmit={handleSaveCard}>
          <h3>{editId ? 'Edit Flashcard' : 'Add New Flashcard'}</h3>
          <input
            type="text"
            placeholder="Enter Question..."
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            required
          />
          <textarea
            rows="3"
            placeholder="Enter Answer..."
            value={answerInput}
            onChange={(e) => setAnswerInput(e.target.value)}
            required
          />
          <div className="form-btns">
            <button type="submit" className="btn-save">Save Card</button>
            <button type="button" className="btn-cancel" onClick={() => setIsFormOpen(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default App;