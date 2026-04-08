import { useState, useEffect } from "react";

export default function App() {
  const [flipped, setFlipped] = useState(false);
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3001/flashcards")
      .then(res => res.json())
      .then(data => setCards(data));
  }, []);

  function addCard() {
    fetch("http://localhost:3001/flashcards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: newQuestion,
        answer: newAnswer
      })
    })
      .then(res => res.json())
      .then(newCard => {
        setCards([...cards, newCard]);
        setNewQuestion("");
        setNewAnswer("");
        setFlipped(false);
      });
  }

  function deleteCard() {
    if (cards.length === 0) return;

    const cardId = cards[currentIndex]._id;

    fetch(`http://localhost:3001/flashcards/${cardId}`, {
      method: "DELETE"
    }).then(() => {
      const updatedCards = cards.filter(card => card._id !== cardId);
      setCards(updatedCards);
      setCurrentIndex(0);
      setFlipped(false);
    });
  }

  function startEdit() {
    setNewQuestion(cards[currentIndex].question);
    setNewAnswer(cards[currentIndex].answer);
    setIsEditing(true);
  }

  function updateCard() {
    const cardId = cards[currentIndex]._id;

    fetch(`http://localhost:3001/flashcards/${cardId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: newQuestion,
        answer: newAnswer
      })
    })
      .then(res => res.json())
      .then(updatedCard => {
        const updatedCards = cards.map(card =>
          card._id === updatedCard._id ? updatedCard : card
        );
        setCards(updatedCards);
        setIsEditing(false);
        setNewQuestion("");
        setNewAnswer("");
      });
  }
 
  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(180deg, #7ab2d8, #c1c1c1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px"
        }}
      >
        {/* Card OR Empty State */}
        {cards.length === 0 ? (
          <p>No cards yet. Add a new flashcard below.</p>
        ) : (
          <div style={{ perspective: "1000px" }}>
            <div
              style={{
                width: "320px",
                height: "200px",
                position: "relative",
                transformStyle: "preserve-3d",
                transition: "transform 0.6s ease",
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)"
              }}
            >
              {/* FRONT */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backfaceVisibility: "hidden",
                  backgroundColor: "#392e80",
                  borderRadius: "12px",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "24px",
                  textAlign: "center"
                }}
              >
                <h2>{cards[currentIndex].question}</h2>
              </div>

              {/* BACK */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  backgroundColor: "#357a3a",
                  borderRadius: "12px",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "24px",
                  textAlign: "center"
                }}
              >
                <h2>{cards[currentIndex].answer}</h2>
              </div>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
          <button
  onClick={() => setFlipped(!flipped)}
  style={{
    minWidth: "160px",
    height: "40px",
    padding: "0 16px"
  }}
>
  {flipped ? "Hide answer" : "Reveal answer"}
</button>


          <button onClick={deleteCard}>Delete Card</button>

          <button onClick={isEditing ? updateCard : startEdit}>
            {isEditing ? "Save Update" : "Edit Card"}
          </button>
        </div>

        {/* Add Card */}
        <div style={{ marginTop: "20px", display: "flex", gap: "8px" }}>
          <input
            value={newQuestion}
            onChange={e => setNewQuestion(e.target.value)}
            placeholder="New question"
          />
          <input
            value={newAnswer}
            onChange={e => setNewAnswer(e.target.value)}
            placeholder="New answer"
          />
          <button onClick={addCard}>Add Card</button>
        </div>
      </div>
    </div>
  );
}