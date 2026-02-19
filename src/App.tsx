import Contents from "./components/Contents";
import RootDialog from "./components/Dialog/RootDialog";
import Header from "./components/Header";
import Modal from "./components/Modal";
import ModalButton from "./components/ModalButton";

function App() {
  return (
    <>
      <main className="min-h-screen bg-gradient-to-b from-[#fff9f5] via-[#fffdfb] to-white text-main">
        <div className="mx-auto w-full max-w-md">
          <Header />
          <Contents />
        </div>
        <ModalButton />
        <Modal />
        <RootDialog />
      </main>
    </>
  );
}

export default App;
