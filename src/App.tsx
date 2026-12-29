import NotebookPage from "./components/NotebookPage";
import InputForm from "./components/InputForm";
import GameSteps from "./components/GameSteps";
import { LetterKey } from "./components/DemoPreview";
import { useFlamesGame } from "./hooks/useFlamesGame";
import { usePageTurn } from "./hooks/usePageTurn";

export default function App() {
  const { workspaceRef, turnPage, turning } = usePageTurn();
  const game = useFlamesGame(turning);

  return (
    <main className="desk">
      <div className="workspace" ref={workspaceRef} inert={turning}>
        <aside className="sticky-note" aria-label="What FLAMES stands for">
          <LetterKey />
        </aside>
        <div className="clips" aria-hidden="true" />
        <div className="pencil" aria-hidden="true" />
        <NotebookPage
          showSave={game.phase === "result"}
          crushName={game.name2.trim()}
          onReset={() => turnPage(game.resetGame)}
        >
          {game.phase === "input" && (
            <InputForm {...game} onSubmit={() => turnPage(game.startGame)} />
          )}
          {game.phase !== "input" && game.matchData && (
            <GameSteps
              {...game}
              name1={game.name1.trim()}
              name2={game.name2.trim()}
              matchData={game.matchData}
            />
          )}
        </NotebookPage>
      </div>
    </main>
  );
}
